# Handoff: Carmelite Encounter website (v2)

## Overview
A rebuild of encounter.uk.net — the Discalced Carmelite mission for young adults and vocations in the UK and Ireland. Seven sections (Home, Events, Contact, Carmelites, Policies, Members, Vocations) plus Support, built entirely from a small component library, with all content held in one data file.

## Quick start in Cursor
1. Unzip, open the folder in Cursor.
2. To see the design: serve the `design/` folder (`npx serve design`) and open `Site.dc.html` (the working site), `Component Library.dc.html`, or `Screens.dc.html` (every page at desktop 1440 + mobile 390). Files must be served over http, not opened via file://.
3. Prompt Cursor with something like:
   > "Read README.md. Build this site in Astro (or Next.js) with TypeScript. Use `tokens.css` as global CSS, `content/site-data.js` as the content source, and recreate each component in `design/*.dc.html` as a real component, then each page. Match the design files exactly."

## About the design files
The files in `design/` are **high-fidelity HTML design references** ("Design Components": `.dc.html` files rendered by `support.js`). They show final look, copy and behaviour, but are not the production stack. Recreate them in a proper framework. Recommended: **Astro** (static, fast, great for a content site; events/policies can move to Markdown or a CMS later) or **Next.js** if you want React throughout. Each `.dc.html` contains a template (HTML with `{{ }}` holes) and a small `class Component` with the logic, so you can port them almost line for line.

## Fidelity
High fidelity. Colours, type, spacing and copy are final, except where content is marked `[in square brackets]`. Those are placeholders to replace (names, dates, policy text, safeguarding contact).

## Architecture
```
tokens.css              all design tokens (CSS custom properties) — lift directly
content/site-data.js    ALL content: events, groups, members, resources, policies, saints, vocations
public/                 images (shield, hero, dark texture)
design/                 HTML reference: Site.dc.html = shell + hash router
```
Routes (hash-based in the prototype → real paths in production):
`/` · `/events` · `/events/[id]` · `/contact` · `/carmelites` · `/policies` · `/members` · `/members/[id]` · `/vocations` · `/vocations/[what|stages|stories|questions|come-and-see|resources]` · `/support`

## Components (build these first)
| Component | File | Props |
|---|---|---|
| Button | Button.dc.html | label, href, variant: primary · secondary · on-dark · text. External links open in a new tab with ↗ |
| SiteHeader | SiteHeader.dc.html | active. Nav: Home, Events, Carmelites, Vocations, Members, Contact + persistent "Get in touch". Collapses to Menu below 1080px |
| SiteFooter | SiteFooter.dc.html | email, WhatsApp, socials, Policies, Support us, carmelite.uk.net, ocd.ie, safeguarding line → /policies, charity no. 272242 |
| SectionHeader | SectionHeader.dc.html | eyebrow, title, intro, tone: light · dark, align: left · center |
| EventCard | EventCard.dc.html | event, layout: card · row, past |
| EventHero | EventHero.dc.html | event. Dark hero + key facts panel (When, Time, Where, Cost, Contact) + register button |
| MemberCard | MemberCard.dc.html | member (photo placeholder if none) |
| ResourceCard | ResourceCard.dc.html | resource. Books/Downloads on a dark ground, others on cream |
| PolicyRow | PolicyRow.dc.html | policy: title, summary, updated, version, View + PDF |
| QuoteBlock | QuoteBlock.dc.html | quote, cite, eyebrow, tone: dark (full-bleed) · light (inline pull quote) |
| FormField | FormField.dc.html | label, type: text · email · tel · select · textarea, options, placeholder, hint |
| WhatsAppCTA | WhatsAppCTA.dc.html | variant: steps (2-step joining) · strip; socials |
| FilterChips | FilterChips.dc.html | options, value, onChange, label, noAll |
| Accordion | Accordion.dc.html | items [{q, a}]. First item open by default |

## Pages
- **Home**: hero with the mission statement and See events / Get in touch buttons; "Start here" (New to faith / Go deeper / Vocation); next 3 upcoming events; Living Flame Groups intro; charism quote → Carmelites; vocations teaser listing 4 pathways; WhatsApp + socials strip.
- **Events**: type chips (Retreat, Festival, Pilgrimage, Living Flame Group, Talk/Course, Social) plus a List/Calendar toggle. The calendar is a Monday-first month grid with prev/next; undated events show under "Dates to be announced". Then Regular groups (Kensington, Oxford, Online) and the Past events archive.
- **Event detail** (template, sample = Advent Day Retreat): EventHero, timetable, venue & travel with a map slot, FAQs accordion, register band. Past events show a notice and hide booking.
- **Contact**: email, WhatsApp, socials; form (name, email, "I'm interested in…" select, message); vocations block (vocations@carmelite.org.uk, vocations@ocd.ie); WhatsApp joining steps.
- **Carmelites**: long scroll with a sticky sub-nav: Our story, Our charism, How we live, Our houses, Saints, Go deeper (resource library filtered by type).
- **Policies**: safeguarding statement + named contact (placeholder) at the top, then category chips and PolicyRows grouped by category.
- **Members**: role and house chips → MemberCard grid. **Member profile** template: portrait, bio, reflection (pull quote), involvement tags, others in the same house.
- **Vocations**: hub (dark intro, 4 pathways, 6 numbered sub-pages) plus the sub-page template with a pill sub-nav: What a vocation is, Stages of formation (6-step timeline), Stories (portrait + pull quote), Questions (accordion), Come and see (events where `vocations: true`), Resources (featured booklet *God Alone Suffices*). Every vocations page ends with a "Speak to the vocations director" CTA.

## Data model (content/site-data.js)
Event: `{ id, title, subtitle, type, start, end (ISO or null), dateLabel, time, venue, address, online, description, image, cost, bookingUrl, bookingLabel, contact, agenda[{time,item}], travel, faqs[{q,a}], vocations }`. An event is past when its id is in `PAST_IDS`. In production, derive this from `end < today`.
Also: `GROUPS`, `MEMBERS`, `RESOURCES`, `POLICIES`, `SAFEGUARDING`, `SAINTS`, `PATHWAYS`, `STAGES`, `VOCATION_FAQS`, `STORIES`. Events and policies are good candidates for Markdown collections or a headless CMS so non-developers can update them.

## Design tokens (tokens.css)
- Colour: cream `#FBF4EA / #F6EADB / #EFDFCB / #E4CFB6`; brown ink `#8A6A4B / #6B4A33 / #4A2A1C / #3A1E16`; dark ground `#241B16 / #1C1511 / #17110E`; maroon (action) `#5C1512`, hover `#7A2A28`; gold rules/labels `#C39A63 / #A8763E / #8A5F2E`; on-dark text `#F3E7D6`, muted `#B9A793`.
- Type: display **Cormorant Garamond** (italic 300/400 for headlines), text **EB Garamond**. Display sizes: `clamp(52px,7.4vw,104px)` / `clamp(40px,5vw,68px)` / `clamp(30px,3.2vw,42px)`. Body 22 / 19 / 16px. Labels: 13px or 11px uppercase, tracking .24em / .2em.
- Spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144. Page gutter `clamp(24px,5vw,72px)`, content max 1180–1280px.
- Radius: 0, 2px (buttons, inputs), 999px (chips only). Rules are 1px; strong rule is gold `#A8763E`. No shadows except the sticky header's border.

## Interactions
Hover: buttons darken (primary) or fill (secondary/on-dark); cards lift their border to gold. Inputs get a gold focus ring. Filters and the view toggle are client-side state. The Carmelites sub-nav smooth-scrolls (offset for the sticky header). The mobile menu toggles below 1080px. Every layout uses auto-fit grids, so it reflows down to 360px.

## Assets
`public/shield.png` (OCD shield), `teresa-avila.jpg` (hero), `dark-ground.jpg` (dark texture). Event and group photos are hotlinked from encounter.uk.net/wp-content/uploads. Download them into `public/` before the old site goes away. Member, house and booklet images are placeholders.

## Before launch
Replace every `[bracketed]` placeholder. Wire up the contact form (e.g. Formspree, Netlify Forms, or a server action). Add the real policy PDFs, the safeguarding contact, Living Flame Group times, member photos (with consent), and the booklet PDF.
