// The editable copy of the commercial pages: meta title and description (EmDash SEO panel),
// the H1, the intro under it and the primary call to action. EmDash's `pages` collection
// holds the live values; these are the values the pages had when the collection was made.
// They are the seed (scripts/emdash-import/build-seed.mjs) and the fallback when an entry or
// a field is empty, so a page never renders blank. Design, sections and scripts stay in code.
import { BOOK_URL, YOUTUBE_URL } from '../consts.ts';

export interface PageCopy {
	/** Meta title (<title>). */
	title: string;
	/** Meta description. */
	description: string;
	heading: string;
	intro: string;
	/** Primary call to action; pages without one leave these empty. */
	ctaLabel?: string;
	ctaUrl?: string;
}

/** Keyed by EmDash slug; `home` is `/`, every other slug is `/<slug>`. */
export const PAGE_DEFAULTS: Record<string, PageCopy & { name: string }> = {
	home: {
		name: 'Home',
		title: 'Anthony Christmantoro, Fractional Head of Growth for WhatsApp sales teams',
		description:
			'Growth you can see in the bank. Growth marketing for owners, measured in incremental revenue, not reach: I find where leads leak between the ad and the paid invoice, fix it, and review one number with you every week.',
		heading: 'Growth you can see in the bank.',
		intro: 'Growth marketing for owners, measured in incremental revenue, not reach.',
		ctaLabel: 'Book a 30 minute call',
		ctaUrl: BOOK_URL,
	},
	'what-we-do': {
		name: 'What we do',
		title: 'Fractional Head of Growth for WhatsApp sales teams, Anthony Christmantoro',
		description:
			'Growth marketing measured in incremental revenue. A Lead Leak Audit, the setup, then a weekly review as your fractional Head of Growth, for companies whose sales happen on WhatsApp.',
		heading: 'Fractional Head of Growth for teams that sell on WhatsApp.',
		intro: 'Growth marketing measured in incremental revenue: the revenue that would not exist without the work.',
		ctaLabel: 'Book a 30 minute call',
		ctaUrl: BOOK_URL,
	},
	'ai-agents-with-your-team': {
		name: 'AI agents with your team',
		title: 'How to Put AI Agents to Work With Your Existing Team — Anthony Christmantoro',
		description:
			'Most AI adoption fails because companies try to replace people instead of giving them a teammate. A practical model for handing work between your team and an AI agent.',
		heading: 'Put AI agents to work with the team you already have',
		intro:
			'Most AI projects fail for a boring reason. Companies treat the agent as a replacement, so the team quietly refuses to use it. The ones that work treat the agent as a new colleague with a narrow job and a clear handoff.',
	},
	about: {
		name: 'About',
		title: 'About Anthony Christmantoro, Fractional Head of Growth',
		description:
			'A maths kid who studied design, co-founded a lead generation agency, built chatagent.so, and now works as a fractional Head of Growth measured in incremental revenue.',
		heading: 'About',
		intro:
			'I’m Anthony. I work as a fractional Head of Growth for companies whose sales happen on WhatsApp, and I measure the work in incremental revenue.',
	},
	contact: {
		name: 'Contact',
		title: 'Contact Anthony Christmantoro, Fractional Head of Growth',
		description:
			'Book a call about the leads leaking between your ads and your paid invoices. Growth marketing measured in incremental revenue, for teams that sell on WhatsApp.',
		heading: 'Contact',
		intro:
			'Most conversations start with one question: where do your leads leak between the ad and the paid invoice? Book a call, or email me, and bring three things.',
	},
	stack: {
		name: 'Stack',
		title: 'Stack: the tools behind Anthony Christmantoro’s growth work',
		description:
			'Products, integrations and AI agent infrastructure I have built and run: WhatsApp sales CRM, ads-to-revenue attribution, agentic SEO, MCP servers and the agents that operate them.',
		heading: 'I build the systems behind sales teams that sell on WhatsApp.',
		intro:
			'One narrow problem: deals die on day three because nobody remembers the follow-up, and nobody can tell which ad brought the customer who paid. I work on that problem only, from the WhatsApp conversation to the CRM, back to the ad that started it, with AI agents doing the work behind the scenes and people keeping the relationship.',
	},
	youtube: {
		name: 'YouTube',
		title: 'YouTube: growth marketing measured in incremental revenue',
		description:
			"I share practical insights on how to grow a business that's profitable, scalable, and built for the long term. Topics include CAC, LTV, ROAS, cash flow, AI systems, and WhatsApp commerce.",
		heading: 'Growth marketing, measured in incremental revenue',
		intro:
			"I share practical insights on how to grow a business that's profitable, scalable, and built for the long term—not just one that gets more traffic.",
		ctaLabel: 'Subscribe on YouTube',
		ctaUrl: YOUTUBE_URL,
	},
};
