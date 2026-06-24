export interface AtsResume {
	targetTitle: string;
	name: string;
	location: string;
	email: string;
	linkedin: string;
	phone?: string;
	address?: string;
	summary: string;
	coreCompetencies: string[];
	experience: Array<{
		company: string;
		title: string;
		location?: string;
		start: string;
		end: string;
		bullets: string[];
	}>;
	education: Array<{
		school: string;
		degree: string;
		location?: string;
		start: string;
		end: string;
	}>;
	certifications: string[];
	languages: string[];
}

const baseContact = {
	name: 'Anthony Christmantoro',
	location: 'Jakarta, Indonesia (Open to remote work and relocation)',
	email: 'christmantoro@gmail.com',
	linkedin: 'https://linkedin.com/in/anthony-christmantoro',
};

const baseExperience = [
	{
		company: 'ChatAgent',
		title: 'Founder & Client Partner',
		location: 'Jakarta, Indonesia',
		start: 'June 2025',
		end: 'Present',
		bullets: [
			'Bootstrapping www.chatagent.so, a WhatsApp commerce platform and Meta Technology Partner; own partnerships, sales demos, onboarding, and customer success.',
			'Run the full customer lifecycle: prospecting, offline meetings, product demos, proposals, onboarding, and ongoing success for D2C brands and B2B sales teams.',
			'Translate customer conversations into product specs and coordinate delivery with two freelance frontend and backend engineers.',
			'Operate as a solopreneur-founder across sales, partnerships, product decisions, and customer support end-to-end.',
		],
	},
	{
		company: 'Pipeline',
		title: 'Director of Marketing',
		location: 'Jakarta, Indonesia',
		start: 'September 2021',
		end: 'May 2025',
		bullets: [
			'Ran full business operations, P&L, and client delivery for a marketing and technology agency serving early-seed to Series B startups.',
			'Developed proprietary CRM and marketing automation systems for B2B clients.',
			'Served clients across property, coworking, hospitality, fintech, SaaS, telecommunications, cleaning services, and accounting outsourcing — including Griya Bukit Intan, COHIVE, Flow Office Space, OFON, Kota-Kota, Peakflo, Tentram, Globa Virtuoso, and Lion Logistik.',
			'Led integrated campaigns, client retention, hiring, and team training end-to-end.',
		],
	},
	{
		company: 'Solopreneurs AI',
		title: 'Product Lead',
		location: 'Jakarta, Indonesia',
		start: 'November 2022',
		end: 'February 2024',
		bullets: [
			'Side venture: co-founded and built an AI copywriting platform similar to Copy.ai while running Pipeline.',
			'Won startup competition to co-found the venture; led platform development and UX architecture.',
			'Built an early community of solopreneurs and established feedback loops for product iteration.',
		],
	},
	{
		company: 'EmpatKali / Nantiaja / Xendit',
		title: 'Head of Marketing / Marketing Outsourcing Lead',
		location: 'Jakarta, Indonesia',
		start: 'March 2021',
		end: 'February 2023',
		bullets: [
			'Led marketing for EmpatKali, an Indonesian BNPL platform under Afterpay Group, using AAARRR Pirate Metrics framework.',
			'Navigated OJK BNPL regulatory changes and joined the pivot to Nantiaja, funded by Xendit.',
			'Continued as outsourced marketing team lead for Xendit for ~1.5 years while building my own company.',
			'Implemented App Store Optimization and merchant co-marketing programs end-to-end.',
		],
	},
	{
		company: 'Insider',
		title: 'Strategic Account Manager',
		location: 'Jakarta, Indonesia',
		start: 'May 2020',
		end: 'March 2021',
		bullets: [
			'Managed enterprise and growth accounts across mobile app personalization, web personalization, email, and push notifications.',
			'Drove AARR framework execution: acquisition, activation, revenue, and retention.',
			'Role ended during post-funding restructure that included senior leadership changes.',
		],
	},
	{
		company: 'TADA',
		title: 'Digital Marketing Specialist',
		location: 'Jakarta, Indonesia',
		start: 'September 2018',
		end: 'May 2020',
		bullets: [
			'Only digital marketing hire owning strategy, paid media, website, landing pages, email automation, and reporting end-to-end.',
			'Revamped usetada.com and rebuilt the B2B lead generation funnel.',
			'Achieved 144% ROI on B2B lead generation across Google, LinkedIn, Facebook, and Quora.',
			'Built data visualization reporting systems and improved ROAS/ROI visibility for leadership.',
		],
	},
	{
		company: 'Nipindo Group',
		title: 'Head of Digital Marketing',
		location: 'Greater Jakarta Area, Indonesia',
		start: 'October 2016',
		end: 'September 2018',
		bullets: [
			'Created digital marketing strategies for hospitality and property industries.',
			'Launched new restaurant brand and achieved sales targets for 17 consecutive months.',
			'Managed Google Ads, Facebook Ads, Instagram Ads, SEM, SEO, and video production end-to-end.',
		],
	},
	{
		company: 'PT Media Bernas Jogja',
		title: 'Marketing Specialist',
		location: 'Yogyakarta, Indonesia',
		start: 'September 2015',
		end: 'August 2016',
		bullets: [
			'Created omni-channel marketing strategies across paid, owned, and earned media.',
			'Built educational writing community on Facebook and blogs.',
		],
	},
	{
		company: 'Pelatih Indonesia',
		title: 'Junior Marketing Coach',
		location: 'Yogyakarta, Indonesia',
		start: 'June 2014',
		end: 'August 2015',
		bullets: [
			'Coached entrepreneurs across six Indonesian provinces in marketing strategy.',
			'Received testimonials from participants who achieved business growth after applying strategies.',
		],
	},
	{
		company: 'Cika Energi Utama',
		title: 'Sales & Marketing Specialist',
		location: 'Bandung, Indonesia',
		start: 'June 2013',
		end: 'June 2014',
		bullets: [
			'Acquired new leads through offline marketing and canvassing.',
			'Led company logo rebranding and implemented new branding system.',
		],
	},
];

const baseEducation = [
	{
		school: 'Universitas Komputer Indonesia (UNIKOM)',
		degree: 'Bachelor of Arts (BA), Design and Visual Communications',
		location: 'Bandung, Indonesia',
		start: '2009',
		end: '2013',
	},
];

const baseCertifications = [
	'AI Python for Beginners — DeepLearning.AI',
	'Project Management — Google Professional Certificates',
	'Mobile App Retention & Management — Insider One',
	'Maximizing Audiences for PPC Campaigns — CXL',
	'Google Ads — CXL',
];

const baseLanguages = [
	'English — Professional Working Proficiency',
	'Indonesian — Native / Bilingual Proficiency',
];

export const atsResumes: Record<string, AtsResume> = {
	'technical-marketing-lead': {
		targetTitle: 'Technical Marketing Lead',
		...baseContact,
		summary: `Technical marketer and product builder with 10+ years of experience across B2B sales, digital marketing, growth platforms, and AI commerce. Combines marketing strategy with hands-on execution in marketing automation, revenue attribution, CRM workflows, and advertising API infrastructure. Proven track record building systems that reduce manual work, connect fragmented data, and scale revenue for lean teams. Open to global remote roles and relocation.`,
		coreCompetencies: [
			'Technical Marketing', 'Marketing Automation', 'Revenue Attribution', 'Meta Marketing API',
			'Conversion API (CAPI)', 'WhatsApp Business API', 'AI Commerce', 'CRM Pipeline Management',
			'Python', 'Automated Reporting', 'SEO/GEO Strategy', 'AARR / AAARRR Framework',
			'B2B Lead Generation', 'Paid Media', 'Campaign Analytics', 'Product Development',
		],
		experience: baseExperience,
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},

	'growth-marketing-manager': {
		targetTitle: 'Growth Marketing Manager',
		...baseContact,
		phone: '+62 821-2000-0339',
		address: 'Villa Bogor Indah 6, Sukaraja, Kab. Bogor, Jawa Barat - Indonesia',
		summary: `Growth Marketing Manager with 10+ years of experience driving demand generation, funnel optimization, and revenue growth across B2B and B2C. I work directly with founders, owners, and C-level leaders to align marketing investment with business outcomes — translating growth goals into channel strategy, automation, and measurable revenue.

Expertise spans paid acquisition, retention, lifecycle marketing, conversion rate optimization, marketing automation, and attribution modeling. Proven results include 144% ROI on B2B lead generation, full-funnel AAARRR execution, and building automated reporting systems. Open to global remote roles and relocation.`,
		coreCompetencies: [
			'Growth Marketing', 'Demand Generation', 'Funnel Optimization', 'Conversion Rate Optimization',
			'Paid Acquisition', 'Performance Marketing', 'Lifecycle Marketing', 'Retention',
			'Marketing Automation', 'Lead Scoring', 'Attribution Modeling', 'A/B Testing',
			'Meta Ads', 'Google Ads', 'CAC / LTV', 'ROAS Optimization', 'WhatsApp Commerce',
			'CRM', 'GA4', 'Meta Pixel', 'Conversion API', 'Python', 'Automated Reporting',
			'Founder Collaboration', 'Owner-Level Engagement', 'Executive Communication', 'Strategic Planning',
		],
		experience: [
			{
				...baseExperience[0],
				bullets: [
					'Partner with business owners and founders to define growth goals and translate them into WhatsApp commerce, conversion, and retention strategies.',
					'Design customer intent detection and automated follow-up workflows to improve funnel velocity and repeat purchase growth.',
					'Build retention analytics and lifecycle marketing reporting infrastructure that aligns leadership, sales, and product teams.',
				],
			},
			{
				...baseExperience[1],
				bullets: [
					'Worked directly with founders and business owners to design demand generation, funnel optimization, and retention strategies for B2B clients.',
					'Built internal company database and lead enrichment process to identify qualified leads by industry, location, and company size.',
					'Built proprietary CRM and marketing automation systems to improve lead conversion, client retention, and repeat revenue.',
					'Managed campaign ROI and owner-level reporting across integrated marketing programs.',
					'Served clients including Flow Office Space, OFON, Peakflo, Tentram, Globa Virtuoso, and Lion Logistik.',
				],
			},
			baseExperience[3],
			{
				...baseExperience[4],
				bullets: [
					'Drove growth strategies across acquisition, activation, revenue, and retention (AARR framework).',
					'Improved CTR, conversion rate, average order value, and lead volume for enterprise clients.',
					'Advised on personalization, customer journeys, and retention programs.',
				],
			},
			{
				...baseExperience[5],
				bullets: [
					'Executed B2B demand generation across Google Ads, LinkedIn Ads, Facebook Ads, and Quora Ads.',
					'Rebuilt lead generation funnel and website; achieved 144% ROI on B2B campaigns.',
					'Managed ROAS, ROI visibility, and automated reporting for leadership.',
				],
			},
			baseExperience[6],
		],
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},

	'marketing-operations-manager': {
		targetTitle: 'Marketing Operations Manager',
		...baseContact,
		summary: `Marketing operations specialist with 10+ years of experience building and optimizing marketing systems, automation workflows, and attribution infrastructure. Deep expertise in CRM pipeline management, marketing automation, advertising APIs, conversion tracking, data visualization, and reporting. Proven ability to reduce manual reporting from hours to seconds, implement real-time event tracking, and enable data-driven budget decisions across B2B and B2C teams. Open to global remote roles and relocation.`,
		coreCompetencies: [
			'Marketing Operations', 'Marketing Automation', 'CRM Administration', 'Lead Routing',
			'Lead Scoring', 'Attribution Modeling', 'Marketing Analytics', 'Reporting Dashboards',
			'Meta Marketing API', 'Conversion API (CAPI)', 'Meta Pixel', 'GA4',
			'Python', 'pandas', 'Streamlit', 'FastAPI', 'PostgreSQL', 'n8n / Zapier',
			'Data Visualization', 'ETL Workflows', 'Campaign Operations', 'Process Optimization',
		],
		experience: [
			{
				...baseExperience[0],
				bullets: [
					'Built backend services and automation workflows connecting WhatsApp, storefronts, and customer data.',
					'Designed analytics infrastructure for retention, repeat orders, and lifecycle marketing reporting.',
					'Implemented customer intent detection and segmentation systems for automated engagement.',
				],
			},
			{
				...baseExperience[1],
				bullets: [
					'Developed proprietary CRM and marketing automation systems for B2B clients.',
					'Managed campaign operations, client reporting, and data-driven optimization processes end-to-end.',
					'Built internal tools to improve lead tracking and client communication workflows.',
				],
			},
			{
				...baseExperience[5],
				bullets: [
					'Managed paid media operations across Google, LinkedIn, Facebook, and Quora with ROAS/ROI reporting.',
					'Automated weekly reporting with Python — reduced manual work from 3 hours to 90 seconds.',
					'Built data visualization reporting systems to improve marketing decision speed.',
				],
			},
			baseExperience[3],
			baseExperience[6],
		],
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},

	'strategic-account-manager': {
		targetTitle: 'Strategic Account Manager',
		...baseContact,
		summary: `Strategic account manager with 10+ years of experience driving revenue retention, expansion, and cross-functional success for B2B clients across martech, SaaS, fintech, and agency environments. Proven ability to translate complex marketing and technology solutions into business outcomes, manage executive relationships, and align product capabilities with customer goals. Background includes growth platform consulting, CRM implementation, marketing automation, and AI commerce. Open to global remote roles and relocation.`,
		coreCompetencies: [
			'Strategic Account Management', 'Enterprise Client Success', 'Revenue Retention', 'Upsell / Cross-sell',
			'QBR / Business Reviews', 'Stakeholder Management', 'Customer Journey Optimization', 'Personalization',
			'Retention Strategy', 'Churn Reduction', 'AARR Framework', 'CRM Management',
			'Martech / SaaS Consulting', 'ROI Consulting', 'Sales & Marketing Alignment', 'Executive Communication',
		],
		experience: [
			{
				...baseExperience[0],
				bullets: [
					'Building AI commerce platform and engaging early customers on ROI and adoption strategy.',
					'Designing customer success workflows and onboarding automation for WhatsApp commerce users.',
				],
			},
			{
				...baseExperience[1],
				bullets: [
					'Managed senior client relationships, QBRs, and retention for B2B startup accounts.',
					'Oversaw cross-functional delivery and aligned marketing and technology outcomes with business goals.',
					'Developed CRM and automation systems tailored to client retention needs.',
				],
			},
			{
				...baseExperience[4],
				bullets: [
					'Strategic account manager for enterprise and growth clients using Insider Growth Management Platform.',
					'Advised on mobile/web personalization, email, push notifications, and customer journey orchestration.',
					'Drove AARR framework execution and improved CTR, conversion rate, AOV, and lead volume.',
				],
			},
			baseExperience[3],
			baseExperience[5],
		],
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},

	'technical-sales-specialist': {
		targetTitle: 'Technical Sales Specialist',
		...baseContact,
		summary: `Technical sales specialist with a marketing and product background, experienced in bridging complex martech, SaaS, and AI solutions with buyer needs. Skilled at running discovery, building technical proof-of-concepts, delivering demos, and translating product capabilities into revenue outcomes. Can ship MVPs with FastAPI and Vite React and collaborate directly with product and engineering teams on validation and integration roadmaps. Open to global remote roles and relocation.`,
		coreCompetencies: [
			'Technical Sales', 'Solutions Consulting', 'Discovery Calls', 'Product Demos',
			'Proof of Concept (POC)', 'Sales Enablement', 'B2B Sales Process', 'MEDDIC / MEDDPICC',
			'Qualification', 'Sales Engineering', 'Martech / SaaS', 'CRM Implementation',
			'Marketing Automation', 'WhatsApp Commerce', 'AI Product', 'ROI Storytelling',
			'Cross-functional Sales', 'Customer Discovery', 'Technical Onboarding', 'Account Expansion',
			'FastAPI', 'Vite React', 'MVP Prototyping', 'Engineer Collaboration',
		],
		experience: [
			{
				...baseExperience[0],
				bullets: [
					'Built AI-powered WhatsApp commerce platform and led technical discovery with early B2B customers.',
					'Designed proof-of-concept workflows and demo environments to show ROI before purchase.',
					'Translated customer requirements into product specs and onboarding automations.',
					'Prototyped backend services and internal tools with FastAPI and Vite React to validate use cases before handing production builds to the engineering team.',
				],
			},
			{
				...baseExperience[1],
				bullets: [
					'Ran client discovery, solution scoping, and technical onboarding for B2B startup accounts.',
					'Developed CRM and marketing automation systems tailored to customer retention and conversion goals.',
					'Presented integrated campaign solutions and ROI models to decision-makers.',
				],
			},
			{
				...baseExperience[4],
				bullets: [
					'Served as strategic technical advisor for enterprise clients on Insider Growth Management Platform.',
					'Led discovery workshops on personalization, customer journeys, and retention programs.',
					'Collaborated with sales and product teams to scope solutions and prove ROI.',
				],
			},
			{
				...baseExperience[5],
				bullets: [
					'Rebuilt B2B lead generation funnel and improved ROAS/ROI visibility for leadership.',
					'Managed end-to-end campaign execution across Google, LinkedIn, Facebook, and Quora.',
					'Developed technical reporting systems that connected ad spend to pipeline outcomes.',
				],
			},
			baseExperience[3],
		],
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},

	'marketing-manager': {
		targetTitle: 'Marketing Manager',
		...baseContact,
		summary: `Marketing manager with 10+ years of experience executing full-funnel campaigns across paid media, CRM, content, and automation. Proven ability to manage multi-channel demand generation, optimize ROAS, build reporting systems, and align marketing with revenue outcomes. Background spans B2B sales, fintech BNPL marketing, martech consulting, and agency operations. Open to global remote roles and relocation.`,
		coreCompetencies: [
			'Digital Marketing', 'Campaign Management', 'Paid Media', 'B2B Lead Generation',
			'Content Strategy', 'SEO / SEM', 'Email Marketing', 'Marketing Automation',
			'CRM Pipeline', 'Revenue Attribution', 'ROAS / ROI', 'GA4', 'Meta Pixel',
			'Google Ads', 'LinkedIn Ads', 'Facebook Ads', 'Conversion API', 'Analytics Dashboards',
		],
		experience: [
			{
				...baseExperience[0],
				bullets: [
					'Building WhatsApp commerce platform focused on increasing repeat orders through automated follow-ups.',
					'Developing customer segmentation and lifecycle marketing workflows end-to-end.',
				],
			},
			{
				...baseExperience[1],
				bullets: [
					'Managed integrated marketing campaigns and client delivery for startup clients.',
					'Built proprietary CRM and marketing automation systems for B2B lead management.',
				],
			},
			baseExperience[3],
			baseExperience[4],
			baseExperience[5],
			baseExperience[6],
		],
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},

	'enterprise-client-partner': {
		targetTitle: 'Enterprise Client Partner (Enterprise AI)',
		...baseContact,
		summary: `Enterprise client partner with a background in bootstrapped entrepreneurship, B2B sales, strategic account management, and AI/martech product building. Spent 5 years as Co-Founder & Director building direct relationships with business owners, founders, C-suite leaders, and decision-makers across fintech, SaaS, property, telecommunications, cleaning services, and accounting outsourcing.

Experienced in owning relationships with technical buyers from initial discovery through long-term strategic partnership. Comfortable running P&L, shaping deal structures, and navigating complex multi-stakeholder enterprise deal cycles. Built ChatAgent.so, an AI WhatsApp commerce product — the company is a Meta Technology Partner — and led technical discovery with early B2B customers.

Comfortable with ambiguous technical requirements, evolving AI product surfaces, and C-level conversations. Indonesia-based, open to global remote roles and relocation.`,
		coreCompetencies: [
			'Enterprise Client Partnerships', 'Technical Discovery', 'Solution Selling', 'Outbound Prospecting',
			'Multi-stakeholder Deal Cycles', 'Account Expansion', 'P&L Ownership', 'B2B Sales',
			'AI Product', 'AI Agents', 'Martech / SaaS', 'Personalization', 'Retention',
			'CRM Implementation', 'Marketing Automation', 'WhatsApp Commerce', 'Meta Technology Partner',
			'FastAPI', 'Vite React', 'Cross-functional Leadership', 'Product Feedback Loops', 'ROI Storytelling',
		],
		experience: [
			baseExperience[0],
			{
				...baseExperience[1],
				bullets: [
					'Co-founded and bootstrapped a B2B lead generation agency under chatagent.so for 5 years, building direct relationships with founders, C-suite leaders, and business owners.',
					'Built internal company database and lead enrichment process to map qualified leads by industry, location, and company-size intersections.',
					'Closed and delivered B2B engagements across fintech, SaaS, property, telecommunications, cleaning services, and accounting outsourcing.',
					'Led multi-stakeholder projects from discovery through delivery with clear pipeline visibility and strategic reporting.',
					'Ran full P&L, managed client retention, and built proprietary CRM and automation systems to support account growth.',
					'Served clients including Flow Office Space, OFON, Peakflo, Tentram, Globa Virtuoso, and Lion Logistik.',
				],
			},
			{
				...baseExperience[4],
				bullets: [
					'Managed enterprise and growth accounts across mobile app personalization, web personalization, email, and push notifications.',
					'Led conversations with marketing, product, and executive stakeholders to align platform value with business outcomes.',
					'Drove expansion metrics: conversion rate, average order value, lead volume, and retention across Southeast Asia accounts.',
					'Role ended during post-funding restructure that included senior leadership changes.',
				],
			},
			{
				...baseExperience[3],
				bullets: [
					'Led marketing for EmpatKali, an Indonesian BNPL platform under Afterpay Group, using AAARRR Pirate Metrics framework.',
					'Navigated OJK BNPL regulatory changes and joined the pivot to Nantiaja, funded by Xendit.',
					'Continued as outsourced marketing team lead for Xendit for ~1.5 years while building my own company.',
					'Implemented App Store Optimization and merchant co-marketing programs end-to-end.',
				],
			},
			baseExperience[5],
			baseExperience[6],
			baseExperience[8],
		],
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},

	'enterprise-technical-sales-specialist': {
		targetTitle: 'Enterprise Technical Sales Specialist',
		...baseContact,
		summary: `Enterprise technical sales specialist with 8+ years of B2B sales, account strategy, and hands-on product building. Proven at prospecting C-suite stakeholders, running technical discovery, whiteboarding CRM/ERP integrations, and closing complex deals across business, customer experience, and engineering teams.

Bootstrapped chatagent.so as a Meta Technology Partner, selling WhatsApp commerce and AI automation solutions to D2C brands and B2B sales teams. Own the full partner lifecycle: prospecting, offline meetings, product demos, architecture workshops, onboarding, and customer success, coordinating two freelance engineers to deliver integrations across WhatsApp Business API, Meta Marketing API, and Conversion API.

At Insider, advised enterprise clients on personalization, retention, and growth platforms alongside marketing, product, and executive stakeholders. At Pipeline, spent 5 years as Co-Founder & Director building direct relationships with founders, C-suite leaders, and business owners across fintech, SaaS, property, telecommunications, cleaning services, and accounting outsourcing.

Fluent in Bahasa Indonesia and English. Comfortable in technical architecture conversations and coordinating cross-functional teams to land and expand enterprise accounts. Indonesia-based, open to Jakarta roles and global remote opportunities.`,
		coreCompetencies: [
			'Enterprise Sales', 'Technical Solutioning', 'SaaS Sales', 'Consultative Selling', 'Meta Business Messaging', 'WhatsApp Business API',
			'Meta Marketing API', 'Conversion API', 'AI Agents', 'Product Demos', 'Architecture Workshops', 'Technical Solutions Architecture',
			'CRM / ERP Integrations', 'Customer Onboarding', 'C-level Engagement', 'Executive Engagement', 'Cross-functional Leadership',
			'Pipeline Development', 'B2B Lead Generation', 'Prospecting', 'ROI Storytelling', 'Bahasa Indonesia', 'English', 'P&L Ownership', 'Bootstrapped Sales',
		],
		experience: [
			{
				...baseExperience[0],
				bullets: [
					'10+ years of enterprise and B2B sales experience spanning consultative solutioning, technical discovery, solution design, and account expansion.',
					'Bootstrapped chatagent.so as a Meta Technology Partner, selling WhatsApp commerce and AI automation solutions to D2C brands and B2B sales teams.',
					'Own the enterprise solutioning process: technical discovery, product demos, architecture workshops, solution design, onboarding, and expansion.',
					'Engage strategic accounts through warm introductions, technical discovery, and partnership conversations with C-level and VP decision-makers.',
					'Whiteboard technical solutions and customer engagement architecture across WhatsApp Business API, Meta Marketing API, Conversion API, CRM/ERP integrations, and automation platforms.',
					'Translate customer requirements into technical specs and coordinate two freelance frontend and backend engineers to ship integrations and onboarding flows.',
					'Drive AI agent use cases that automate product discovery, Q&A, ordering, and reordering inside WhatsApp.',
				],
			},
			{
				...baseExperience[1],
				bullets: [
					'Co-founded and bootstrapped a B2B lead generation agency under chatagent.so for 5 years, building direct relationships with founders, C-suite leaders, and business owners.',
					'Built internal company database and lead enrichment process to map qualified leads by industry, location, and company-size intersections, supporting B2B lead generation and prospecting.',
					'Closed and delivered B2B engagements across fintech, SaaS, property, telecommunications, cleaning services, and accounting outsourcing.',
					'Led multi-stakeholder projects from discovery through delivery with clear pipeline visibility and strategic reporting.',
					'Ran full P&L, managed client retention, and built proprietary CRM and automation systems to support account growth.',
					'Served clients including Flow Office Space, OFON, Peakflo, Tentram, Globa Virtuoso, and Lion Logistik.',
				],
			},
			{
				...baseExperience[4],
				bullets: [
					'Managed enterprise and growth accounts across mobile app personalization, web personalization, email, and push notifications.',
					'Led conversations with marketing, product, and executive stakeholders to align platform value with business outcomes.',
					'Drove expansion metrics: conversion rate, average order value, lead volume, and retention across Southeast Asia accounts.',
					'Role ended during post-funding restructure that included senior leadership changes.',
				],
			},
			{
				...baseExperience[5],
				bullets: [
					'Owned full-funnel digital marketing: strategy, paid media, website, landing pages, email automation, and reporting.',
					'Achieved 144% ROI on B2B lead generation across Google, LinkedIn, Facebook, and Quora.',
					'Built data visualization reporting systems and improved ROAS/ROI visibility for leadership.',
				],
			},
			baseExperience[6],
		],
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},

	'head-of-marketing': {
		targetTitle: 'Head of Marketing / Head of Growth',
		...baseContact,
		summary: `Senior marketing leader with 10+ years of experience building revenue systems, leading cross-functional teams, and scaling marketing operations across B2B, fintech, SaaS, and agency environments. Combines strategic vision with technical execution in attribution, automation, CRM, paid media, and AI commerce. Proven P&L ownership, team leadership, and ability to align marketing with revenue outcomes. Open to global remote roles and relocation.`,
		coreCompetencies: [
			'Marketing Strategy', 'Head of Growth', 'Revenue Attribution', 'Marketing Operations',
			'Demand Generation', 'Funnel Optimization', 'Team Leadership', 'P&L Management',
			'Budget Ownership', 'Martech Stack', 'Attribution Modeling', 'Marketing Automation',
			'Meta Marketing API', 'Conversion API', 'WhatsApp Commerce', 'AI Product', 'CRM Strategy',
		],
		experience: [
			{
				...baseExperience[0],
				bullets: [
					'Founded and shipped AI-powered WhatsApp commerce platform to increase repeat orders and customer lifetime value.',
					'Led product, engineering, and analytics infrastructure for conversational commerce.',
				],
			},
			{
				...baseExperience[1],
				bullets: [
					'Ran full business operations, P&L, and client delivery as agency director.',
					'Built proprietary CRM and marketing automation products for B2B clients.',
					'Led teams through tech-winter pivots, restructuring, and retention programs.',
				],
			},
			baseExperience[3],
			baseExperience[4],
			baseExperience[5],
			baseExperience[6],
		],
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},

	'product-marketing-manager': {
		targetTitle: 'Product Marketing Manager',
		...baseContact,
		summary: `Product marketing manager with a technical and entrepreneurial background, experienced in positioning SaaS, martech, and AI products for B2B buyers. Skilled at translating complex capabilities into revenue narratives, building sales enablement, running technical discovery, and collaborating with product and engineering on roadmap priorities. Open to global remote roles and relocation.`,
		coreCompetencies: [
			'Product Marketing', 'Product Positioning', 'Messaging', 'Launch Strategy',
			'Sales Enablement', 'Technical Demos', 'Buyer Personas', 'Competitive Positioning',
			'B2B SaaS', 'Martech', 'AI Product', 'WhatsApp Commerce', 'CRM',
			'Marketing Automation', 'Meta Marketing API', 'Conversion API', 'SEO Strategy',
			'Knowledge Graph', 'Topical Authority', 'FastAPI', 'Vite React', 'MVP Prototyping',
		],
		experience: [
			{
				...baseExperience[0],
				bullets: [
					'Defined product positioning, messaging, and launch strategy for an AI WhatsApp commerce platform.',
					'Led technical discovery with early B2B customers and translated feedback into product specs.',
					'Created demo environments, ROI narratives, and sales enablement materials.',
					'Prototyped backend services and internal tools with FastAPI and Vite React to validate use cases before handing production builds to engineering.',
				],
			},
			{
				company: 'WhyRank',
				title: 'Founder',
				location: 'Jakarta, Indonesia',
				start: '2024',
				end: null,
				bullets: [
					'Defined product concept, positioning, and use-case workflows for an internal SEO strategist platform.',
					'Built knowledge graph engine to identify topical authority opportunities and content coverage gaps.',
					'Applied graph-based scoring to prioritize SEO investment decisions.',
				],
			},
			{
				...baseExperience[1],
				bullets: [
					'Created positioning and ROI narratives for integrated marketing and CRM solutions sold to B2B clients.',
					'Ran client discovery and translated business pain points into solution scoping and campaign proposals.',
					'Developed sales collateral, case studies, and pitch materials across multiple verticals.',
					'Served clients including Flow Office Space, OFON, Peakflo, Tentram, Globa Virtuoso, and Lion Logistik.',
				],
			},
			{
				...baseExperience[4],
				bullets: [
					'Advised enterprise and growth clients on product adoption, personalization strategies, and retention programs.',
					'Ran discovery workshops and translated customer needs into implementation roadmaps.',
					'Collaborated with sales and product teams to improve feature positioning and expansion motions.',
				],
			},
			{
				...baseExperience[5],
				bullets: [
					'Rebuilt B2B lead generation funnel and improved ROAS/ROI visibility for leadership.',
					'Managed end-to-end campaign execution across Google, LinkedIn, Facebook, and Quora.',
					'Developed technical reporting systems that connected ad spend to pipeline outcomes.',
				],
			},
			baseExperience[3],
			baseExperience[6],
		],
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},

	'growth-manager': {
		targetTitle: 'Growth Manager',
		...baseContact,
		summary: `Growth manager with 10+ years of experience across B2B sales, paid acquisition, retention, marketing automation, and AI-powered commerce. Experienced in running growth experiments, optimizing full-funnel metrics, and building the systems that make marketing repeatable and measurable. Open to global remote roles and relocation.`,
		coreCompetencies: [
			'Growth Management', 'Experimentation', 'Funnel Optimization', 'Retention',
			'Paid Acquisition', 'Lifecycle Marketing', 'AARR / AAARRR Framework', 'Marketing Automation',
			'Meta Marketing API', 'Conversion API', 'CRM', 'WhatsApp Commerce', 'AI Product',
			'Python', 'Automated Reporting', 'SEO / GEO', 'Knowledge Graph', 'Topical Authority',
		],
		experience: [
			{
				...baseExperience[0],
				bullets: [
					'Shipped AI WhatsApp commerce platform focused on conversion and repeat orders.',
					'Built growth infrastructure including customer intent signals, retention analytics, and lifecycle marketing automation.',
					'Prototyped backend tools with FastAPI and Vite React to validate customer use cases quickly.',
				],
			},
			{
				company: 'WhyRank',
				title: 'Founder',
				location: 'Jakarta, Indonesia',
				start: '2024',
				end: null,
				bullets: [
					'Developed graph-based content coverage scoring to prioritize SEO experiments.',
					'Built knowledge graph models to identify topical authority gaps and content opportunities.',
				],
			},
			{
				...baseExperience[1],
				bullets: [
					'Ran growth marketing and retention systems for B2B clients across fintech, SaaS, property, and facility services.',
					'Built proprietary CRM and marketing automation products to improve client retention and repeat revenue.',
					'Served clients including Flow Office Space, OFON, Peakflo, Tentram, Globa Virtuoso, and Lion Logistik.',
				],
			},
			{
				...baseExperience[3],
				bullets: [
					'Redesigned marketing funnel using AAARRR Pirate Metrics across awareness, acquisition, activation, retention, referral, and revenue.',
					'Implemented App Store Optimization and merchant co-marketing for user acquisition and activation.',
					'Built marketing automation and analytics integration for qualified lead generation.',
				],
			},
			{
				...baseExperience[4],
				bullets: [
					'Drove MOFU and BOFU growth strategies across acquisition, activation, revenue, and retention (AARR framework).',
					'Improved CTR, conversion rate, AOV, and lead volume for enterprise and growth clients.',
				],
			},
			{
				...baseExperience[5],
				bullets: [
					'Owned full-funnel digital marketing: strategy, paid media, landing pages, email automation, and reporting.',
					'Achieved 144% ROI on B2B lead generation across Google, LinkedIn, Facebook, and Quora.',
					'Revamped website and built data visualization reporting systems for leadership.',
				],
			},
			baseExperience[6],
		],
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},

	'digital-marketing-manager': {
		targetTitle: 'Digital Marketing Manager',
		...baseContact,
		summary: `Digital marketing manager with 10+ years of experience running full-funnel campaigns across paid media, SEO, email, CRM, and marketing automation. Proven ability to manage multi-channel demand generation, optimize ROAS, build reporting systems, and align digital execution with revenue outcomes. Background spans B2B SaaS, fintech BNPL, martech consulting, and agency operations. Open to global remote roles and relocation.`,
		coreCompetencies: [
			'Digital Marketing Management', 'Paid Media', 'B2B Lead Generation', 'Marketing Automation',
			'CRM', 'Email Marketing', 'Landing Pages', 'SEO / SEM',
			'Meta Marketing API', 'Conversion API', 'Google Ads', 'LinkedIn Ads',
			'Analytics Dashboards', 'Revenue Attribution', 'ROAS / ROI', 'AARR / AAARRR Framework',
			'WhatsApp Commerce', 'AI Product',
		],
		experience: [
			{
				...baseExperience[0],
				bullets: [
					'Built WhatsApp commerce platform and designed digital acquisition flows for early customers.',
					'Automated SEO/GEO content workflows and marketing reporting with Python-based tooling.',
					'Maintained Meta Marketing API and Conversion API integrations for real-time event tracking.',
				],
			},
			{
				...baseExperience[1],
				bullets: [
					'Ran digital marketing strategy and execution for B2B clients across fintech, SaaS, property, coworking, cleaning services, and accounting outsourcing.',
					'Built CRM and marketing automation systems to improve lead nurturing and client retention.',
					'Managed integrated campaigns, reporting, and client retention end-to-end.',
					'Served clients including Flow Office Space, OFON, Peakflo, Tentram, Globa Virtuoso, and Lion Logistik.',
				],
			},
			baseExperience[3],
			baseExperience[4],
			{
				...baseExperience[5],
				bullets: [
					'Owned full digital marketing function: strategy, paid media, website, landing pages, email automation, and reporting.',
					'Revamped B2B website and rebuilt the lead generation funnel.',
					'Achieved 144% ROI on B2B lead generation across Google, LinkedIn, Facebook, and Quora.',
					'Built data visualization reporting systems and improved ROAS/ROI visibility for leadership.',
				],
			},
			baseExperience[6],
			baseExperience[8],
		],
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},

	'ai-solution-architect': {
		targetTitle: 'Digital Technology — AI Solution Architect',
		...baseContact,
		summary: `AI Solution Architect with 8+ years of client-facing solutioning and hands-on AI product building. I design LLM-centric agent architectures and workflows, build rapid prototypes and PoCs, and act as the bridge between client business requirements and internal R&D execution. Experience spans WhatsApp commerce AI agents, marketing automation systems, CRM development, and enterprise consulting across fintech, SaaS, property, telecommunications, and services.

Fluent in English and Indonesian. Comfortable in technical architecture discussions, on-site client engagement, and translating business needs into actionable technical specifications. Indonesia-based, open to global remote roles and relocation.`,
		coreCompetencies: [
			'AI Solution Architecture', 'LLM Workflows', 'Multi-Agent Systems', 'RAG', 'Prompt Engineering',
			'Rapid Prototyping', 'PoC Development', 'Client Solutioning', 'Pre-sales Solutioning', 'Vendor-side Delivery',
			'Workflow Design', 'Technical Specification', 'Use-case Validation',
			'WhatsApp Business API', 'Meta Marketing API', 'Conversion API', 'CRM/ERP Integrations',
			'C-level Engagement', 'Executive Communication', 'Cross-functional Leadership',
			'Python', 'FastAPI', 'Vite React', 'AI Agents',
		],
		experience: [
			{
				...baseExperience[0],
				bullets: [
					'Designed and implemented AI agent and workflow architectures for a WhatsApp commerce platform, automating product discovery, Q&A, ordering, and reordering.',
					'Led client-facing solution design from discovery through PoC demo to production handoff, translating business requirements into technical specs for freelance engineers.',
					'Built rapid prototypes and demos using low-code scripts, LLM frameworks, and frontend/backend tools to validate use cases and align stakeholders.',
					'Whiteboarded technical solutions with client executives, business users, and technical teams across WhatsApp Business API, CRM/ERP integrations, and automation workflows.',
					'Iterated demos and PoCs based on client feedback to validate requirements before formal development.',
				],
			},
			{
				...baseExperience[1],
				bullets: [
					'Worked directly with founders, C-suite leaders, and business owners to design marketing automation, CRM, and lead-generation solutions.',
					'Built internal company database and lead enrichment process to identify qualified leads by industry, location, and company size.',
					'Delivered B2B engagements across fintech, SaaS, property, telecommunications, cleaning services, and accounting outsourcing, including OFON.',
					'Managed end-to-end solution delivery with clear workflow design, technical reporting, and client ownership.',
				],
			},
			baseExperience[3],
			{
				...baseExperience[4],
				bullets: [
					'Advised enterprise clients on AI-driven personalization, journey orchestration, and retention strategies.',
					'Led solution conversations with marketing, product, and technical stakeholders to align platform value with business outcomes.',
					'Drove expansion metrics and use-case validation for enterprise and growth accounts across Southeast Asia.',
				],
			},
			{
				...baseExperience[5],
				bullets: [
					'Built data visualization reporting systems and improved ROAS/ROI visibility for leadership.',
					'Owned full-funnel digital marketing strategy, paid media, landing pages, email automation, and reporting.',
					'Achieved 144% ROI on B2B lead generation across Google, LinkedIn, Facebook, and Quora.',
				],
			},
			baseExperience[6],
		],
		education: baseEducation,
		certifications: baseCertifications,
		languages: baseLanguages,
	},
};

export const atsVariants = [
	{ slug: 'ai-solution-architect', label: 'AI Solution Architect' },
	{ slug: 'enterprise-technical-sales-specialist', label: 'Enterprise Technical Sales Specialist' },
	{ slug: 'enterprise-client-partner', label: 'Enterprise Client Partner (Enterprise AI)' },
	{ slug: 'technical-marketing-lead', label: 'Technical Marketing Lead' },
	{ slug: 'growth-marketing-manager', label: 'Growth Marketing Manager' },
	{ slug: 'marketing-operations-manager', label: 'Marketing Operations Manager' },
	{ slug: 'strategic-account-manager', label: 'Strategic Account Manager' },
	{ slug: 'technical-sales-specialist', label: 'Technical Sales Specialist' },
	{ slug: 'marketing-manager', label: 'Marketing Manager' },
	{ slug: 'head-of-marketing', label: 'Head of Marketing / Head of Growth' },
	{ slug: 'product-marketing-manager', label: 'Product Marketing Manager' },
	{ slug: 'growth-manager', label: 'Growth Manager' },
	{ slug: 'digital-marketing-manager', label: 'Digital Marketing Manager' },
];
