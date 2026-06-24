export const resume = {
	name: 'Anthony Christmantoro',
	title: 'Technical Marketing Lead',
	subtitle: 'Marketing automation that scales revenue for lean teams',
	location: 'Indonesia',
	locationLink: 'https://www.google.com/maps/place/Indonesia',
	about: 'Meta Technology Partner helping founders scale revenue through marketing automation, revenue attribution, and AI-powered commerce. Background in B2B sales and digital marketing turned into Python-powered execution.',
	summary: `I help founders and lean teams build marketing systems that scale revenue without expanding headcount.

Most teams are stuck between two bad options: hire a full marketing department they can't afford, or stay dependent on agencies and spreadsheets. I build the third option — automated marketing systems that replace repetitive work, connect fragmented data, and make budget decisions faster.

Current focus: Meta advertising attribution, WhatsApp commerce automation, automated marketing reporting, and SEO/GEO strategy tools. Indonesia-based, working with global teams.

Previously ran B2B sales and digital marketing operations across Indonesian accounts, managing pipeline and revenue attribution. The frustration of manual reporting and broken attribution drove the shift to building systems instead of buying tools.`,
	work: [
		{
			company: 'Independent / Product Builder',
			link: 'https://anthony.id',
			title: 'Technical Marketing Lead',
			start: '2024',
			end: null,
			description: 'Building marketing technology products and advising scaling teams on data infrastructure, attribution, and automation.',
			achievements: [
				'Built and shipped ChatAgent.so — WhatsApp AI commerce platform increasing repeat orders through automated follow-ups and relationship commerce.',
				'Developed WhyRank — SEO/GEO strategist platform for content optimization and search intelligence.',
				'Built Meta Advertising Analysis Copilot — automated attribution gap detection and budget optimization across multiple ad accounts.',
				'Maintain direct Meta Marketing API integrations and Conversion API (CAPI) pipelines for real-time event tracking and deduplication.',
			],
			skills: ['Meta Marketing API', 'CAPI', 'Attribution Modeling', 'Python', 'WhatsApp API', 'SEO/GEO', 'FastAPI', 'PostgreSQL'],
		},
		{
			company: 'B2B Sales & Digital Marketing',
			link: '',
			title: 'Sales & Marketing Specialist',
			start: '2019',
			end: '2024',
			description: 'Ran end-to-end digital marketing campaigns and B2B sales operations across Indonesian accounts.',
			achievements: [
				'Managed campaigns across paid and organic channels with full responsibility for pipeline and revenue attribution.',
				'Built and maintained CRM pipelines; reported on funnel metrics and revenue to leadership weekly.',
				'Identified reporting bottleneck and automated weekly reporting with Python — reduced from 3 hours to 90 seconds.',
				'Developed deep understanding of attribution challenges in Indonesian market — fragmented tracking, manual reporting culture.',
			],
			skills: ['B2B Sales', 'Digital Marketing', 'CRM', 'Campaign Management', 'Revenue Attribution', 'Python'],
		},
	],
	education: [
		{
			school: 'University (Indonesia)',
			degree: "Bachelor's degree",
			start: '2015',
			end: '2019',
		},
	],
	skills: [
		'Technical Marketing Lead', 'Meta Technology Partner', 'Marketing Data Infrastructure',
		'Attribution Modeling', 'Conversion API', 'Meta Marketing API', 'Automated Reporting',
		'Python', 'pandas', 'Streamlit', 'FastAPI', 'GA4', 'Meta Pixel',
		'Campaign Analytics', 'Marketing Mix Modeling', 'B2B Sales',
		'WhatsApp Business API', 'SEO/GEO Strategy', 'Astro', 'Tailwind CSS',
	],
};

export const marketingManagerResume = {
	...resume,
	title: 'Marketing Manager',
	subtitle: 'Revenue-focused marketing execution across paid, organic, CRM, and automation',
	summary: `I run marketing operations that connect campaigns to revenue. My background spans B2B sales, digital marketing execution, and marketing automation — so I don't just launch campaigns, I build the systems that measure and improve them.

At my core, I reduce manual work and replace it with repeatable systems: automated reporting, attribution pipelines, CRM workflows, and WhatsApp commerce automation. I work well with lean teams that need someone who can execute today and build infrastructure for tomorrow.

Currently focused on Meta advertising, Conversion API, automated reporting, and customer retention systems for Indonesian and global teams.`,
	work: [
		{
			...resume.work[0],
			title: 'Technical Marketing Lead',
			achievements: [
				'Built ChatAgent.so — WhatsApp commerce platform that increases repeat orders through automated follow-ups and customer segmentation.',
				'Built Meta Advertising Analysis Copilot for budget optimization and attribution gap detection across ad accounts.',
				'Maintain Meta Marketing API and Conversion API (CAPI) integrations for real-time event tracking.',
				'Automated SEO/GEO content workflows and marketing reporting with Python-based tooling.',
			],
			skills: ['Meta Marketing API', 'CAPI', 'Attribution Modeling', 'WhatsApp API', 'Python', 'Automated Reporting', 'SEO/GEO'],
		},
		{
			...resume.work[1],
			achievements: [
				'Ran campaigns across paid and organic channels with ownership of pipeline and revenue attribution.',
				'Built CRM pipelines and weekly funnel reports for leadership decisions.',
				'Automated weekly reporting with Python, cutting 3 hours of manual work down to 90 seconds.',
				'Worked across Indonesian B2B accounts, bridging sales and marketing around revenue outcomes.',
			],
			skills: ['B2B Sales', 'Campaign Management', 'CRM', 'Revenue Attribution', 'Digital Marketing', 'Python'],
		},
	],
	skills: [
		'Meta Advertising', 'Conversion API', 'Meta Marketing API', 'Campaign Execution',
		'CRM Pipeline Management', 'Revenue Attribution', 'Marketing Automation',
		'Python', 'Automated Reporting', 'WhatsApp Business API', 'GA4', 'Meta Pixel',
		'B2B Sales', 'SEO/GEO', 'Content Operations', 'Astro', 'Tailwind CSS',
	],
};

export const headOfMarketingResume = {
	...resume,
	title: 'Head of Marketing / Head of Growth',
	subtitle: 'Revenue systems, attribution infrastructure, and lean-team marketing leadership',
	summary: `I lead marketing as a revenue function — not a creative cost center. My approach combines strategy, systems, and execution: I build the data infrastructure that makes budget decisions obvious, the automation that reduces headcount dependency, and the workflows that turn one-time buyers into repeat revenue.

I have shipped products (ChatAgent.so, WhyRank, Meta Ad Copilot), managed B2B sales pipelines, and run multi-channel campaigns. That mix lets me lead marketers, align with sales, and hold the line on what actually drives revenue.

Indonesia-based, experienced working with global teams. Current focus: performance attribution, WhatsApp commerce, and repeatable growth systems.`,
	work: [
		{
			...resume.work[0],
			title: 'Technical Marketing Lead / Founder',
			achievements: [
				'Founded and shipped ChatAgent.so — AI commerce platform that increases repeat orders and customer lifetime value through WhatsApp automation.',
				'Built WhyRank and Meta Advertising Analysis Copilot — data products for SEO/GEO strategy and paid media attribution.',
				'Own direct Meta Marketing API and Conversion API integrations for real-time measurement infrastructure.',
				'Advise scaling teams on marketing data architecture, attribution modeling, and automation strategy.',
			],
			skills: ['Product Strategy', 'Marketing Data Infrastructure', 'Attribution Modeling', 'Meta Marketing API', 'CAPI', 'WhatsApp API', 'Python'],
		},
		{
			...resume.work[1],
			title: 'Sales & Marketing Lead',
			achievements: [
				'Led digital marketing and B2B sales operations with direct pipeline and revenue accountability.',
				'Built reporting discipline and CRM pipeline rigor across Indonesian accounts.',
				'Automated manual reporting processes, saving hours per week and improving decision speed.',
				'Developed the attribution and automation expertise that now drives product work.',
			],
			skills: ['B2B Sales Leadership', 'Pipeline Management', 'Revenue Attribution', 'Digital Marketing', 'CRM', 'Automation'],
		},
	],
	skills: [
		'Head of Marketing', 'Head of Growth', 'Marketing Strategy',
		'Revenue Attribution', 'Marketing Mix Modeling', 'Marketing Data Infrastructure',
		'Meta Marketing API', 'Conversion API', 'WhatsApp Business API',
		'Automation & Systems', 'Python', 'Team Leadership', 'Cross-functional Execution',
		'B2B Sales', 'SEO/GEO Strategy', 'Product Thinking', 'Astro', 'Tailwind CSS',
	],
};
