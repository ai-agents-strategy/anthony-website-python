# Content Style Guide

Writing rules for all content on anthony.id, especially blog posts and long-form articles.

## Primary reader

Non-technical founders and lean marketing teams. They care about outcomes, decisions, and speed — not implementation details.

## Language

Every page and new post is written in Indonesian since 2026-12-15, natively and not as a translation. English posts under /blog/ stay as they are.

The voice follows the Indonesian pages of chatagent.so (Anthony, 2026-12-15):

- "kamu", never "Anda". Semi-formal standard Indonesian, no slang. Anthony speaks as "saya".
- One idea per sentence, 8 to 15 words. Short paragraphs.
- Problem first, then what it costs, then the fix. Start from money or lost leads, not from the method.
- The reader's own words: chat masuk, lead hilang, follow-up, penawaran didiamkan, closing, bocor, deal macet.
- AI prepares, the sales team decides and closes.
- Test: would a sales manager say it like this to a colleague on WhatsApp?

See [[positioning#Site Positioning#Public identity]].

## Tone

Set the right voice for the site.

- Direct and practical
- Confident but not arrogant
- Like a founder explaining something useful to another founder
- Calm, not hyped

## Plain English rules

Make every article readable for a busy founder with no technical background.

1. **Avoid unexplained jargon.** If a technical term is necessary, give a one-line business translation on first use.
2. **Short sentences win.** Aim for one idea per sentence. One action per paragraph.
3. **Use business analogies.** Compare technical concepts to operations founders already know: spreadsheets, hiring, cash flow, inventory, vehicles, buildings, or everyday tools.
4. **Use simple analogies as structural devices.** Vehicle comparisons work especially well for technology choices: truck vs bicycle, delivery truck vs bicycle, or rented vs owned infrastructure.
5. **Lead with the outcome.** Before explaining how something works, explain what decision it improves.
5. **Name tools sparingly.** Only mention a tool or library when it matters to the reader's choice. Do not list stack for its own sake.
6. **Prefer active voice.** "The system flags underperforming campaigns" not "Underperforming campaigns are flagged by the system."
7. **Use concrete numbers and examples.** "90 seconds" is better than "fast." "$3,900 per year" is better than "saves money."
8. **Avoid hype words.** No "revolutionary," "game-changing," "leverage," "synergy," "unlock," or "unleash."
9. **Write paragraphs under 5 lines on mobile.** Visual density matters.
10. **Interlink every article.** Each post should link to at least one related article, product, or case study. Use natural in-text links, not a forced "related posts" list. The five Meta Ads posts (stop-optimizing, real-reason-roas, how-we-track, ctr-cpl, five-questions) form the core cluster and should interlink tightly. Founder and Python posts feed into this cluster. SEO posts form their own cluster (whyrank, seo-automation, mapping, astro).

## Technical terms — how to translate

Use this table as a reference when introducing technical concepts.

| Instead of this | Say this |
|-----------------|----------|
| Attribution pipeline | The system that shows which channel actually drove revenue |
| Conversion API / CAPI | A direct connection that sends purchase data back to Meta without relying on the browser |
| Knowledge graph | A connected map showing how parts of an industry relate to each other |
| Marketing automation | Software that handles repetitive marketing tasks so people can focus on decisions |
| API integration | A direct data connection between two platforms |
| Data warehouse | A central place where all your marketing data lives |
| ETL / data pipeline | The process that pulls, cleans, and combines data from different sources |
| Embeddings | A way to find similar deals, messages, or content automatically |

## Article structure

Follow this flow for long-form posts.

1. **Hook** — a specific pain point the reader recognizes
2. **The trap** — why common approaches fail
3. **The shift** — the simpler mental model or system
4. **Examples** — concrete cases from real industries or products
5. **How it changes decisions** — the business payoff
6. **What to do next** — one clear action
7. **CTA** — soft link to `/contact` or `/stack`

## Formatting

Keep pages scannable.

- Use headings as signposts, not decoration.
- Bullet lists for options, steps, or principles.
- Code blocks only when the code itself teaches something.
- Bold for the one sentence you want skimmers to remember.

## What not to write

Avoid these content types on the site.

- Tutorial-style posts that start with installing Python
- Generic listicles with no personal angle
- Posts that sound like they were written for engineers
- Content that does not connect back to revenue, speed, or lean-team scale

## Knowledge bank first

Since 2026-11-28 every post draws 2 to 3 numbered entries from Anthony's private knowledge bank. Each entry becomes a 200–400 word section in his own words.

A topic with fewer than 2 fitting entries is dropped until Anthony adds one. The doc also lists his real voice (taken from his LinkedIn drafts) and the robot tells the older posts show: generic openers, "not X but Y", em dashes, five-tip lists, untraceable numbers and a fake "we". Private context stays in the private knowledge bank.

**Draft when unsure (2026-11-28).** A post whose facts are unverified or that reads generic gets `draft: true` instead of being deleted. Drafts still build at their URL with `noindex` (so old links keep working), but they are left out of `/writing`, the homepage list, RSS and the sitemap (`buildDraftPostSlugs` in `astro.config.mjs`). After the audit, 17 of the 19 posts are drafts. Two are rewritten from bank entries and wait for Anthony's review: `saas-growth-framework-chatagent` (the pivot story) and `how-we-track-every-ad-dollar-to-closed-sale`.
