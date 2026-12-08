import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { currentUser } from "@/lib/cms/auth";
import { articlePath, BLOG_DEFAULTS } from "@/lib/blog/cms";
import { mergeFaqs, splitArticle, stripMarkdown, headingIds } from "@/lib/blog/sections";
import {
  cachedCategories,
  cachedForm,
  cachedPost,
  cachedRelated,
  cachedSlugs,
  postByLegacyId,
  postBySlug,
  type BlogPost,
} from "@/lib/blog/store";
import { absImage, articleJsonLd, blocksText, canonicalFor } from "@/lib/blog/seo";
import { pageMetadata } from "@/utils/pageMetadata";
import { absoluteUrl } from "@/utils/site";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Blocks, Md, Table } from "@/components/blog/Markdown";
import { EnquiryForm } from "@/components/blog/EnquiryForm";
import { ArticleGuide } from "@/components/blog/ArticleGuide";
import { ListenButton } from "@/components/blog/ListenButton";
import { PreviewBanner, ShareButtons, ViewBeacon } from "@/components/blog/ArticleClient";
import { formatDay } from "@/components/blog/format";
import "@/components/blog/blog.css";

type Params = { category: string; slug: string };
type Search = { preview?: string };

const slugMap = async () => new Map(await cachedSlugs());
const pathOf = (p: Pick<BlogPost, "slug" | "category">, slugs: Map<string, string>) =>
  articlePath({ slug: p.slug, category: p.category || BLOG_DEFAULTS.category }, slugs);
const sameDecoded = (a: string, b: string) => {
  const seg = (p: string) => p.split("/").map((s) => { try { return decodeURIComponent(s); } catch { return s; } });
  const x = seg(a), y = seg(b);
  return x.length === y.length && x.every((s, i) => s === y[i]);
};

/**
 * The post for this request. Published posts come from the cache; drafts,
 * scheduled posts and ?preview=true are only for a signed-in admin.
 */
async function load(params: Params, search: Search) {
  const slug = decodeURIComponent(params.slug);
  const wantPreview = search.preview === "true";
  let post = await cachedPost(slug);
  let preview = false;
  if (!post || wantPreview) {
    if (await currentUser()) {
      const any = await postBySlug(slug, true);
      if (any) {
        post = any;
        preview = true;
      }
    }
  }
  return { post, preview };
}

export async function generateMetadata(props: { params: Promise<Params>; searchParams: Promise<Search> }): Promise<Metadata> {
  const params = await props.params;
  if (/^\d+$/.test(params.category)) return { robots: { index: false } };
  const { post, preview } = await load(params, await props.searchParams);
  if (!post) return { title: "Article not found", robots: { index: false } };
  const path = pathOf(post, await slugMap());
  const title = post.metaTitle || post.title;
  const description = post.metaDescription || post.excerpt || stripMarkdown(post.content).slice(0, 160);
  const image = absImage(post.ogImage || post.coverImage);
  const base = pageMetadata({
    title,
    description,
    path,
    absoluteTitle: true,
    noindex: preview,
    image: image ? { url: image, alt: post.coverImageAlt || title } : undefined,
  });
  return {
    ...base,
    title: { absolute: preview ? `${title} (Draft Preview)` : title },
    alternates: { canonical: canonicalFor(post, path) },
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [post.authorName],
      tags: post.tags,
    },
    ...(preview ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function ArticlePage(props: { params: Promise<Params>; searchParams: Promise<Search> }) {
  const params = await props.params;
  const search = await props.searchParams;

  // Old WordPress address /blog/<id>/<slug> → the article's address now.
  if (/^\d+$/.test(params.category)) {
    const old = await postByLegacyId(Number(params.category));
    if (old && (old.isPublished || (await currentUser()))) permanentRedirect(pathOf(old, await slugMap()));
    notFound();
  }

  const { post, preview } = await load(params, search);
  if (!post) notFound();

  const slugs = await slugMap();
  const path = pathOf(post, slugs);
  if (!sameDecoded(`/blog/${params.category}/${params.slug}`, path)) {
    if (preview) redirect(`${path}?preview=true`);
    permanentRedirect(path);
  }

  const [form, related, publicCats] = await Promise.all([cachedForm(), cachedRelated(post.id, post.category), cachedCategories()]);
  const cat = publicCats.find((c) => c.name.toLowerCase() === post.category.toLowerCase());

  const article = splitArticle(post.content);
  const faqs = mergeFaqs(article.faqs, post.faqs ?? []);
  // "In this guide" lists the main sections only (not Quick Answer or FAQs).
  const guide = article.sections.map((s) => ({ title: s.title, id: s.id }));
  let faqId = article.faqId;
  if (!faqId && faqs.length) {
    const used = new Set(headingIds(post.content).map((g) => g.id));
    faqId = "faqs";
    for (let n = 2; used.has(faqId); n++) faqId = `faqs-${n}`;
  }
  const faqTitle = article.faqTitle ?? "Frequently asked questions";
  const showForm = !!form.enabled && post.showSidebarForm !== false;
  const url = absoluteUrl(path);
  const updated = post.updatedAt && post.updatedAt > post.publishedAt ? post.updatedAt : post.publishedAt;

  // Listen: title, intro, then each heading followed by its content.
  const speech = [
    post.title,
    blocksText(article.intro),
    ...(article.quickAnswer
      ? [article.quickAnswer.title, [stripMarkdown(article.quickAnswer.text), ...article.quickAnswer.points.map(stripMarkdown)].filter(Boolean).join(". ")]
      : []),
    ...article.sections.flatMap((s) => [stripMarkdown(s.title), blocksText(s.blocks)]),
    ...(faqs.length ? [faqTitle, ...faqs.flatMap((f) => [stripMarkdown(f.question), stripMarkdown(f.answer)])] : []),
  ].filter((s) => s && s.trim());

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blogs" },
    { name: post.category || BLOG_DEFAULTS.category, path: cat ? `/blogs/${cat.slug}` : "" },
    { name: post.title, path },
  ];

  return (
    <>
      {preview && <PreviewBanner draft={!post.isPublished || new Date(post.publishedAt) > new Date()} />}
      {!preview && <ViewBeacon slug={post.slug} />}
      {!preview && articleJsonLd(post, path, article, faqs).map((d, i) => <JsonLd key={i} data={d} />)}

      <main className="bl-article flex min-w-[300px] flex-1 flex-col">
        {/* 1. Hero */}
        <section className="bl-hero container-x">
          <div className="bl-hero-text page-hero">
            <h1 className="page-title font-bold">{post.title}</h1>
            <p className="bl-byline">
              <span>
                By{" "}
                {post.authorUrl ? (
                  <a href={post.authorUrl} rel="author" className="u-link font-medium text-text">{post.authorName}</a>
                ) : (
                  <Link href="/about-us" rel="author" className="u-link font-medium text-text">{post.authorName}</Link>
                )}
                {post.authorTitle && <span className="text-muted">, {post.authorTitle}</span>}
              </span>
              <span aria-hidden>·</span>
              <span>
                Last updated <time dateTime={updated}>{formatDay(updated)}</time>
              </span>
              <span aria-hidden>·</span>
              <span>{post.readTime}</span>
            </p>
          </div>
          {post.coverImage && (
            <figure className="bl-cover">
              {/* eslint-disable-next-line @next/next/no-img-element -- cover can come from any host */}
              <img src={post.coverImage} alt={post.coverImageAlt || post.title} fetchPriority="high" />
            </figure>
          )}
        </section>

        {/* 2. Meta bar */}
        <div className="container-x">
          <div className="bl-metabar">
            <div className="bl-meta">
              <span>{post.readTime}</span>
              <span aria-hidden>·</span>
              <span>{post.views.toLocaleString("en-IN")} {post.views === 1 ? "view" : "views"}</span>
              {post.category && (
                <>
                  <span aria-hidden>·</span>
                  {cat ? (
                    <Link href={`/blogs/${cat.slug}`} className="bl-chip">{post.category}</Link>
                  ) : (
                    <span className="bl-chip">{post.category}</span>
                  )}
                </>
              )}
            </div>
            <ShareButtons url={url} title={post.title} />
          </div>
        </div>

        {/* 3. Breadcrumb */}
        <Breadcrumbs items={crumbs} />

        {/* 4. Columns */}
        <div className={`bl-cols container-x${guide.length ? "" : " no-guide"}`}>
          {guide.length > 0 && (
            <aside className="bl-col-guide">
              <ArticleGuide items={guide.map((g) => ({ id: g.id, title: stripMarkdown(g.title) }))} />
            </aside>
          )}

          <article className="bl-col-main prose-body">
            <ListenButton segments={speech} />

            {article.intro.length > 0 && (
              <div className="bl-intro">
                <Blocks blocks={article.intro} />
              </div>
            )}

            {article.quickAnswer && (
              <section className="bl-quick" id={article.quickAnswer.id} aria-labelledby={`${article.quickAnswer.id}-h`}>
                <h2 id={`${article.quickAnswer.id}-h`}><Md text={article.quickAnswer.title} /></h2>
                {article.quickAnswer.text && <p><Md text={article.quickAnswer.text} /></p>}
                {article.quickAnswer.points.length > 0 && (
                  <ul>
                    {article.quickAnswer.points.map((pt, i) => <li key={i}><Md text={pt} /></li>)}
                  </ul>
                )}
              </section>
            )}

            {article.sections.map((s) => (
              <section key={s.id} className="bl-section">
                <h2 id={s.id}><Md text={s.title} /></h2>
                <Blocks blocks={s.blocks} />
              </section>
            ))}

            {(post.comparisonTables ?? []).map((t, i) => (
              <section key={`t${i}`} className="bl-section">
                {t.title && <h2>{t.title}</h2>}
                <Table headers={t.headers} rows={t.rows} highlightFirst />
              </section>
            ))}

            {faqs.length > 0 && (
              <section className="bl-faq bl-section" aria-labelledby={`${faqId}`}>
                <h2 id={faqId!}>{faqTitle}</h2>
                {article.faqLead && <Blocks blocks={splitArticle(article.faqLead).intro} />}
                <div className="bl-faq-list">
                  {faqs.map((f, i) => (
                    <details key={i} open={i === 0}>
                      <summary><Md text={f.question} /></summary>
                      <div className="bl-faq-a">
                        <Blocks blocks={splitArticle(f.answer).intro} />
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {post.ctaTitle && (
              <aside className="bl-cta">
                <h2>{post.ctaTitle}</h2>
                {post.ctaDescription && <p>{post.ctaDescription}</p>}
                {post.ctaButtonText && post.ctaButtonUrl && (
                  /^https?:\/\//i.test(post.ctaButtonUrl) && !post.ctaButtonUrl.includes("eatitude.com") ? (
                    <a className="bl-cta-btn" href={post.ctaButtonUrl} target="_blank" rel="noopener noreferrer">{post.ctaButtonText}</a>
                  ) : (
                    <a className="bl-cta-btn" href={post.ctaButtonUrl.replace(/^https?:\/\/(www\.)?eatitude\.com/i, "") || "/"}>{post.ctaButtonText}</a>
                  )
                )}
              </aside>
            )}

            {post.tags.length > 0 && (
              <ul className="bl-tags" aria-label="Tags">
                {post.tags.map((t) => <li key={t}>#{t}</li>)}
              </ul>
            )}
          </article>

          <aside className="bl-col-side">
            <div className="bl-side-sticky">
              {showForm && <EnquiryForm form={form} blogSlug={post.slug} />}
              {related.length > 0 && (
                <section className="bl-related" aria-labelledby="bl-related-h">
                  <h2 id="bl-related-h">Recommended</h2>
                  <ul>
                    {related.map((r) => (
                      <li key={r.id}>
                        <Link href={r.path ?? "#"}>
                          <span className="bl-rel-img">
                            {r.coverImage ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={r.coverImage} alt="" loading="lazy" />
                            ) : (
                              <span aria-hidden className="bl-rel-ph" />
                            )}
                          </span>
                          <span className="bl-rel-t">
                            <b>{r.title}</b>
                            <small>
                              {formatDay(r.publishedAt)} · {r.readTime}
                            </small>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
