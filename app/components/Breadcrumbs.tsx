"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/utils/schema";
import { PAGE_LABELS } from "@/utils/site";

type Crumb = { name: string; path: string };

const BLOG_POST = /^\/blog\/\d+\/[^/]+$/;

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
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <nav aria-label="Breadcrumb" className="w-full max-w-7xl mx-auto px-6 md:px-10 pt-4">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs md:text-sm font-light text-[#a9acae]">
          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-2">
                {isLast ? (
                  <span aria-current="page" className="text-[#e27735] line-clamp-1">
                    {crumb.name}
                  </span>
                ) : (
                  <>
                    <Link href={crumb.path} className="hover:text-[#e27735] transition-colors">
                      {crumb.name}
                    </Link>
                    <span aria-hidden>/</span>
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
