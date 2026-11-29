# Eatitude redesign: pre-redesign inventory

Audit of the site as it stood before the `redesign` branch (baseline commit
`05bcd44`, a copy of the `Eatitude` working tree). Content snapshot of every
route: `snapshots/before.json` (made with `scripts/content-snapshot.mjs`).

## Global shell (`app/(site)/layout.tsx`)

Order inside `<body>`: GTM `<noscript>` iframe → Organization JSON-LD →
`Notice` → `Header` → `Breadcrumbs` → page → `Footer` → GTM script
(`afterInteractive`). `lang="en-IN"`, `themeColor #0c0c0c`, Montserrat
(variable) + Poppins (300/400/500/700) via `next/font/google`.

| Component | File | Behaviour | Current effects |
|---|---|---|---|
| Notice bar | `components/Notice.tsx` (client) | Hidden on `/career*`. Two messages linking to `/career`. | Orange gradient strip, infinite marquee (`.marquee`, `scroll-reverse`), messages duplicated ×2 |
| Header | `components/Header.tsx` | Sticky. Logo, 6 links, CTA "Contact Us" → `/contact` | Glass bar (`backdrop-blur-xl`, rounded bottom corners, inset bevel) |
| Desktop nav | `components/NavLinksClient.tsx` (client) | Services dropdown: hover (mouse, 200 ms close delay), first tap opens on touch, focus opens, Esc / blur / outside pointerdown close, closes on route change. Active link state. | `footer-link-anim` underline, glass dropdown, 2-col list + "View all services →" |
| Mobile menu | `components/MobileNavigation.tsx` (client) | Hamburger toggles drawer; links + service children; CTA "Contact Us" → `https://wa.me/919600045168` | Drawer slides in from the right, glass, orange left bars |
| Breadcrumbs | `components/Breadcrumbs.tsx` (client) | Trail from `PAGE_LABELS`; skipped on home, blog posts (own trail), unknown paths. BreadcrumbList JSON-LD. | Plain muted text, `/` separators |
| Footer | `components/Footer.tsx` | Logo, tagline "Crafted with Flavour, driven by passion.", blurb, 4 socials; groups Quick Links / Consulting (SERVICES 0–5) / Services (SERVICES 6–11) / Legal & Info / Contact (address → Google Maps, email, WhatsApp); copyright | Bubbles, glass panel, dashed orange rules, skewed orange `h4` labels, `footer-link-anim` |
| CTA | `components/CTA.tsx` | Parses WP `<a href><span>label</span></a>`; renders `<a target="_blank" rel="noopener noreferrer">` | `.flashy-cta` rotating conic-gradient glowing pill (`cta-rotate`) |
| MixedWords | `components/MixedWords.tsx` | Parses inline HTML: `<mark>` → `.highlight`, `<em>` → `.gradient-bold`, `<strong>` → `.bold`. Optional `href`, `anim`. | `<mark>`: skewed orange block sweeping in (`animate-bg`, `animate-txt`, `@property --percentage`). `<em>`: orange gradient text. |
| Section | `components/Section.tsx` | `<section>` wrapper; optional `SectionAnimator` | `min-h-svh`, centred single column |
| SectionAnimator | `components/SectionAnimator.tsx` (client) | Adds `.section-animate` to parent when 20% in view (once) | Triggers all CSS keyframes |
| SectionLeading | `components/SectionLeading.tsx` | Title/subtitle renderer (not used by current pages) | — |
| Card | `components/Card.tsx` | `div.card` | Frosted glass, inset grey/brown bevel |
| WhileInViewCard | `components/WhileInViewCard.tsx` (client) | `.card.reveal-card` toggled `.in-view` | Fade + slide up |
| FancyCard | `components/FancyCard.tsx` | List of title/description/icon cards (Our Process, About values) | "Hovering badge" icon in radial-mask cut-out |
| WhoWeServe / Marquee | `components/WhoWeServe.tsx` | Pill list, duplicated for marquee | Infinite two-direction marquee |
| ListsRenderer | `components/ListsRenderer.tsx` | Numbered `<em>` titles in cards (service pages) | Gradient "1." numbers, glass cards |
| Services | `components/Services.tsx` | "Who Needs This Service?" — 10 audience cards with icons | Glass cards, orange icons |
| OutroSection | `components/OutroSection.tsx` (async) | h4 "Ready to elevate…", text, who-we-serve marquee, CTA "Contact Now" | Marquee, outlined heading shadow (`.policy-heading`) |
| Accordion | `components/Accordion.tsx` (client) | FAQ; answers always in DOM (grid-rows collapse), `aria-expanded/controls`, `role=region` | Glass card rows, rotating `+` |
| BlogCard | `components/BlogCard.tsx` | Image, date/read-time strip, `<em>` title link, description, category chips, corner link | Radial-mask corner badge with `navigate-animation` |
| ContactForm | `components/ContactForm.tsx` (client) | 3 field groups, react-phone-number-input, CF7 id/hash, Turnstile token, POST `/api/contact`, → `/thank-you` | Glass card, numbered fields via `data-field-num` pseudo-elements, conic loader |
| CareersForm | `(site)/career/components/CareersForm.tsx` (client) | Multi-section form, file validation, radios, POST `/api/career`, → `/thank-you?type=career` | Same as ContactForm + dashed field trees |
| TurnStile | `components/TurnStile.tsx` (client) | Loads Cloudflare script only on form pages | Hidden widget |
| JsonLd | `components/JsonLd.tsx` | Escaped JSON-LD `<script>` | — |
| Loading | `(site)/*/loading.tsx` (12 identical files) | — | Plain "Loading..." text |
| 404 | `app/not-found.tsx` | Rendered without the site layout; imports `globals.css` | Gradient text h1 with outlined shadow, flashy CTA |

## Routes and sections (in order)

Home `/` — WordPress block page (`EatitudeLandingPageLandingPageBlock`); the
order comes from WordPress via `pageRenderer` + `sectionMapper`:

| # | Anchor | Content | Current layout / effects |
|---|---|---|---|
| 1 | `heroSection` | h1 (`titleCnt`, `<em>`), description, `fancyCTA` | Centred, white `.light-ray` cone |
| 2 | `ourStorySection` | h2 + subtitle, founder image (`ourStoryFigure`), 4 paragraphs with `<mark>` names | Image inside `.bubbles` circles, centred column |
| 3 | `achievementsSection` | 7 ACF stats (`achievementsBody`) | Glass cards, CSS `@property` integer counters + mirrored reflection, bubbles |
| 4 | `ourServicesSection` | h2, `subtitleCnt` with `<mark>`, italic description, 7 ACF services | Glass cards, copper icon chip, `<mark>` titles |
| 5 | `resultSection` | h2 (`<em>`), description, italic line, CTA | Centred, light-ray |
| 6 | `whoWeServeSection` | h2, h3 `descriptionCnt`, description, "We partner with" + icon, 11 ACF items, tertiary paragraph | Two-row infinite marquee |
| 7 | `whatWeDoSection` | h2 + subtitle, 3 ACF items, CTA | Gradient "1." numbers, glass cards, bubbles |
| 8 | `ourProcessSection` | h2 + subtitle, 4 ACF steps | FancyCard hovering badges |
| 9 | `careersSection` | h2, badge, 3 paragraphs, 6 ACF roles, CTA | Copper badge with dashed rule, glass cards, bubbles |
| 10 | `contactUsSection` | h2, description, CTA | Bubbles |
| — | `trustedBySection` | Mapped in code, **not present in WordPress content**, so it does not render today | Logo grid of square cards |
| — | Testimonials, Blogs | Commented out | — |

Inner pages (h1/h2 outline):

- `/about-us`: hero h1 → About Eatitude → Our Achievements (`AchievementsBody`) → Discover Eatitude (`WhatWeDoBody`) → Our Values (FancyCard ×3) → OutroSection.
- `/contact`: WordPress blocks (h1, description, `contactFormSection` → ContactForm) → Visit Our Chennai Office (address + map iframe).
- `/career`: h1 Join Our Team → Our Job Openings + `CareerCards` → WordPress blocks (`careerFormSection` → CareersForm) → OutroSection.
- `/thank-you`: h1 + message by `?type=` (client, `useSearchParams`).
- `/blog`: h1 Blogs, h2 subtitle, BlogCard list (1 post at audit time).
- `/blog/[id]/[slug]`: own Breadcrumbs, BlogPosting JSON-LD, FeaturedImage (h1 + tags overlay), BlogInfoStrip, WordPress blocks (`blogTextsGroup`, `blogImageGroup`, `blogBlockQuote`).
- `/services`: hero h1 → "Our Expert Consulting Services" timeline (3) → Core Consulting Services (6, linked) → Specialized Consulting (10) → Industry-Specific Consulting (5) → FAQ (Accordion + FAQPage JSON-LD).
- `/services/restaurant-consulting`: hero (h1, h2, text, CTA) → stats ×4 → Your Dedicated F&B Consultant + ServicesRenderer ×5 → Thinks Like an Owner timeline ×4 → Cost Optimization stats ×3.
- `/services/cafe-consulting`: hero → Café Consulting Services We Offer (ServicesRenderer) → Why Choose Eatitude? timeline → Let's Brew Something Remarkable → FAQs (Accordion).
- `/services/cloud-kitchen-consulting`, `/qsr-consulting`, `/food-beverage-business-consulting`, `/hospitality-consulting`: hero → "…Struggle(s)" ListsRenderer → "What Is …?" → Our Services ListsRenderer → "Why You Need Expert …?" timeline → closing CTA section.
- `/menu-innovation-and-strategy`, `/material-sourcing`, `/machinery-and-equipment`, `/management-consulting`, `/food-and-beverage-marketing-strategy`: hero → approach timeline → Who Needs This Service? (`Services`) → process cards → OutroSection (not on menu page).
- `/manpower-consulting`: hero → staffing roles (`CareerCards`) → OutroSection.
- `/privacy-policy`, `/terms-conditions`: h1 then numbered `<strong>` headings (`.policy-heading` outline shadow) with paragraphs and bullet lists.
- 404: h1 + "Go to Home Page".
- `/admin/**`: out of scope. Uses `globals.css` classes `.card`, `.form`, `.flashy-cta`, `.light-ray`, `.bubble`.

## Animations and effects in use (all to be replaced)

| Effect | Where defined | Used by |
|---|---|---|
| `cta-rotate` conic glow border | `globals.css` `.flashy-cta` | CTA everywhere, admin |
| `animate-bg` / `animate-txt` mark sweep | `globals.css`, `index.css` | `<mark>` |
| `stats-keyframe`, `achievement-counter-keyframe` + reflection | `globals.css`, `index.css` | Service stats, Achievements |
| `scroll`, `scroll-reverse` marquees | `index.css` | Notice, Who We Serve, Outro |
| `navigate-animation` | `index.css` | BlogCard corner badge |
| `footer-link-anim` | `index.css` | Header + footer links |
| `.reveal-card` | `globals.css` | WhileInViewCard |
| `.bubble`, `.bubbles`, `.light-ray` | `globals.css` | Most sections, admin |
| `.card` glass bevel, `.with-hovering-badge`, `.timeline`, `.leading-number`, `.policy-heading` | `globals.css`, `index.css` | Most components |
| `@view-transition { navigation: auto }` | `globals.css` | Page navigations |

## Data layer (kept unchanged)

`utils/fetchQueryData.ts`, `groupByParent.ts`, `pageRenderer.tsx`,
`BlockRenderer.tsx`, `types.ts`, all GraphQL query strings, anchors
(`title`, `titleCnt`, `subtitle`, `subtitleCnt`, `description`,
`descriptionCnt`, `descriptionItalic`, `descriptionContainer`, `fancyCTA`,
`leading`, `ourStoryArticle`, `ourStoryFigure`, `ourStoryFigureCaption`,
`ourStoryTertiaryWrapper`, `achievementsBody`, `ourServicesTertiaryWrapper`,
`ourServicesBody`, `whoWeServeBody`, `whoWeServeTertiaryContainer`,
`tertiaryCnt`, `careersTertiaryWrapper`, `careersBadge`,
`careersTertiaryContainer`, `careersBody`, `whatWeDoBody`, `ourProcessBody`,
`trustedByBody`, `contactFormSection`, `careerFormSection`, `blogTextsGroup`,
`blogImageGroup`, `blogBlockQuote`, `blogDescription`), server actions, API
routes, SEO files, `site.ts`.
