# Eatitude Website Redesign: Brief for the Coding Agent

## 1. What this project is

This is the website for **Eatitude**, a food and beverage (F&B) consultancy in Chennai, India. It is a **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** site. Most of the content comes from a **headless WordPress** backend through WPGraphQL (`app/utils/fetchQueryData.ts`, env `WP_GRAPHQL_URL`). The rest is written directly in the page files.

**Your job:** rebuild the **visual design and all animations** from scratch, with a completely new layout, new components and new motion. Keep **every piece of content, the brand theme (colours, fonts, logo, dark mood), every URL and all functionality exactly the same.** A visitor should see the same words, images and brand, presented in a design that looks clearly different from the current one.

Work in this same repository on a new git branch called `redesign`. Do **not** start from an empty project, because the content lives in WordPress queries *and* in hardcoded JSX, and both must survive unchanged.

---

## 2. Step 0: Audit before you change anything

1. Read every file under `app/(site)/`, `app/components/`, `app/utils/`, `app/globals.css`, `app/(site)/index.css`, `app/pageUtils.tsx` and `next.config.ts`.
2. Write `REDESIGN_INVENTORY.md` listing every route, every section on each route, every component, and every animation or effect it currently uses.
3. **Content snapshot (needed to prove nothing changed):** on the current `main` code, run `npm run build && npm start`. Then write a small Node script (`scripts/content-snapshot.mjs`, using the existing `puppeteer` dependency) that visits every route below and saves, for each one: the visible text (`document.body.innerText`, whitespace normalised), every `<img>` src and alt, every `<a>` href, the `<title>`, meta description, canonical link, and every JSON-LD block. Save the result to `snapshots/before.json`. You will run the same script at the end and compare.

### Routes (all must exist after the redesign, with the same paths)
- `/`
- `/about-us`, `/contact`, `/career`, `/thank-you`, `/blog`, `/blog/[id]/[slug]`
- `/services`, `/services/restaurant-consulting`, `/services/cafe-consulting`, `/services/cloud-kitchen-consulting`, `/services/qsr-consulting`, `/services/food-beverage-business-consulting`, `/services/hospitality-consulting`
- `/menu-innovation-and-strategy`, `/manpower-consulting`, `/material-sourcing`, `/machinery-and-equipment`, `/management-consulting`, `/food-and-beverage-marketing-strategy`
- `/privacy-policy`, `/terms-conditions`, the 404 page (`app/not-found.tsx`)
- `/admin/**` is **out of scope**. Do not restyle or touch it.

---

## 3. Do NOT change: hard rules

### Content
- **Every word of copy stays exactly the same**: headings, paragraphs, button labels, list items, stats ("200+", "30%", "3×"…), footer text ("Crafted with Flavour, driven by passion."), the notice-bar text, form labels and placeholders, policy pages. Do not rewrite, shorten, "improve", fix typos, or reorder sentences inside a block.
- **The order of sections on each page stays the same.** Change how each section looks, not where it sits.
- **Heading levels stay the same** (one `h1` per page; keep the `h2`/`h3` hierarchy and `tagMap` overrides) for SEO.
- Commented-out sections (Testimonials, Blogs on home) stay commented out.

### Data layer (keep the logic; you may restyle the JSX around it)
- `app/utils/fetchQueryData.ts`, all GraphQL query strings, `groupByParent.ts`, `pageRenderer.tsx`, `types.ts`.
- `app/utils/BlockRenderer.tsx` and its **anchor-based system**: WordPress blocks carry anchors (`title`, `titleCnt`, `subtitle`, `subtitleCnt`, `description`, `descriptionCnt`, `descriptionItalic`, `fancyCTA`, `leading`, `ourStoryFigure`, `achievementsBody`, `ourServicesBody`, `whoWeServeBody`, `careersBody`, `careersBadge`, `whatWeDoBody`, `ourProcessBody`, `trustedByBody`, `tertiaryCnt`, etc.). Those anchors map to `classMap`, `componentMap` and `tagMap`. Keep every anchor key working. Only change the **class strings and the components they point to**.
- The `sectionMapper` in `app/(site)/page.tsx` (heroSection, ourStorySection, achievementsSection, ourServicesSection, resultSection, whoWeServeSection, careersSection, whatWeDoSection, ourProcessSection, trustedBySection, contactUsSection). Each section must still receive `blocks` and render them.
- **Inline-markup meaning inside content** (`app/components/MixedWords.tsx`): `<mark>` = highlighted phrase, `<em>` = orange gradient text, `<strong>`/`<b>` = bold. Keep that meaning, but **design a new look and a new animation** for each (see section 6).
- `CTA.tsx` parses `<a href><span>label</span></a>` HTML coming from WordPress. Keep the parsing and the `href`/`target` behaviour. Redesign only the button.
- Icons that arrive from WordPress as raw SVG strings (`serviceIcon`, `achievementIcon`, `careerIcon`, `ourProcessIcon`) keep rendering via `dangerouslySetInnerHTML` with `currentColor`.

### Functionality
- Contact form, Careers form (`career/components/CareersForm.tsx`), Cloudflare Turnstile (`TurnStile.tsx`), server actions (`app/server/actions.ts`), all `app/api/**` routes, and the redirect to `/thank-you`. Same fields, same validation, same names and ids, same submit flow. **Only the visual styling changes.**
- Header nav behaviour: Services dropdown (hover on mouse, first-tap-opens on touch, Esc closes, click-outside closes, closes on route change), active-link state, and a mobile menu. You may redesign these completely, but keep this behaviour and keyboard accessibility.
- `Breadcrumbs.tsx` logic and its JSON-LD; `Notice.tsx` (hidden on `/career*`); `Accordion.tsx` must keep answers **in the DOM** when collapsed (SEO) and keep its aria attributes.
- SEO: every `layout.tsx` metadata export, `pageMetadata.ts`, `schema.ts` (JSON-LD), `JsonLd.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`, `app/llms.txt/route.ts`, canonicals, `lang="en-IN"`.
- `app/utils/site.ts` (`SITE`, `SERVICES`, `PAGE_LABELS`) is the single source of business facts and menus. Keep using it.
- Google Tag Manager snippet in `app/(site)/layout.tsx`.
- `next.config.ts`: redirects, image `remotePatterns`, security headers and **CSP**. Any library you add must work under that CSP. Bundled npm packages are fine. No new third-party script/CDN domains.
- All links, phone numbers, emails, WhatsApp link, social URLs, map coordinates: unchanged, even where they look inconsistent.
- Images in `/public` and from WordPress: same files and same `alt` text, still rendered with `next/image`.

---

## 4. KEEP: the brand theme

Put these into Tailwind v4 `@theme` tokens in `app/globals.css` and use the tokens everywhere. No scattered hex codes.

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#0c0c0c` | page background (dark only, no light mode) |
| `--color-surface` | `#181a1b` | raised surfaces; also text colour on orange |
| `--color-surface-2` | `#1d1d1d` | inputs, secondary surfaces |
| `--color-line` | `#383838` | borders |
| `--color-line-strong` | `#606060` | highlight edges |
| `--color-text` | `#e4e6e7` | body text |
| `--color-muted` | `#a9acae` / `#aeb4b7` | secondary text, meta |
| `--color-brand` | `#e96f24` | primary orange |
| `--color-brand-2` | `#e27735` | orange gradient end (brand gradient = `#e96f24 → #e27735`) |
| `--color-brand-soft` | `#f0945b` / `#ee8f54` | light orange accents |
| `--color-copper` | `#e5a178 → #a7653d` | icon chip / badge gradient |
| `--color-steel` | `#737373 → #d9d9d9` | neutral gradient |
| `--color-ember` | `#291a10` | dark warm shadow tint |

- **Fonts:** Montserrat (primary, variable, `--font-montserrat`) and Poppins (secondary, 300/400/500/700, `--font-poppins`), both loaded via `next/font/google` as now. You may change sizes, weights, tracking and hierarchy (e.g. much larger display headings), but not the font families.
- **Logos:** `/eatitude_logo_orange_white.svg` on dark backgrounds, plus the other logo files in `/public`.
- `themeColor` stays `#0c0c0c`.
- Mood: dark, warm, premium, appetising, with orange as the single accent. Keep it.

---

## 5. REPLACE: the current design language (do not reproduce any of this)

The current site uses all of the following. **Do not carry any of it over**, not even restyled versions:

- Every section centred in a single narrow column, each one `min-h-svh`, with a centred title + subtitle stacked on top.
- Frosted-glass "card" (`.card`): dark gradient, `backdrop-blur`, inset gray/brown bevel shadow, used for almost every block.
- Big blurred orange and gray **"bubble" circles** in section corners (`.bubble`, `.bubbles`).
- The white spotlight cone overlay (`.light-ray`).
- The pill CTA with a **rotating conic-gradient glowing border** (`.flashy-cta`).
- `<mark>` drawn as a **skewed orange block that sweeps in** behind the text.
- Stats counters built with CSS `@property` integer counting plus a mirrored "reflection" underneath.
- Infinite horizontal **marquees** (orange notice bar, "Who we serve" two-row marquee, Outro marquee).
- "Hovering badge" cards: a round icon badge sitting in a radial-mask cutout at the card corner (Our Process, About values).
- Dashed orange vertical **timeline** with alternating left/right cards.
- Copper rounded-square icon chip beside each service card.
- Big gradient "1." "2." numbers on the left of "What we do" cards.
- Logo grid of small square cards (Trusted By).
- Glass header bar with rounded bottom corners; mobile drawer sliding in from the right.
- Plain "Loading..." text on loading screens.

---

## 6. NEW: design direction

Direction: **"Editorial Kitchen"**. Think of a high-end food magazine crossed with a modern agency site. Use asymmetric grids, oversized typography, generous negative space, thin hairline rules (`--color-line`), and orange used sparingly, as a sharp accent. Surfaces are mostly flat (solid `surface` blocks, hairline borders, subtle grain or noise texture allowed) **instead of glass**. Content width up to `max-w-7xl` with a 12-column grid. Sections vary in rhythm: some full-bleed, some split, some framed. You may refine this direction, but the result must be obviously different from section 5 and consistent across every page.

### Global components (rebuild each one)
- **Header:** transparent over the hero, turning solid `bg` with a hairline bottom border after scrolling. Hides on scroll-down, reappears on scroll-up. Logo left, links centre, CTA right. The Services dropdown becomes a **full-width mega-menu panel** listing all 12 services from `SERVICES` in columns, each with its `description` in muted small text, plus a "View all services →" link.
- **Mobile menu:** full-screen overlay that opens with a clip-path circle growing from the hamburger. Large stacked links with staggered entrance, services in an expandable group, CTA at the bottom. Locks body scroll and traps focus.
- **Notice bar:** slim top strip. Instead of a marquee, the two messages **crossfade/slide vertically** in turn every few seconds. Keep its hide-on-`/career` rule.
- **CTA button:** solid orange (brand gradient) with dark `surface` text, squared or slightly rounded corners, an arrow icon that slides on hover, a fill-sweep hover state, and a subtle **magnetic pull** toward the cursor on desktop. Also design a secondary outline variant.
- **Section heading pattern:** a small uppercase eyebrow label with a section index (`01 — Our Story`), a large display title (left-aligned on desktop), and the subtitle in muted text. Build it on top of the existing title/subtitle anchors.
- **`<mark>` highlight:** text turns orange while a hand-drawn SVG underline or brush stroke **draws itself** under the phrase when it scrolls into view.
- **`<em>` gradient text:** keep the orange gradient, plus a slow subtle shimmer sweep on first reveal.
- **Breadcrumbs:** small mono-style trail with `/` separators and hover underline.
- **Footer:** large editorial footer. A huge "Let's cook up something great" style statement **may only reuse existing copy** (e.g. the existing tagline), so don't invent text. Then a 4-column link grid (Quick Links, Consulting, Services, Contact), social icons with hover lift, address/phone/email from `SITE`, and the copyright row. No bubbles.
- **Accordion (FAQs/lists):** hairline-separated rows with a large index number, a `+` that rotates to `×`, and a smooth height animation (keep the DOM-present rule).
- **Forms:** underline-style inputs (bottom border only) with floating labels and an orange focus line that grows from the centre. Chip-style checkbox/radio groups, a styled file input, and a new loading spinner on submit. Field numbering may stay as a design element but must look new.
- **Loading states (`loading.tsx`):** replace "Loading..." with a branded skeleton or a small animated logo mark. Respect reduced motion.
- **404 page:** restyle to match.

### Home page sections (same order, same content, new layouts)
1. **Hero:** full-viewport split layout. Huge `h1` on the left with a line-by-line masked reveal, description and CTA below. On the right, an abstract animated composition built only from CSS/SVG shapes in brand colours (no new stock images), e.g. slowly orbiting plate/ring shapes or a gradient mesh that follows the cursor.
2. **Our Story:** two columns. The founder image gets a parallax effect and a clip-path reveal inside a tall framed panel. Text sits in a narrow editorial column with a drop-cap first letter. Highlighted names use the new `<mark>` effect.
3. **Achievements:** a horizontal band of big numbers separated by vertical hairlines. Numbers **roll like an odometer** when in view (per-digit vertical roll), with the suffix (`+`, `%`) fading in last.
4. **Our Services:** **bento grid** of uneven tiles on desktop (one large featured tile, others smaller), a single column on mobile. Each tile: icon top-left, title, description; on hover the border turns orange, a radial spotlight follows the cursor, and the icon nudges.
5. **Result:** full-bleed statement section with very large centred-left type. Words fade from muted to full `text` colour as the user scrolls (scroll-linked text fill).
6. **Who We Serve:** replace the marquee with an **interactive tag cloud / pill grid** of all `weServeFor` items. Pills stagger in, and hovering one fills it orange. Keep the "We partner with" label and its icon.
7. **Careers:** split section: text and badge on one side, career cards as a vertical list with hairline separators and a hover arrow on the other.
8. **What We Do:** **sticky-scroll section.** The left column stays pinned showing the current step number and title. The right column scrolls through each item. On mobile, simple stacked items.
9. **Our Process:** **stacking cards.** Each process card pins and the next slides up over it while scrolling (desktop). On mobile, a vertical stepper with a progress line that fills as you scroll.
10. **Trusted By:** an infinite **logo wall** in a grid, logos grayscale by default and coloured on hover, staggered fade-in. No marquee.
11. **Contact Us:** a large framed CTA panel with a subtle animated orange gradient border line drawing around it. CTA button inside.

### Inner pages
- **Service pages** (6 under `/services/*` plus the 6 standalone service pages): shared template. Hero with title/subtitle/CTA in the new split hero style; stats band (same odometer component); content blocks in an editorial two-column layout; the services list (`ServicesRenderer`) as numbered rows; the "Thinks Like an Owner" timeline becomes a **horizontal scroll-snap step track** on desktop and a vertical stepper on mobile; the cost-optimisation stats as large figure cards; the "Who Needs This Service?" grid (`Services.tsx`) as an icon grid with hover states; FAQs in the new accordion; `OutroSection` as the new Contact-style CTA panel (its marquee becomes the pill grid).
- **`/services`:** index of all services as large hoverable rows. Each row reveals its description and an arrow on hover.
- **About:** same sections; the values (Innovation, Integrity, Excellence) as three tall columns with large icons.
- **Blog list and blog post:** magazine layout. Featured post large, others in a grid, image zoom on hover. Post page: wide featured image, readable 68ch body column, new blockquote style (large orange quotation mark), info strip with date/read time.
- **Contact, Career, Thank-you, Privacy, Terms:** apply the same system. Policy pages get a sticky table of contents on desktop.

---

## 7. NEW: animation system

- Use **`motion`** (the `motion/react` package, formerly Framer Motion) for scroll reveals, stagger, sticky/pinned scroll effects and the layout animations. Smooth scrolling with **`lenis`** is optional; if you use it, keep native anchor links (`/#our-story-section`) working.
- Keep pages as **Server Components**. Put motion into small client wrappers (`<Reveal>`, `<Stagger>`, `<Parallax>`, `<Odometer>`, `<MagneticButton>`, `<DrawUnderline>`, `<ScrollTextFill>`, `<StickySteps>`, `<StackCards>`) in `app/components/motion/`. Do not turn data-fetching sections into client components.
- Replace `SectionAnimator.tsx` and the `section-animate` class system with the new wrappers, and remove the old keyframes and CSS (`cta-rotate`, `animate-bg`, `animate-txt`, `stats-keyframe`, `achievement-counter-keyframe`, `scroll`, `scroll-reverse`, `navigate-animation`, `footer-link-anim`, bubbles, light-ray, card bevels) once nothing uses them.
- Motion language: easing `cubic-bezier(0.22, 1, 0.36, 1)`, durations 0.5–0.9s for reveals and 150–250ms for hovers, stagger 60–90ms. Animate only `transform`, `opacity`, `clip-path` and `filter`. No layout-thrashing properties.
- Page transitions: customise the existing `@view-transition { navigation: auto; }` with `::view-transition-old/new(root)` (a short fade + slight upward slide). Give the header its own `view-transition-name` so it does not flash.
- **Accessibility and performance (required):**
  - Respect `prefers-reduced-motion`: disable parallax, pinning, magnetic, odometer roll and text fill, and show final states instantly.
  - The hero `h1` and LCP image must be visible in the server HTML. Reveal with `transform` only, never start the LCP element at `opacity: 0`.
  - No content hidden from crawlers. Everything must render without JavaScript.
  - No layout shift (CLS < 0.1), no horizontal page scroll at any width from 320px to 1920px.
  - Every interactive element gets a visible orange focus ring.

---

## 8. Process

1. Create the `redesign` branch. Do the audit and `snapshots/before.json` (section 2).
2. Build tokens, typography scale and the motion primitives first.
3. Rebuild the global components (Header, mobile menu, Notice, CTA, Footer, Breadcrumbs, section heading, Accordion, form styles).
4. Rebuild the home page section by section, then the service template, then the remaining pages.
5. Delete dead CSS and old components. Keep components that other files still import, or update every import.
6. After each major step, run `npm run lint` and `npm run build` and fix every error.

## 9. Acceptance checklist (verify all before saying you're done)

- [ ] `npm run lint` and `npm run build` pass with no errors.
- [ ] Re-run `scripts/content-snapshot.mjs` into `snapshots/after.json` and diff it against `before.json`: **visible text, image src/alt, link hrefs, titles, meta descriptions, canonicals and JSON-LD are identical** on every route. Report the diff output. Any difference must be explained, and only layout-only differences (e.g. duplicated hidden marquee text removed) are acceptable.
- [ ] Contact and Careers forms submit successfully end to end (Turnstile included) and redirect to `/thank-you`.
- [ ] Desktop dropdown/mega-menu works with mouse, touch and keyboard. The mobile menu opens, closes, traps focus and closes on navigation.
- [ ] Checked at 320, 375, 768, 1024, 1440 and 1920px widths with no overflow or broken layouts.
- [ ] Reduced-motion mode checked.
- [ ] Lighthouse on `/` and one service page: Performance ≥ 90, Accessibility ≥ 95, SEO = 100.
- [ ] None of the patterns listed in section 5 remain anywhere in the site.
- [ ] `/admin` is untouched and still works.

When finished, give me: a summary of the new design system, a list of new and removed components, the content-diff result, the Lighthouse scores, and anything you could not do along with the reason.
