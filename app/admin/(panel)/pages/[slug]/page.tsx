import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/cms/auth";
import { one } from "@/lib/cms/db";
import { LIST_BLOCKS, SECTION_NAMES, listByKey, pageBySlug } from "@/lib/cms/schema";
import type { PageNode } from "@/lib/cms/content";
import { PageEditor, type EditItem } from "./PageEditor";

export const metadata = { title: "Edit page · Eatitude Admin" };

const FIELD_NAMES: Record<string, string> = {
  title: "Heading",
  titleCnt: "Heading",
  subtitle: "Small heading",
  subtitleCnt: "Small heading",
  description: "Text",
  descriptionCnt: "Text",
  descriptionItalic: "Note (italic line)",
  tertiaryCnt: "Text",
  fancyCTA: "Button",
};

export default async function EditPage({ params }: { params: Promise<{ slug: string }> }) {
  await requireUser();
  const { slug } = await params;
  const page = pageBySlug(slug);
  if (!page) notFound();
  const row = await one<{ data: PageNode }>("select data from cms_content where key = $1", [`page:${page.uri}`]);
  if (!row) notFound();

  const blocks = row.data.editorBlocks;
  const byId = new Map(blocks.map((b) => [b.clientId, b]));
  // The section a block belongs to: its outermost named group.
  const sectionOf = (id: string | null): string => {
    let name = "Page";
    let b = id ? byId.get(id) : undefined;
    while (b) {
      if (b.type === "CoreGroup" && b.anchor) name = SECTION_NAMES[b.anchor] ?? name;
      b = b.parentClientId ? byId.get(b.parentClientId) : undefined;
    }
    return name;
  };

  const items: EditItem[] = [];
  for (const b of blocks) {
    const section = sectionOf(b.clientId);
    if (b.type === "CoreHeading" || b.type === "CoreParagraph") {
      const content = String(b.attributes?.content ?? "");
      if (!content.trim() && !b.anchor) continue;
      const isButton = b.anchor === "fancyCTA" || /^\s*<a\s[^>]*><span>/.test(content);
      items.push({
        clientId: b.clientId,
        section,
        kind: isButton ? "button" : "text",
        label: FIELD_NAMES[b.anchor ?? ""] ?? (b.type === "CoreHeading" ? "Heading" : "Paragraph"),
        content,
      });
    } else if (b.type === "CoreImage") {
      items.push({ clientId: b.clientId, section, kind: "image", label: "Image", url: String(b.attributes?.url ?? ""), alt: String(b.attributes?.alt ?? "") });
    } else if (LIST_BLOCKS[b.type]) {
      const list = listByKey(LIST_BLOCKS[b.type])!;
      items.push({ clientId: b.clientId, section, kind: "list", label: list.label, listKey: list.key });
    } else if (b.type === "ContactForm7ContactFormSelector") {
      items.push({ clientId: b.clientId, section, kind: "form", label: "Form" });
    }
  }

  return (
    <>
      <div className="adm-crumb"><Link href="/admin/pages">Page text</Link> /</div>
      <div className="adm-head">
        <div>
          <h1>{page.label}</h1>
          <p>Select text to make it <b>bold</b>, <span style={{ color: "#e96f24" }}>orange</span> or a link. Press Enter for a line break.</p>
        </div>
        <a className="btn" href={page.path} target="_blank" rel="noopener">View page ↗</a>
      </div>
      <PageEditor slug={page.slug} items={items} />
    </>
  );
}
