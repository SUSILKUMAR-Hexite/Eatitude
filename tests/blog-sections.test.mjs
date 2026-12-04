// Run: node --experimental-strip-types --test tests/blog-sections.test.mjs
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import {
  slugifyHeading,
  parseInline,
  parseBlocks,
  splitArticle,
  parseFaqs,
  mergeFaqs,
  quickAnswerParts,
  startsTable,
  readTable,
  stripMarkdown,
  headingIds,
} from "../app/lib/blog/sections.ts";

describe("slugifyHeading", () => {
  test("basic, accents, ampersand, fallback, length", () => {
    assert.equal(slugifyHeading("Food & Drink Costs!"), "food-and-drink-costs");
    assert.equal(slugifyHeading("Café menu crème brûlée"), "cafe-menu-creme-brulee");
    assert.equal(slugifyHeading("  --  "), "section");
    assert.equal(slugifyHeading("!!!"), "section");
    const long = slugifyHeading("word ".repeat(40));
    assert.ok(long.length <= 80);
    assert.ok(!long.endsWith("-"));
  });
});

describe("parseInline", () => {
  test("bold, italic, code, link", () => {
    assert.deepEqual(parseInline("a **b** *c* _d_ `e`"), [
      { t: "text", v: "a " },
      { t: "strong", c: [{ t: "text", v: "b" }] },
      { t: "text", v: " " },
      { t: "em", c: [{ t: "text", v: "c" }] },
      { t: "text", v: " " },
      { t: "em", c: [{ t: "text", v: "d" }] },
      { t: "text", v: " " },
      { t: "code", v: "e" },
    ]);
  });

  test("nesting: bold containing a link and italic", () => {
    assert.deepEqual(parseInline("**see [the *menu*](/menu) now**"), [
      {
        t: "strong",
        c: [
          { t: "text", v: "see " },
          { t: "link", href: "/menu", external: false, c: [{ t: "text", v: "the " }, { t: "em", c: [{ t: "text", v: "menu" }] }] },
          { t: "text", v: " now" },
        ],
      },
    ]);
    assert.deepEqual(parseInline("***both***"), [{ t: "strong", c: [{ t: "em", c: [{ t: "text", v: "both" }] }] }]);
    assert.deepEqual(parseInline("*a **b** c*"), [
      { t: "em", c: [{ t: "text", v: "a " }, { t: "strong", c: [{ t: "text", v: "b" }] }, { t: "text", v: " c" }] },
    ]);
  });

  test("unmatched markers stay literal", () => {
    assert.deepEqual(parseInline("5 * 3 and **open"), [{ t: "text", v: "5 * 3 and **open" }]);
    assert.deepEqual(parseInline("snake_case_name"), [{ t: "text", v: "snake_case_name" }]);
    assert.deepEqual(parseInline("a `tick and [label](no-paren"), [{ t: "text", v: "a `tick and [label](no-paren" }]);
    assert.deepEqual(parseInline("<b>html</b>"), [{ t: "text", v: "<b>html</b>" }]);
  });

  test("unsafe links become their label text", () => {
    assert.deepEqual(parseInline("click [here](javascript:alert(1)) now"), [{ t: "text", v: "click here now" }]);
    assert.deepEqual(parseInline("[**x**](data:text/html,hi)"), [{ t: "text", v: "x" }]);
    assert.deepEqual(parseInline("[x](//evil.com)"), [{ t: "text", v: "x" }]);
  });

  test("external vs internal links", () => {
    const host = "eatitude.com";
    const link = (md) => parseInline(md, host)[0];
    assert.equal(link("[a](https://www.eatitude.com/x)").external, false);
    assert.equal(link("[a](https://EATITUDE.com/x)").external, false);
    assert.equal(link("[a](https://other.com/x)").external, true);
    assert.equal(link("[a](/contact)").external, false);
    assert.equal(link("[a](#faq)").external, false);
    assert.equal(link("[a](mailto:hi@eatitude.com)").external, false);
    assert.equal(link("[a](tel:+911234)").external, false);
    assert.equal(parseInline("[a](https://www.eatitude.com/x)")[0].external, true); // no siteHost
  });

  test("adjacent text merged", () => {
    const r = parseInline("a \\* b [x](javascript:void(0)) c");
    assert.deepEqual(r, [{ t: "text", v: "a * b x c" }]);
  });
});

describe("parseBlocks", () => {
  test("paragraphs, lists, quote, hr, continuation", () => {
    const md = [
      "Line one",
      "line two",
      "",
      "- a",
      "  continued",
      "* b",
      "",
      "1. one",
      "2) two",
      "",
      "> quoted",
      "> more",
      "",
      "***",
      "---",
      "___",
      "**bold** start",
    ].join("\n");
    assert.deepEqual(parseBlocks(md), [
      { t: "p", text: "Line one line two" },
      { t: "ul", items: ["a continued", "b"] },
      { t: "ol", items: ["one", "two"] },
      { t: "quote", text: "quoted more" },
      { t: "hr" },
      { t: "hr" },
      { t: "hr" },
      { t: "p", text: "**bold** start" },
    ]);
  });

  test("duplicate heading ids across sections and h3", () => {
    const a = splitArticle("## Costs\n\n### Costs\n\ntext\n\n## Costs\n\n#### Costs\n\nx");
    assert.equal(a.sections[0].id, "costs");
    assert.equal(a.sections[0].blocks[0].id, "costs-2");
    assert.equal(a.sections[1].id, "costs-3");
    assert.deepEqual(a.sections[1].blocks[0], { t: "h4", text: "Costs", id: "costs-4" });
    const used = new Set(["x"]);
    assert.equal(parseBlocks("### X", used)[0].id, "x-2");
  });

  test("tables: escaped pipe, alignment colons, padding, truncation", () => {
    const md = ["| Item | Note |", "|:---|---:|", "| a \\| b | c |", "| short |", "| 1 | 2 | 3 |", "after"].join("\n");
    const lines = md.split("\n");
    assert.equal(startsTable(lines, 0), true);
    assert.equal(startsTable(lines, 2), false);
    const t = readTable(lines, 0);
    assert.deepEqual(t.headers, ["Item", "Note"]);
    assert.deepEqual(t.rows, [["a | b", "c"], ["short", ""], ["1", "2"]]);
    assert.equal(t.next, 5);
    const blocks = parseBlocks(md);
    assert.equal(blocks[0].t, "table");
    assert.deepEqual(blocks[1], { t: "p", text: "after" });
    // no leading/trailing pipes
    assert.equal(startsTable(["a | b", ":-: | --"], 0), true);
    // separator needs pipes and matching column count
    assert.equal(startsTable(["a | b", "---"], 0), false);
  });

  test("code fences are verbatim and hide headings", () => {
    const md = "## Real\n\n```md\n## Not a section\n- not a list\n```\n\nafter";
    const a = splitArticle(md);
    assert.equal(a.sections.length, 1);
    assert.deepEqual(a.sections[0].blocks, [
      { t: "code", text: "## Not a section\n- not a list" },
      { t: "p", text: "after" },
    ]);
  });

  test("images: safe kept, javascript dropped", () => {
    assert.deepEqual(parseBlocks("![Plate](https://cdn.x.com/a.jpg)"), [{ t: "img", alt: "Plate", src: "https://cdn.x.com/a.jpg" }]);
    assert.deepEqual(parseBlocks("![Local](/img/a.png)"), [{ t: "img", alt: "Local", src: "/img/a.png" }]);
    assert.deepEqual(parseBlocks("![x](javascript:alert(1))"), []);
    assert.deepEqual(parseBlocks("![x](data:image/png;base64,AAA)"), []);
  });
});

describe("quick answer", () => {
  test("heading variants", () => {
    for (const h of ["Quick Answer", "Quick answers", "TL;DR", "TLDR", "tl dr", "Short answers", "Short answer"]) {
      const a = splitArticle(`intro\n\n## ${h}\n\nIt costs Rs. 500.\n\n## Next\n\nx`);
      assert.ok(a.quickAnswer, h);
      assert.equal(a.quickAnswer.title, h);
      assert.equal(a.sections.length, 1, h);
      assert.equal(a.sections[0].title, "Next");
    }
    const a = splitArticle("## Quick answer: what does it cost?\n\nAbout 30%.");
    assert.equal(a.quickAnswer.title, "what does it cost?");
    assert.equal(a.quickAnswer.id, "quick-answer-what-does-it-cost");
    assert.equal(splitArticle("## A quicker answering guide\n\ntext").quickAnswer, null);
  });

  test("only the first quick answer heading is taken", () => {
    const a = splitArticle("## TL;DR\n\n- a\n\n## Quick Answer\n\n- b");
    assert.deepEqual(a.quickAnswer.points, ["a"]);
    assert.equal(a.sections[0].title, "Quick Answer");
  });

  test("text + list", () => {
    assert.deepEqual(quickAnswerParts("Short version.\n\nSecond line.\n\n- a\n- b\n- c\n- d\n- e"), {
      text: "Short version. Second line.",
      points: ["a", "b", "c", "d"],
    });
  });

  test("list only", () => {
    assert.deepEqual(quickAnswerParts("1. one\n2. two"), { text: "", points: ["one", "two"] });
  });

  test("six sentences -> four points, nothing dropped", () => {
    const s = ["One.", "Two!", "Three?", "Four.", "Five.", "Six."];
    const r = quickAnswerParts(s.join(" "));
    assert.equal(r.text, "");
    assert.deepEqual(r.points, ["One. Two!", "Three? Four.", "Five.", "Six."]);
    assert.equal(r.points.join(" "), s.join(" "));
  });

  test("abbreviations and decimals are not split", () => {
    const r = quickAnswerParts("Expect 2.5 kg per day, e.g. rice and dal. Dr. Rao charges Rs. 500 for this. Mr. Shah agrees, i.e. it works.");
    assert.deepEqual(r.points, [
      "Expect 2.5 kg per day, e.g. rice and dal.",
      "Dr. Rao charges Rs. 500 for this.",
      "Mr. Shah agrees, i.e. it works.",
    ]);
  });

  test("seven sentences: earlier points get extras", () => {
    const r = quickAnswerParts("A1. B2. C3. D4. E5. F6. G7.");
    assert.deepEqual(r.points, ["A1. B2.", "C3. D4.", "E5. F6.", "G7."]);
  });
});

describe("parseFaqs", () => {
  test("### heading questions (with and without ?)", () => {
    const r = parseFaqs("Lead text.\n\n### What does it cost?\n\nRs. 500.\n\n#### Delivery\n\nWe deliver.");
    assert.equal(r.lead, "Lead text.");
    assert.deepEqual(r.faqs, [
      { question: "What does it cost?", answer: "Rs. 500." },
      { question: "Delivery", answer: "We deliver." },
    ]);
  });

  test("bold question on its own line and inline", () => {
    const r = parseFaqs("**What does it cost?**\nIt costs Rs. 500.\n\n**Do cafés differ?** Yes, they can.\nMore detail.");
    assert.equal(r.lead, null);
    assert.deepEqual(r.faqs, [
      { question: "What does it cost?", answer: "It costs Rs. 500." },
      { question: "Do cafés differ?", answer: "Yes, they can.\nMore detail." },
    ]);
  });

  test("Q:/Q./Q1./Q1:/Question 1:/Question: prefixes and A:/Answer: stripping", () => {
    const md = [
      "Q: First?",
      "A: One.",
      "Q. Second?",
      "Ans: Two.",
      "Q1. Third?",
      "Answer: Three.",
      "q2: Fourth?",
      "A. Four.",
      "Question 1: Fifth?",
      "Five.",
      "Question: Sixth",
      "Six.",
    ].join("\n");
    assert.deepEqual(parseFaqs(md).faqs, [
      { question: "First?", answer: "One." },
      { question: "Second?", answer: "Two." },
      { question: "Third?", answer: "Three." },
      { question: "Fourth?", answer: "Four." },
      { question: "Fifth?", answer: "Five." },
      { question: "Sixth", answer: "Six." },
    ]);
  });

  test("answer prefix does not eat 'A.I.'", () => {
    assert.equal(parseFaqs("Q: Is it smart?\nA.I. tools help.").faqs[0].answer, "A.I. tools help.");
  });

  test("numbered and bulleted questions only when ending with ?", () => {
    const r = parseFaqs("1. What is it?\nA tool.\n2. Why use it?\nTo save time.\n- How much?\nFree.");
    assert.deepEqual(r.faqs, [
      { question: "What is it?", answer: "A tool." },
      { question: "Why use it?", answer: "To save time." },
      { question: "How much?", answer: "Free." },
    ]);
  });

  test("plain line questions; answers may have lists; plain list items are not questions", () => {
    const md = "Is it hard?\n\nNot really:\n\n- count stock\n- what next?\n\nCan I start today?\n\nYes.";
    assert.deepEqual(parseFaqs(md).faqs, [
      { question: "Is it hard?", answer: "Not really:\n\n- count stock\n- what next?" },
      { question: "Can I start today?", answer: "Yes." },
    ]);
  });

  test("questions without an answer are dropped; no questions -> empty", () => {
    assert.deepEqual(parseFaqs("### Empty?\n\n### Full?\n\nYes.").faqs, [{ question: "Full?", answer: "Yes." }]);
    assert.deepEqual(parseFaqs("Just text."), { lead: "Just text.", faqs: [] });
  });

  test("FAQ section without questions stays a normal section", () => {
    const a = splitArticle("## FAQs\n\nNothing here yet.");
    assert.deepEqual(a.faqs, []);
    assert.equal(a.faqTitle, null);
    assert.equal(a.sections[0].title, "FAQs");
  });

  test("multiple FAQ headings are concatenated", () => {
    const a = splitArticle(
      "## Frequently Asked Questions\n\nLead.\n\n### A?\n\na\n\n## Middle\n\nm\n\n## People also ask\n\n### B?\n\nb\n\n### a\n\ndup",
    );
    assert.equal(a.faqTitle, "Frequently Asked Questions");
    assert.equal(a.faqLead, "Lead.");
    assert.equal(a.faqId, "frequently-asked-questions");
    assert.deepEqual(a.faqs.map((f) => f.question), ["A?", "B?"]);
    assert.deepEqual(a.sections.map((s) => s.title), ["Middle"]);
  });
});

describe("mergeFaqs", () => {
  test("de-duplicates by normalised question, a first", () => {
    const a = [{ question: "What is **food cost**?", answer: "a1" }];
    const b = [
      { question: "what is  food cost", answer: "b1" },
      { question: "What is [food cost](/x)?!", answer: "b2" },
      { question: "Another?", answer: "b3" },
    ];
    assert.deepEqual(mergeFaqs(a, b), [
      { question: "What is **food cost**?", answer: "a1" },
      { question: "Another?", answer: "b3" },
    ]);
  });
});

describe("stripMarkdown", () => {
  test("removes markup, images, keeps link labels, flattens tables", () => {
    const md = [
      "### Title",
      "",
      "Some **bold** and *em* `code` with [a link](/x) and [bad](javascript:x).",
      "",
      "![img](https://x.com/a.png)",
      "",
      "- one",
      "- two",
      "",
      "> quote   text",
      "",
      "| A | B |",
      "|---|---|",
      "| 1 | 2 |",
    ].join("\n");
    assert.equal(
      stripMarkdown(md),
      "Title\n\nSome bold and em code with a link and bad.\n\none\n\ntwo\n\nquote text\n\nA B 1 2",
    );
  });
});

describe("full sample article", () => {
  const sample = `Most restaurant owners lose money in the first year because food cost is not tracked weekly.

This guide covers what to track and how.

## Quick Answer

- Track food cost weekly, not monthly.
- Aim for 28–32% food cost for casual dining.

## What to track

Track **purchases**, *closing stock* and [sales](/contact).

### Weekly checklist

1. Count stock.
2. Record purchases.

| Item | Target |
|---|---|
| Food cost | 30% |

## FAQs

### What is a good food cost?

Around 30% for most casual dining restaurants.

**Do cafés differ?** Yes, beverage-led cafés can run lower.
`;

  test("splitArticle", () => {
    const a = splitArticle(sample);
    assert.deepEqual(a.intro, [
      { t: "p", text: "Most restaurant owners lose money in the first year because food cost is not tracked weekly." },
      { t: "p", text: "This guide covers what to track and how." },
    ]);
    assert.deepEqual(a.quickAnswer, {
      title: "Quick Answer",
      id: "quick-answer",
      text: "",
      points: ["Track food cost weekly, not monthly.", "Aim for 28–32% food cost for casual dining."],
    });
    assert.deepEqual(a.sections, [
      {
        title: "What to track",
        id: "what-to-track",
        blocks: [
          { t: "p", text: "Track **purchases**, *closing stock* and [sales](/contact)." },
          { t: "h3", text: "Weekly checklist", id: "weekly-checklist" },
          { t: "ol", items: ["Count stock.", "Record purchases."] },
          { t: "table", headers: ["Item", "Target"], rows: [["Food cost", "30%"]] },
        ],
      },
    ]);
    assert.deepEqual(a.faqs, [
      { question: "What is a good food cost?", answer: "Around 30% for most casual dining restaurants." },
      { question: "Do cafés differ?", answer: "Yes, beverage-led cafés can run lower." },
    ]);
    assert.equal(a.faqTitle, "FAQs");
    assert.equal(a.faqLead, null);
    assert.equal(a.faqId, "faqs");
  });

  test("headingIds", () => {
    assert.deepEqual(headingIds(sample), [
      { title: "Quick Answer", id: "quick-answer" },
      { title: "What to track", id: "what-to-track" },
      { title: "FAQs", id: "faqs" },
    ]);
  });

  test("inline of the section paragraph", () => {
    const p = splitArticle(sample).sections[0].blocks[0];
    assert.deepEqual(parseInline(p.text, "eatitude.com"), [
      { t: "text", v: "Track " },
      { t: "strong", c: [{ t: "text", v: "purchases" }] },
      { t: "text", v: ", " },
      { t: "em", c: [{ t: "text", v: "closing stock" }] },
      { t: "text", v: " and " },
      { t: "link", href: "/contact", external: false, c: [{ t: "text", v: "sales" }] },
      { t: "text", v: "." },
    ]);
  });

  test("ids are unique across the whole article", () => {
    const a = splitArticle("### Pricing\n\nintro\n\n## Pricing\n\n## Quick answer\n\nOk.\n\n## FAQ\n\n### Pricing?\n\nYes.\n\n## Quick Answer\n\n- a");
    assert.equal(a.intro[0].id, "pricing");
    assert.equal(a.sections[0].id, "pricing-2");
    assert.equal(a.quickAnswer.id, "quick-answer");
    assert.equal(a.faqId, "faq");
    assert.equal(a.sections[1].id, "quick-answer-2");
    assert.deepEqual(headingIds("### Pricing\n\nintro\n\n## Pricing\n\n## Quick answer\n\nOk.\n\n## FAQ\n\n### Pricing?\n\nYes.\n\n## Quick Answer\n\n- a").map((h) => h.id), [
      "quick-answer",
      "pricing-2",
      "quick-answer-2",
      "faq",
    ]);
  });
});
