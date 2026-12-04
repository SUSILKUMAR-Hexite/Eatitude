"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/utils/schema";
import { PAGE_LABELS } from "@/utils/site";

type Crumb = { name: string; path: string };

// Blog pages (/blogs, categories, articles) render their own trail with real titles.
const BLOG_POST = /^\/(blog\/[^/]+(\/[^/]+)?|blogs(\/[^/]+)?)$/;

// Builds the trail from the URL. Returns null for the home page, blog posts
// (which render their own trail with the post title) and unknown paths.
const crumbsFromPath = (pathname: string): Crumb[] | null => {
  const path = pathname.replace(/\/$/, "");
  if (!path || BLOG_POST.test(path) || !PAGE_LABELS[path]) return null;

  const crumbs: Crumb[] = [{ name: "Home", path: "/" }];
  const segments = path.split("/").filter(Boolean);
  segments.forEach((_, i) => {
    const partial = "/" + segments.slice(0, i + 1).join("/");
    if (PAGE_LABELS[partial]) crumbs.push({ name: PAGE_LABELS[partial], path: partial });
  });
  return crumbs;
};

export const Breadcrumbs = ({ items }: { items?: Crumb[] }) => {
  const pathname = usePathname();
  const crumbs = items ?? crumbsFromPath(pathname);

  if (!crumbs || crumbs.length < 2) return null;

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs.filter((c) => c.path))} />
      <nav aria-label="Breadcrumb" className="container-x pt-6 md:pt-8">
        <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-alt text-[0.7rem] font-normal tracking-[0.12em] text-muted tabular-nums md:text-xs">
          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <li key={`${index}-${crumb.name}`} className="flex items-center gap-2.5">
                {isLast ? (
                  <span aria-current="page" className="text-brand-soft line-clamp-1">
                    {crumb.name}
                  </span>
                ) : (
                  <>
                    {crumb.path ? (
                      <Link href={crumb.path} className="crumb-link">
                        {crumb.name}
                      </Link>
                    ) : (
                      <span>{crumb.name}</span>
                    )}
                    <span aria-hidden className="text-line-strong">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
};
