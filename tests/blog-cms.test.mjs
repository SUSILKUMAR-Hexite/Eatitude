// Run: node --experimental-strip-types --test tests/blog-cms.test.mjs
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import {
  slugify,
  uniqueSlug,
  mergeCategories,
  cleanCategoryInput,
  stripCounts,
  cleanEnquiryForm,
  DEFAULT_FORM,
  articlePath,
  countWords,
  readTimeOf,
  cleanTags,
  validateLead,
} from "../app/lib/blog/cms.ts";

const cat = (over) => ({ id: "a", name: "Cooking", slug: "cooking", description: "", image: "", imageAlt: "", sortOrder: 1, isActive: true, ...over });

describe("slugify", () => {
  test("lower-case, dashes, & → and", () => assert.equal(slugify("Tips & Tricks!"), "tips-and-tricks"));
  test("strips accents", () => assert.equal(slugify("Crème Brûlée"), "creme-brulee"));
  test("trims leading/trailing dashes", () => assert.equal(slugify("  --Hello--  "), "hello"));
  test("caps at 80 chars without trailing dash", () => {
    const s = slugify("word ".repeat(40));
    assert.ok(s.length <= 80);
    assert.ok(!s.endsWith("-"));
  });
  test("fallback when nothing is left", () => {
    assert.equal(slugify("!!!"), "category");
    assert.equal(slugify("", "post"), "post");
  });
});

describe("uniqueSlug", () => {
  const items = [{ id: "1", slug: "a" }, { id: "2", slug: "a-2" }];
  test("free slug is kept", () => assert.equal(uniqueSlug("b", items), "b"));
  test("taken slug gets the next number", () => assert.equal(uniqueSlug("a", items), "a-3"));
  test("the item being edited may keep its slug", () => assert.equal(uniqueSlug("a", items, "1"), "a"));
});

describe("mergeCategories", () => {
  let n = 0;
  const id = () => `new${++n}`;
  test("adds missing names, case-insensitively, keeping order", () => {
    const stored = [cat({ id: "x", name: "Cooking", sortOrder: 3 }), cat({ id: "y", name: "News", slug: "news", sortOrder: 1 })];
    const { items, added } = mergeCategories(stored, ["cooking", " Machinery ", "", "machinery", "News"], id);
    assert.deepEqual(items.map((c) => c.name), ["News", "Cooking", "Machinery"]);
    assert.equal(added.length, 1);
    assert.equal(added[0].slug, "machinery");
    assert.equal(added[0].sortOrder, 4);
    assert.equal(added[0].isActive, true);
  });
  test("new slug avoids collisions", () => {
    const { added } = mergeCategories([cat({ name: "Other", slug: "cooking-tips" })], ["Cooking Tips"], id);
    assert.equal(added[0].slug, "cooking-tips-2");
  });
  test("does not mutate input", () => {
    const stored = [cat()];
    mergeCategories(stored, ["Zed"], id);
    assert.equal(stored.length, 1);
  });
});

describe("cleanCategoryInput", () => {
  const items = [cat(), cat({ id: "b", name: "News", slug: "news", sortOrder: 2 })];
  test("requires a name", () => assert.ok("error" in cleanCategoryInput({ name: "  " }, items)));
  test("rejects duplicate names (case-insensitive)", () => assert.match(cleanCategoryInput({ name: "news" }, items).error, /already/));
  test("rejects a typed slug used by another category", () => assert.match(cleanCategoryInput({ name: "X", slug: "News" }, items).error, /\/blogs\/news/));
  test("editing keeps own name and slug", () => {
    const r = cleanCategoryInput({ name: "Cooking", slug: "cooking" }, items, items[0]);
    assert.equal(r.category.slug, "cooking");
    assert.equal(r.category.id, "a");
  });
  test("new category: auto slug, next sortOrder, active", () => {
    const r = cleanCategoryInput({ name: "Kitchen Design" }, items);
    assert.equal(r.category.slug, "kitchen-design");
    assert.equal(r.category.sortOrder, 3);
    assert.equal(r.category.isActive, true);
  });
  test("bad image URL is dropped", () => assert.equal(cleanCategoryInput({ name: "Y", image: "javascript:alert(1)" }, items).category.image, ""));
  test("stripCounts removes counts", () => {
    const s = stripCounts({ ...cat(), postCount: 3, publishedCount: 2 });
    assert.equal("postCount" in s, false);
  });
});

describe("cleanEnquiryForm", () => {
  test("empty input → defaults", () => assert.deepEqual(cleanEnquiryForm(null), DEFAULT_FORM));
  test("trims, caps and de-duplicates options", () => {
    const f = cleanEnquiryForm({ title: "  Hi  ", buttonText: "x".repeat(99), interestOptions: ["A", "a", " ", "B"] });
    assert.equal(f.title, "Hi");
    assert.equal(f.buttonText.length, 40);
    assert.deepEqual(f.interestOptions, ["A", "B"]);
  });
  test("subtitle may be empty; title may not", () => {
    const f = cleanEnquiryForm({ subtitle: "", title: "" });
    assert.equal(f.subtitle, "");
    assert.equal(f.title, DEFAULT_FORM.title);
  });
  test("no options → interest select hidden", () => assert.equal(cleanEnquiryForm({ interestOptions: [], showInterest: true }).showInterest, false));
});

describe("articlePath", () => {
  const slugs = new Map([["educational", "educational"], ["tips & tricks", "tips-tricks"]]);
  test("uses the stored category slug", () => assert.equal(articlePath({ slug: "my-post", category: "Tips & Tricks" }, slugs), "/blog/tips-tricks/my-post"));
  test("unknown category is slugified", () => assert.equal(articlePath({ slug: "p", category: "Brand New" }, slugs), "/blog/brand-new/p"));
  test("no category → short path", () => assert.equal(articlePath({ slug: "p", category: "" }, slugs), "/blog/p"));
  test("encodes non-ASCII slugs", () => assert.equal(articlePath({ slug: "சமையல்", category: "Educational" }, slugs), `/blog/educational/${encodeURIComponent("சமையல்")}`));
});

describe("words, tags, leads", () => {
  test("countWords ignores markup, images and link URLs", () => assert.equal(countWords("## Hello world\n![alt text](/a.png) [click here](https://x.com) **bold**"), 5));
  test("readTimeOf has a 1-minute floor", () => {
    assert.equal(readTimeOf(10), "~1 min read");
    assert.equal(readTimeOf(1000), "~5 min read");
  });
  test("cleanTags from a comma string", () => assert.deepEqual(cleanTags("#kitchen, Kitchen, gas , "), ["kitchen", "gas"]));
  test("validateLead accepts a good lead", () => assert.deepEqual(validateLead({ name: "Ravi", email: "ravi@example.com", phone: "98765 43210" }), {}));
  test("validateLead flags each bad field", () => assert.deepEqual(Object.keys(validateLead({ name: "", email: "nope", phone: "123" })).sort(), ["email", "name", "phone"]));
});
