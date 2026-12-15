# Pages

All pages live in `src/pages/`. Static output — no SSR.

**Indonesian since 2026-12-15.** Every commercial page, the header, footer, 404, RSS and calculator are Indonesian (`lang="id"`) at the same URLs as before, so indexed addresses did not change. Every page carries one message: fix the process first, agents last, as Trainer and Consultant in Agentic BPM ([[positioning]]). English posts keep `/blog/`; Indonesian posts are at `/id/blog/`, which the footer and homepage link to. `/learn`, `/newsletter`, `/case-studies`, `/projects` and the resumes are still English. `/learn` and `/newsletter` are parked: noindex, out of the footer and the sitemap.

Since 2026-11-28 every page except the resumes uses the Hallmark Terminal theme. `src/styles/global.css` imports `tokens.css` and maps the legacy `--black`, `--gray*` and `--accent` variables to the Terminal palette as RGB triples. Pages use token colours only: no literal hex, no shadows, square corners, no tracked-caps labels, no opacity-0 entrance animations. The header wordmark reads `anthony.id` and the nav links are lowercase. Resume and ATS pages keep their own light print styles.

## /

`src/pages/index.astro` — homepage, redesigned 2026-11-28 with Hallmark (Terminal theme). Positioning (2026-11-28, from market research): owner language first, the title as credential.

Terminal theme: dark green-cast ground, Martian Mono, one phosphor-green accent.

The page does not use `BaseHead` or `global.css`: it uses `HeadMeta` (same meta tags, no site stylesheet) plus `src/styles/home.css`, which imports the Hallmark `tokens.css` and `base.css`. It uses the shared `Header` and `Footer` like every other page; see [[pages#Shared header and footer]].

Sections (Agentic BPM version, 2026-12-15):
1. **Hero** — "Sales jalan tanpa semua harus kamu kejar." Beside it a typed shell session, labelled "angka contoh", that reads the lead follow-up process from lost leads to the fix.
2. **Chat masuk setiap hari. Closing masih menunggu kamu.** — credits Gerber's *The E-Myth Revisited*; a unified diff from owner-dependent to process-run sales.
3. **Rapikan prosesnya dulu. Agent paling akhir.** — three steps (cari yang bocor, rapikan prosesnya, pasang agent) as a six-step sample run (see [[pages#/#Homepage motion]]), then chatagent.so as the disclosed example.
4. **Berapa yang bisa kembali dari lead yang sudah ada?** — the lift calculator, see [[pages#/#Lift calculator]].
5. **Cara kita bekerja sama** — training, konsultasi, open framework.
6. **Statement** — "Agent mengerjakan yang berulang. Tim kamu yang closing."
7. **Untuk siapa ini** — a `--cocok` / `--belum-cocok` table.
8. **Tulisan** — latest 5 Indonesian posts.
9. **Closing** — "Sebelum menambah lead, cari dulu di mana yang lama hilang."

No prices. Person JSON-LD jobTitle is "Trainer & Konsultan Agentic BPM". Hallmark rules: every colour and font via tokens, no tracked-caps labels.

### Lift calculator

Before/after conversion optimization: same leads, a higher chat→meeting rate and/or order value (AOV), and the revenue that follows. Added 2026-11-28 so the page shows that lifting the middle of the funnel moves revenue directly.

Math in [[src/lib/lift.js#compute]]: leads × meeting rate × close rate × order value, before and after the lifts; shared by the server render ([[src/components/LiftCalculator.astro]]) and the browser script ([[src/scripts/lift.js#init]]), so no-JS visitors see the same numbers. Defaults (300 leads, 10% meeting, 25% close, IDR 15M, +5 pts, +20%) give +50% (meeting only), +20% (AOV only) and +80% (both): the lifts multiply. Scenario tabs `--meeting-rate`, `--order-value`, `--both` replay the lift from "before"; sliders let visitors enter their own funnel. The numbers are labelled as examples, not a promise.

### Homepage motion

Motion borrowed from the pSEO.bot website (Flow, reveal, how-it-works patterns), all in `src/scripts/`, loaded by [[src/scripts/home.js]].

- **Typed session** ([[src/scripts/session.js#init]]): the hero commands type character by character, outputs print after. Characters only change visibility, so no layout shift. An inline head script adds `.js-motion` and a 9 s `.motion-done` failsafe; click skips.
- **Reveal**: `[data-reveal]` blocks fade up once; `[data-stagger]` children (diff lines, build rows) follow one by one, and removed diff lines get struck through.
- **Funnel run** ([[src/scripts/flow.js#init]]): GSAP 3.13 (same version as pSEO.bot), imported only when the funnel nears the viewport. One sample lead walks the six steps with an `ad_id → invoice` progress line and a log line from each step's `data-log`; steps are clickable, replay restarts, off-screen pauses.

Rule: reduced motion or no JS shows the finished state of every section.

## Shared header and footer

One `Header.astro` and one `Footer.astro` serve every page, homepage included, styled with Terminal tokens only so they work under `global.css` and `home.css`.

Header keeps only the most important destinations: `anthony.id`, karya (`/stack`), layanan (`/what-we-do`), ai & tim, and a green "Jadwalkan obrolan" button (`BOOK_URL` in `src/consts.ts`, cal.com/christmantoro/30-min). The current page is marked with `aria-current`. Under 60rem the links fold behind a "menu" button.

Footer holds everything else: writing, about, learn, newsletter, youtube, contact, then LinkedIn, GitHub, the YouTube channel and email, and the copyright line. Rule: when a link does not earn a place in the header, it goes to the footer.

## /blog

Renamed from `/writing` on 2026-11-29; `/writing` and every `/writing/<slug>` redirect to `/blog` via `redirects` in `astro.config.mjs`. The footer link reads "blog".

`src/pages/blog/index.astro` — all non-draft posts, sorted newest first. Shows title, description, date, tags. Page description: Meta ads, lead generation, tracking ad spend to revenue — systems mentioned second, per revenue-first language rule.

`src/pages/blog/[...slug].astro` — post detail via `getStaticPaths` over `posts` collection. Renders `BlogPost` layout with post data + `<Content />`.

### Revenue-first pillar posts

Pillar content that explains Meta advertising as a revenue discipline rather than a traffic game. Each article targets business owners and decision-makers who pay for ads but need clearer ties to actual sales.

- `/blog/stop-optimizing-meta-ads-for-cheap-leads` — Business-owner guide to redesigning Meta campaigns around cost per qualified lead, cost per sale, and revenue per ad dollar instead of vanity lead volume.
- `/blog/real-reason-meta-ads-roas-looks-wrong` — Why platform ROAS diverges from bank-account ROAS, and how to build source tracking that survives every handoff.
- `/blog/five-questions-meta-ads-agency-monthly` — Five monthly questions that move agency reviews from CTR and reach to revenue per campaign and lead-to-sale conversion.
- `/blog/how-we-track-every-ad-dollar-to-closed-sale` — Practical four-checkpoint attribution system from first ad click to confirmed payment.

### Python-as-mechanism posts

Python positioned as the delivery layer for Meta ads and WhatsApp commerce outcomes — never as the headline promise. All three were rewritten 2026-07-18 to align with [[positioning#Site Positioning]] (revenue-first, business-owner language).

- `/blog/automating-marketing-reports-with-python` — How lean teams get weekly spend-to-revenue in 5 minutes instead of a stale Friday PDF. Python connects Meta Ads Manager, CRM, and invoice data.
- `/blog/why-learning-python-for-marketing` — How Python drives WhatsApp repeat orders: identifies customers due for re-engagement, triggers follow-up, tracks re-purchase rate. Meta spend goes further when repeat revenue compounds.
- `/blog/python-data-ai-sales-background` — Applying sales pipeline thinking (stages, win rates, click-to-won rate) to Meta ads data via Python and AI. Surfaces where campaigns lose leads — not at the click, but at qualification or follow-up.

## /open-source

`src/pages/open-source/index.astro` — all projects as cards. Shows title, status badge, description, stack tags, GitHub/demo/details links.

## /projects/\[slug]

`src/pages/projects/[slug].astro` — project detail via `getStaticPaths` over `projects` collection. Shows full metadata + rendered markdown body.

## /about

`src/pages/about.astro` — Anthony's story in his own words, built only from publishable entries in the knowledge bank and the private knowledge bank.

Sections: intro → maths kid who studied design → Pipeline and the deal he lost ("We failed too late response") → chatagent.so and running companies with agents (the $3,000 / 135 hours / burnout / 25-hour week numbers) → why he teaches it now (Gerber, the open framework) → "Yang saya lihat berbeda" table → experience (no client names) → fun fact → links.

## /products

Merged into [[pages#/stack]] on 2026-11-28: the old product grid (ChatAgent, Meta Advertising Analysis Copilot, WhyRank) was outdated. `/products` redirects to `/stack` via `redirects` in `astro.config.mjs`, and the `products` content collection was removed.

## /what-we-do

`src/pages/what-we-do.astro` (was `/consulting`, which now redirects here) — the offer page: training and consulting in Agentic BPM.

Sections: why AI projects disappoint → the two offers → the method (`#measure`: three layers, 12 stages, link to the public framework) → Gerber as reference → fit / not a fit → FAQ (what Agentic BPM is, software, who builds it, jobs, cost) → close. No prices.

## /contact

`src/pages/contact.astro` — three ways in: book a 30-minute call (bring one process that depends on the owner), email (business, team size, process or number of trainees), LinkedIn.

## /ai-agents-with-your-team

`src/pages/ai-agents-with-your-team.astro` — value page, not a sales page. No prices, no hire language.

Teaches how an AI agent is adopted inside an existing team instead of replacing people. Core claim: the unit of AI adoption is the workflow, not the person.

Sections: the adoption mistake, what an agent is good at vs what stays with the team, four handoff rules (agent remembers / human decides; hand off with context not notification; one owner per task; the human must see what the agent did), three adoption gaps (tool / memory / proof) with fixes, a worked example from a B2B freight sales team, a 30-day start sequence, and two Indonesia-specific failure modes (hire-first instinct, team fears surveillance).

CTA is a conversation, not a purchase. Closes with a disclosure that the advice is not tied to Anthony's tools. Links from the main nav as "AI & Team".

## /ats

`/ats` redirects to `/resume/ats`, the canonical role-first resume hub.

## /resume/ats

`/resume/ats` lists all resume variants with links to both the visual resume and the ATS-optimized plain-text version. The hub is generated from `atsVariants` in `src/data/resumeAts.ts` so it stays in sync when new variants are added.

Entities listed:
- Flow Office Space
- Midplaza Group
- Coworking Space
- Tentram (Cleaning Services)
- Globa Virtuoso (Accounting Outsourcing)

Data lives inline in `src/pages/ats.astro`.

## /learn

`src/pages/learn/index.astro` — learning center hub for T-shaped Meta/CTWA marketers. Parked since 2026-11-29; it belongs to the older positioning.

Sections:
1. **Hero** — "Become a T-Shaped Meta Marketer" headline, tagline about going deep on CTWA.
2. **T-shape visual** — CSS bar diagram showing horizontal (broad digital marketing) vs vertical (Meta Ecosystem → CTWA depth).
3. **Learning paths** — four cards: Meta Ads Foundations (Foundation), CTWA Specialist (Specialist), Reporting & Attribution (Specialist), Strategy & Planning (Advanced). All marked coming-soon with newsletter subscribe CTA.
4. **Who this is for** — intermediate digital marketers who want CTWA as their edge. Not beginners, not business owners outsourcing.
5. **Newsletter CTA** — links to `/newsletter` (primary) and `/writing` (secondary).

## /newsletter

`src/pages/newsletter.astro` — newsletter signup for "The T-Shaped Meta Marketer" weekly email.

Sections:
1. **Hero** — title and tagline: real campaigns, not theory.
2. **What arrives each week** — three bullets: one CTWA tactic, one reporting framework, one case insight.
3. **Form box** — Substack embed iframe (`https://christmantoro.substack.com/embed`, 480×320). Wrapped in `.substack-wrap` for mobile overflow scroll.
4. **Sample issue** — example issue teaser to set expectations.
5. **Bottom links** — /learn, /writing, /contact.

## /case-studies

`src/pages/case-studies/index.astro` — placeholder. Format promise: starting point, approach, revenue outcome ("ad spend in, sales out"). Points to products and writing. Phase 2 work.

## /resume

Single-page CV plus role-specific and ATS-optimized variants. Data in `src/data/resume.ts` and `src/data/resumeAts.ts`. Print-friendly.

### Visual resumes

Human-facing resume pages with clean layout and a Download PDF button.

- `/resume` — Technical Marketing Lead
- `/resume/marketing-manager` — execution-focused
- `/resume/head-of-marketing` — leadership-focused
- `/resume/product-marketing-manager` — positioning and launch
- `/resume/growth-manager` — experiments and retention
- `/resume/digital-marketing-manager` — full-funnel digital execution
- `/resume/technical-sales-specialist` — demos, POCs, solution scoping
- `/resume/enterprise-client-partner` — enterprise AI account growth and strategic partnerships
- `/resume/enterprise-technical-sales-specialist` — Meta Business Messaging / APAC enterprise technical sales
- `/resume/ai-solution-architect` — LLM-centric AI solution design, multi-agent workflows, rapid prototyping, and pre-sales delivery

### ATS-friendly resumes

- `/resume/ats` — hub listing all variants
- `/resume/ats/ai-solution-architect`
- `/resume/ats/enterprise-technical-sales-specialist`
- `/resume/ats/enterprise-client-partner` — plain-text Enterprise Client Partner CV
- `/resume/ats/technical-marketing-lead`
- `/resume/ats/marketing-manager`
- `/resume/ats/head-of-marketing`
- `/resume/ats/product-marketing-manager`
- `/resume/ats/growth-manager`
- `/resume/ats/digital-marketing-manager`
- `/resume/ats/technical-sales-specialist`
- `/resume/ats/growth-marketing-manager`
- `/resume/ats/marketing-operations-manager`
- `/resume/ats/strategic-account-manager`

ATS pages are plain HTML, standard sections, no tables/images/icons. Each includes a Download PDF button.

## /rss.xml

`src/pages/rss.xml.js` — RSS feed of the Indonesian non-draft posts. Uses `@astrojs/rss`. Items link to `/id/blog/[slug]/`.

## /stack

`src/pages/stack.astro` — Indonesian portfolio ("Karya") of everything Anthony built and explored, as proof that he works the way he teaches.

Starts from the personal brand bank (Anthony's private brand bank): the problem is the forgotten follow-up and not knowing which ad brought the paying customer. Data is inline in the page (no collection).

Sections: **Built** (products with honest status Live / Internal / Experiment / Retired, one-line what + stack tags; Read.ad notes it began as the Meta Advertising Analysis Copilot, pSEO.bot that it was WhyRank), **Open source** (the `projects` collection, linking to `/projects/[slug]`, whose back link now points to `/stack`), **Integrations and tools I have run** (grouped by job, not vendor), **Tried and shut down** (what was retired and why), close with email/LinkedIn/GitHub. Linked from the main nav as "Stack".

Rules: tool names and what was built only. Research, enrichment, outbound and agent-ops vendors are never named (Anthony's secret recipe, 2026-11-29); those groups describe the capability instead. No client names, no cost numbers, no internal URLs or subdomains, no competitors, no secret tool recipes, never the AI-training partner. Person JSON-LD here uses `knowsAbout` for the specialist topics.
