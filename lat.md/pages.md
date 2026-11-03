# Pages

All pages live in `src/pages/`. Static output — no SSR.

## /

`src/pages/index.astro` — single-file homepage, plain typographic layout (no component sections, no cards, no gradients). Narrow 34em measure, white background, hairline rules between blocks.

Built on a StoryBrand brandscript: the visitor is the hero, Anthony is the guide.

Sections:
1. **Headline** — "Anyone can write a strategy. Almost nobody will watch your numbers every week." States the shift: advice is now cheap, weekly attention is scarce.
2. **Lead + actions** — one line of who Anthony is, then two text links: book a call (primary) and `/ai-agents-with-your-team` (transitional).
3. **The problem** — budget spread across Meta Ads, an agency, a freelancer and WhatsApp; three sets of reports; nobody owns the whole picture.
4. **What I do** — marketing operations, then the three-step offer: Map (2 weeks), Set up, Run it (weekly Monday review). Step three is named as the differentiator because it is what most people skip.
5. **Proof** — 4,367 leads, IDR 5,621 best CPL, 2.85% CTR, Meta technology partner, plus Pipeline agency background.
6. **Who this is for** — four qualifiers, including the honest disqualifier "if someone buys in five minutes, you do not need me."
7. **What I will not do** — four refusals that set scope.
8. **Writing** — latest 5 non-draft posts, links use `post.id` (Astro 6: `slug` is undefined).
9. **Close** — book a call, bring the ad account and the WhatsApp inbox.

No prices anywhere. Person JSON-LD jobTitle is "Marketing and Sales Operations".

## /writing

`src/pages/writing/index.astro` — all non-draft posts, sorted newest first. Shows title, description, date, tags. Page description: Meta ads, lead generation, tracking ad spend to revenue — systems mentioned second, per revenue-first language rule.

`src/pages/writing/[...slug].astro` — post detail via `getStaticPaths` over `posts` collection. Renders `BlogPost` layout with post data + `<Content />`.

### Revenue-first pillar posts

Pillar content that explains Meta advertising as a revenue discipline rather than a traffic game. Each article targets business owners and decision-makers who pay for ads but need clearer ties to actual sales.

- `/writing/stop-optimizing-meta-ads-for-cheap-leads` — Business-owner guide to redesigning Meta campaigns around cost per qualified lead, cost per sale, and revenue per ad dollar instead of vanity lead volume.
- `/writing/real-reason-meta-ads-roas-looks-wrong` — Why platform ROAS diverges from bank-account ROAS, and how to build source tracking that survives every handoff.
- `/writing/five-questions-meta-ads-agency-monthly` — Five monthly questions that move agency reviews from CTR and reach to revenue per campaign and lead-to-sale conversion.
- `/writing/how-we-track-every-ad-dollar-to-closed-sale` — Practical four-checkpoint attribution system from first ad click to confirmed payment.

### Python-as-mechanism posts

Python positioned as the delivery layer for Meta ads and WhatsApp commerce outcomes — never as the headline promise. All three were rewritten 2026-07-18 to align with [[positioning#Site Positioning]] (revenue-first, business-owner language).

- `/writing/automating-marketing-reports-with-python` — How lean teams get weekly spend-to-revenue in 5 minutes instead of a stale Friday PDF. Python connects Meta Ads Manager, CRM, and invoice data.
- `/writing/why-learning-python-for-marketing` — How Python drives WhatsApp repeat orders: identifies customers due for re-engagement, triggers follow-up, tracks re-purchase rate. Meta spend goes further when repeat revenue compounds.
- `/writing/python-data-ai-sales-background` — Applying sales pipeline thinking (stages, win rates, click-to-won rate) to Meta ads data via Python and AI. Surfaces where campaigns lose leads — not at the click, but at qualification or follow-up.

## /open-source

`src/pages/open-source/index.astro` — all projects as cards. Shows title, status badge, description, stack tags, GitHub/demo/details links.

## /projects/[slug]

`src/pages/projects/[slug].astro` — project detail via `getStaticPaths` over `projects` collection. Shows full metadata + rendered markdown body.

## /about

`src/pages/about.astro` — inline page (no layout wrapper). Revenue-first story per [[positioning#Site Positioning]]: owners fly blind past the lead form → I track every lead to the closed sale.

Tagline "I run Meta ads that answer one question: what did they earn?". Products list with revenue outcomes, "why this combination works" (runs ads + builds tracking, ROAS from closed sales not platform estimates), CTA box, links to GitHub, LinkedIn, email, writing.

## /products

`src/pages/products.astro` — product grid from `products` collection, grouped by category. Hero "Tools that connect ad spend to revenue" with Meta Technology Partner badge.

Tech-note box keeps the stack (technical layer sits below the revenue promise). ROAS-framed contact box.

## /contact

`src/pages/contact.astro` — three contact cards: email, GitHub, LinkedIn. No form — direct links for v1. Copy frames the ask as "reports stop at leads and clicks → track to revenue".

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

`src/pages/rss.xml.js` — RSS feed of all non-draft posts. Uses `@astrojs/rss`. Items link to `/writing/[slug]/`.
