/**
 * Adds one sample article that shows every part of the article format
 * (intro, Quick Answer, headings, list, quote, table, image, rule, FAQs).
 *
 *   node scripts/blog-seed.mjs             # adds it as a draft
 *   node scripts/blog-seed.mjs --publish   # adds it published
 *   node scripts/blog-seed.mjs --force     # replaces an existing sample
 *
 * Uses DATABASE_URL from the environment, .env.local or .env.
 */
import crypto from "node:crypto";
import { connect } from "./lib/db.mjs";

const publish = process.argv.includes("--publish");
const force = process.argv.includes("--force");

const CATEGORY = "Cloud Kitchens";
const SLUG = "how-to-start-a-cloud-kitchen";

const content = `Most new cloud kitchens fail in their first year, and it is rarely because of the food. It is the wrong location, a kitchen that slows the line down, or a menu that is too big to cook consistently.

This guide covers what a cloud kitchen needs on day one, what it costs in India, and how to launch in about eight weeks.

## Quick Answer

- A cloud kitchen is a delivery-only restaurant: no dining area, orders come through apps and your own website.
- A single-brand kitchen in a metro city needs 300–500 sq ft and roughly ₹15–25 lakh to set up.
- You need an FSSAI licence, a trade licence, fire NOC and GST registration before the first order.
- Start with 12–18 dishes that share ingredients; add brands only once the first one is profitable.

## Choosing the location

Delivery apps show your kitchen to customers within a few kilometres, so the location decides who can order from you.

### What to check before you sign

1. How many orders do similar kitchens nearby get per day?
2. Is there a residential or office cluster within 4 km?
3. Can delivery riders park and pick up quickly?

> Tip: rent a slightly smaller space in a better area. A cheap kitchen in the wrong place stays quiet.

## Cloud kitchen vs dine-in restaurant

| | Dine-in restaurant | Cloud kitchen |
|---|---|---|
| Space needed | 1,500+ sq ft | 300–500 sq ft |
| Set-up cost | ₹50 lakh+ | ₹15–25 lakh |
| Staff | 15–25 | 5–8 |
| Time to launch | 4–6 months | 6–8 weeks |

![A compact cloud kitchen line with separate prep, cooking and packing stations](/blog-fork.jpg)

## How to launch in eight weeks

1. Finalise the menu and recipes, with exact portion weights.
2. Apply for licences while the kitchen is being fitted.
3. Install equipment in the order the food moves: storage, prep, cooking, packing.
4. Run a two-week trial with friends and family orders.
5. Go live on the delivery apps and your own website.

---

Want help planning yours? Read about our [cloud kitchen consulting](/services/cloud-kitchen-consulting) or [talk to our team](/contact).

## FAQs

### How much does it cost to start a cloud kitchen in India?

A single-brand kitchen in a metro city usually needs ₹15–25 lakh for rent deposit, equipment, licences and the first months of marketing.

### Which licences does a cloud kitchen need?

An FSSAI licence, a trade licence from the local body, a fire NOC, GST registration and, in most states, a shop and establishment licence.

**Can one kitchen run more than one brand?** Yes. Once the first brand is profitable, a second brand that reuses the same ingredients and equipment is the cheapest way to grow.
`;

const words = (content.replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").match(/[\p{L}\p{N}][\p{L}\p{N}'’]*/gu) ?? []).length;

const post = {
  title: "How to Start a Cloud Kitchen in India: Costs, Licences and Layout",
  meta_title: "How to Start a Cloud Kitchen in India (2026 Guide)",
  meta_description:
    "What a cloud kitchen needs on day one: location, set-up costs in India, licences, kitchen layout and a simple eight-week launch plan from Eatitude's chefs.",
  category: CATEGORY,
  tags: ["cloud kitchen", "restaurant business", "food licences"],
  cover_image: "/spagatti-blog.jpg",
  cover_image_alt: "A plated pasta dish ready for delivery packing",
  excerpt: "Location, costs, licences and an eight-week launch plan for a delivery-only kitchen.",
  content,
  word_count: words,
  read_time: `~${Math.max(1, Math.round(words / 200))} min read`,
  faqs: JSON.stringify([
    {
      question: "Do I need a separate kitchen for each delivery app?",
      answer: "No. One kitchen can take orders from every app and your own website at the same time.",
    },
  ]),
  comparison_tables: JSON.stringify([]),
  cta_title: "Planning a cloud kitchen?",
  cta_description: "Our chefs and consultants help with menu, layout, equipment and launch.",
  cta_button_text: "Talk to us",
  cta_button_url: "/contact",
  schema_type: "BlogPosting",
  is_published: publish,
  is_featured: true,
};

const db = await connect();

// Make sure the category exists in the "blog_categories" setting.
const stored = (await db.query("select value from cms_settings where key = 'blog_categories'")).rows[0]?.value?.items ?? [];
if (!stored.some((c) => String(c.name).trim().toLowerCase() === CATEGORY.toLowerCase())) {
  let slug = "cloud-kitchens";
  while (stored.some((c) => c.slug === slug)) slug += "-2";
  const sortOrder = stored.reduce((m, c) => Math.max(m, Number(c.sortOrder) || 0), 0) + 1;
  stored.push({
    id: crypto.randomUUID(),
    name: CATEGORY,
    slug,
    description: "Setting up and running delivery-only kitchens.",
    image: "/donut-blog.jpg",
    imageAlt: "Freshly made doughnuts",
    sortOrder,
    isActive: true,
  });
  await db.query(
    "insert into cms_settings (key, value) values ('blog_categories', $1) on conflict (key) do update set value = excluded.value",
    [JSON.stringify({ items: stored })],
  );
  console.log(`category added: ${CATEGORY}`);
}

const existing = (await db.query("select id from blog_posts where slug = $1", [SLUG])).rows[0];
const cols = Object.keys(post);
if (existing && !force) {
  console.log(`The sample already exists (/blog/cloud-kitchens/${SLUG}). Use --force to replace it.`);
} else if (existing) {
  await db.query(
    `update blog_posts set ${cols.map((c, i) => `${c} = $${i + 2}`).join(", ")}, published_at = coalesce(published_at, now()), updated_at = now() where id = $1`,
    [existing.id, ...cols.map((c) => post[c])],
  );
  console.log(`sample replaced (${publish ? "published" : "draft"})`);
} else {
  await db.query(
    `insert into blog_posts (slug, published_at, ${cols.join(", ")}) values ($1, now(), ${cols.map((_, i) => `$${i + 2}`).join(", ")})`,
    [SLUG, ...cols.map((c) => post[c])],
  );
  console.log(`sample added as ${publish ? "published" : "a draft"}: /blog/cloud-kitchens/${SLUG}`);
}
await db.end();
