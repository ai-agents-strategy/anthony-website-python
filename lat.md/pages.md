# Pages

All pages live in `src/pages/`. Static output — no SSR.

**One message, one mission (2026-11-29).** Every page says the same thing: growth marketing measured in incremental revenue, for teams that sell on WhatsApp, delivered as a fractional Head of Growth (Lead Leak Audit → set up → weekly review). Decided in EXP Doc 278. `/learn` and `/newsletter` (aimed at marketers, not owners) are parked: noindex, out of the footer and the sitemap.

Since 2026-11-28 every page except the resumes uses the Hallmark Terminal theme. `src/styles/global.css` imports `tokens.css` and maps the legacy `--black`, `--gray*` and `--accent` variables to the Terminal palette as RGB triples. Pages use token colours only: no literal hex, no shadows, square corners, no tracked-caps labels, no opacity-0 entrance animations. The header wordmark reads `anthony.id` and the nav links are lowercase. Resume and ATS pages keep their own light print styles.

## /

`src/pages/index.astro` — homepage, redesigned 2026-11-28 with Hallmark (Terminal theme). Positioning (2026-11-28, from market research): owner language first, the title as credential.

Terminal theme: dark green-cast ground, Martian Mono, one phosphor-green accent.

The page does not use `BaseHead` or `global.css`: it uses `HeadMeta` (same meta tags, no site stylesheet) plus `src/styles/home.css`, which imports the Hallmark `tokens.css` and `base.css`. It uses the shared `Header` and `Footer` like every other page; see [[pages#Shared header and footer]].

Sections:
1. **Hero (Stage)** — "Growth you can see in the bank." plus "Growth marketing for owners, measured in incremental revenue, not reach." (owner and family-business language, chosen 2026-11-29 so it does not read as brand awareness), book a call and How it works (`/what-we-do`). Beside it the signature: a typed shell session, labelled "example numbers", that reads like an owner's monthly growth report: paid invoices last month vs this month, the baseline, incremental revenue, what produced it (deals from chats nobody answered, faster first reply, ad spend unchanged) and next week's fix with the owner review (changed 2026-11-29 from a WhatsApp-tooling session).
2. **Your leads aren’t the problem.** — the former hero line, now the problem opener ("What happens after they message you is."); a unified diff: removed lines (follow-up in people's heads, reports stop at clicks, nobody owns the number), added lines (one CRM, deal traced to the ad, agents do the busywork).
3. **From the first ad to the paid invoice** — plays as a sample lead run (see [[pages#/#Homepage motion]]); credential line "Marketing engineer and Meta technology partner", then a three-column funnel (upper: impression, click; middle: chat, qualified; bottom: deal, paid) with an `ad_id … invoice` trace line, plus the Pipeline / fintech / Afterpay background. The old figures (4,367 leads, IDR 5,621 CPL, 2.85% CTR) were removed on 2026-11-28 because they read as dummy numbers; `/consulting` got the same funnel instead of its stat cards.
4. **Same leads. More revenue.** — the before/after lift calculator, see [[pages#/#Lift calculator]].
5. **How it works** — command rows for the three steps (audit, setup, run --weekly) linking to [[pages#/what-we-do]]; the product list moved to [[pages#/stack]]. The lift calculator labels its delta as incremental revenue.
6. **Statement** — "AI works behind the scenes. People keep the relationship."
7. **Who this is for** — a `--fit` / `--not-a-fit` flag table.
8. **Writing** — latest 5 non-draft posts, links use `post.id`.
9. **Closing (statement)** — "Bring your ad account and your WhatsApp inbox", book a call, email, a `cat fun-fact.txt` well (a marketer who runs Ubuntu and works in the terminal every day; the hero session header also reads `anthony@ubuntu`), then the shared footer.

No prices. Person JSON-LD jobTitle is "Marketing Engineer". Why owner language: titles like GTM engineer, RevOps or marketing engineer are recruiter words owners do not search; owners describe the problem as not keeping up with the leads they already have. Hallmark rules: every colour and font via tokens, no tracked-caps labels, stamp on line 1 of `home.css` (the build minifier strips it from `dist`, so lint the source CSS). The Map / Set up / Run steps and "What I will not do" list were dropped in the rewrite.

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

Header keeps only the most important destinations: `anthony.id`, stack, what we do (`/what-we-do`, the fractional offer, named so other fractional Heads of Growth can join later), ai & team, and a green "Book a call" button (`BOOK_URL` in `src/consts.ts`, cal.com/christmantoro/30-min). The current page is marked with `aria-current`. Under 60rem the links fold behind a "menu" button.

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

`src/pages/about.astro` — Anthony's story in his own words, built only from publishable entries in the knowledge bank (EXP Doc 274) and EXP Doc 217.

Sections: intro (fractional Head of Growth, incremental revenue) → maths kid who studied design → Pipeline and the deal he lost ("We failed too late response") → chatagent.so pivot and running companies with agents (the $3,000 / 135 hours / burnout / 25-hour week numbers) → "What I see differently" table → credentials (Article36 not named) → Ubuntu fun fact → links.

## /products

Merged into [[pages#/stack]] on 2026-11-28: the old product grid (ChatAgent, Meta Advertising Analysis Copilot, WhyRank) was outdated. `/products` redirects to `/stack` via `redirects` in `astro.config.mjs`, and the `products` content collection was removed.

## /what-we-do

`src/pages/what-we-do.astro` (was `/consulting`, which now redirects here) — the offer page: Fractional Head of Growth for teams that sell on WhatsApp, growth marketing measured in incremental revenue.

Sections: the three leaks (late first reply, follow-up in memory, no ad-to-paid link) → How it works (Lead Leak Audit about two weeks → Set up → Run it with you, three months minimum) → How I measure incremental revenue (`#measure`: baseline 4–8 weeks, recovered deals, holdout when volume allows, paid invoices only, estimates labelled) → fit / not a fit → FAQ (vs agency, vs consultant, price on request with audit credited, chatagent.so optional, AI behind the scenes) → close. No prices.

## /contact

`src/pages/contact.astro` — three ways in: book a 30-minute call (bring the ad account, the WhatsApp inbox and two months of closed deals), email (sales team size, lead channels, what cannot be measured), LinkedIn.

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

`src/pages/learn/index.astro` — learning center hub for T-shaped Meta/CTWA marketers. Per [[positioning#Site Positioning#Teach-to-attract model]].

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

`src/pages/rss.xml.js` — RSS feed of all non-draft posts. Uses `@astrojs/rss`. Items link to `/blog/[slug]/`.

## /stack

`src/pages/stack.astro` — English portfolio of everything Anthony built and explored, framed hyperniche: systems behind sales teams that sell on WhatsApp.

Starts from the personal brand bank (It's a Plan EXP Doc 217, section 4): the problem is the forgotten follow-up and not knowing which ad brought the paying customer. Data is inline in the page (no collection).

Sections: **Built** (products with honest status Live / Internal / Experiment / Retired, one-line what + stack tags; Read.ad notes it began as the Meta Advertising Analysis Copilot, pSEO.bot that it was WhyRank), **Open source** (the `projects` collection, linking to `/projects/[slug]`, whose back link now points to `/stack`), **Integrations and tools I have run** (grouped by job, not vendor), **Tried and shut down** (what was retired and why), close with email/LinkedIn/GitHub. Linked from the main nav as "Stack".

Rules: tool names and what was built only. Research, enrichment, outbound and agent-ops vendors are never named (Anthony's secret recipe, 2026-11-29); those groups describe the capability instead. No client names, no cost numbers, no internal URLs or subdomains, no competitors, no secret tool recipes, never the AI-training partner. Person JSON-LD here uses `knowsAbout` for the specialist topics.
