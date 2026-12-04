"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArticlesTab } from "./ArticlesTab";
import { CategoriesTab } from "./CategoriesTab";
import { FormTab } from "./FormTab";
import { Toasts } from "./kit";

const TABS = [
  { key: "articles", label: "Articles" },
  { key: "categories", label: "Categories" },
  { key: "form", label: "Enquire Now form" },
] as const;
type Tab = (typeof TABS)[number]["key"];

export function BlogAdmin({ initialTab, isAdmin }: { initialTab: Tab; isAdmin: boolean }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>(initialTab);
  const go = (t: Tab) => {
    setTab(t);
    router.replace(t === "articles" ? "/admin/blogs" : `/admin/blogs?tab=${t}`, { scroll: false });
  };

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Blog</h1>
          <p>Write and publish articles, organise categories and set up the Enquire Now form shown beside every article.</p>
        </div>
        <div className="row">
          <a className="btn" href="/blogs" target="_blank" rel="noopener">View blog ↗</a>
          <Link className="btn p" href="/admin/blogs/new">+ New article</Link>
        </div>
      </div>

      <div className="bt-tabs" role="tablist" aria-label="Blog sections">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls={`panel-${t.key}`}
            onClick={() => go(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === "articles" && <ArticlesTab />}
        {tab === "categories" && <CategoriesTab isAdmin={isAdmin} />}
        {tab === "form" && <FormTab isAdmin={isAdmin} />}
      </div>
      <Toasts />
    </>
  );
}
