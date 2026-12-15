// The editable copy of the commercial pages, in Indonesian since 2026-12-15 (EmDash locale `id`): meta title and description (EmDash SEO panel),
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
		name: 'Beranda',
		title: 'Anthony Christmantoro, Strategic Technical Partner untuk Family Business',
		description:
			'Saya bantu owner family business mengubah cara kerja di kepala orang lama jadi sistem yang rapi, untuk tim dan AI agent, sampai memilih vendor yang tepat.',
		heading: 'Pengalaman kamu, jadi sistem yang bisa dijalankan tim dan AI agent.',
		intro: 'Saya Anthony. Saya membantu owner family business mengubah cara kerja yang selama ini ada di kepala orang lama jadi sistem yang rapi, sampai memilih vendor teknologi yang tepat.',
		ctaLabel: 'Ngobrol 30 menit',
		ctaUrl: BOOK_URL,
	},
	'what-we-do': {
		name: 'Layanan',
		title: 'Training & Konsultasi Proses Bisnis dengan AI Agent, Anthony Christmantoro',
		description:
			'Training, konsultasi proses, dan pendampingan memilih vendor teknologi untuk owner. Mulai dari proses sales, dari chat masuk sampai closing.',
		heading: 'Dari cara kerja di kepala kamu, jadi proses yang bisa dijalankan.',
		intro: 'Kamu paham bisnisnya. Saya paham cara membangun sistemnya. Kita mulai dari proses yang paling cepat terasa di rekening: sales.',
		ctaLabel: 'Ngobrol 30 menit',
		ctaUrl: BOOK_URL,
	},
	'ai-agents-with-your-team': {
		name: 'AI agent dan tim kamu',
		title: 'Cara Memakai AI Agent Bersama Tim Sales, Anthony Christmantoro',
		description:
			'Banyak tim menolak AI karena merasa mau digantikan. Ini cara membagi kerja antara tim sales kamu dan AI agent, lengkap dengan aturan serah terimanya.',
		heading: 'Pakai AI agent bersama tim sales yang sudah kamu punya',
		intro:
			'Banyak proyek AI gagal karena tim merasa mau digantikan. Mereka diam-diam tidak memakainya. Perlakukan agent sebagai rekan kerja baru: tugasnya sempit, serah terimanya jelas.',
	},
	about: {
		name: 'Tentang',
		title: 'Tentang Anthony Christmantoro, Strategic Technical Partner',
		description:
			'Strategic technical partner untuk owner. Pernah memegang P&L agency dan membangun produk sendiri, sekarang membantu owner mengubah pengalaman jadi proses dan sistem.',
		heading: 'Saya pernah kehilangan deal karena telat follow-up.',
		intro: 'Saya Anthony, strategic technical partner untuk owner. Saya pernah memegang P&L, dan saya membangun produk saya sendiri. Karena itu saya bisa menjembatani owner dengan orang teknis.',
	},
	contact: {
		name: 'Kontak',
		title: 'Kontak Anthony Christmantoro, Strategic Technical Partner',
		description:
			'Jadwalkan obrolan 30 menit tentang proses bisnis kamu. Untuk training, konsultasi proses, atau pendampingan memilih vendor teknologi.',
		heading: 'Ceritakan apa yang masih ada di kepala kamu.',
		intro: 'Aturan diskon, cara membaca pelanggan serius, atau vendor yang bikin bingung. Tidak perlu rapi. Merapikannya tugas kita bersama.',
	},
	stack: {
		name: 'Karya',
		title: 'Karya: sistem dan AI agent yang dibangun Anthony Christmantoro',
		description:
			'Produk, integrasi, dan AI agent yang saya bangun dan jalankan sendiri: CRM WhatsApp, atribusi iklan ke revenue, agentic SEO, dan MCP server.',
		heading: 'Sistem yang saya bangun dan pakai sendiri.',
		intro:
			'Saya tidak hanya mengajar. Saya memakai cara kerja ini setiap hari. AI agent mengerjakan yang berulang. Orang memegang keputusan dan hubungan dengan pelanggan.',
	},
	youtube: {
		name: 'YouTube',
		title: 'YouTube: proses sales dan AI agent untuk owner',
		description:
			'Channel YouTube Anthony Christmantoro tentang merapikan proses sales dan menjalankan bisnis bersama AI agent, dengan angka yang sebenarnya.',
		heading: 'Menjalankan bisnis dengan AI agent, dengan angka yang sebenarnya',
		intro:
			'Saya berbagi cara kerjanya, biayanya, dan apa yang rusak di tengah jalan. Untuk owner yang tidak mau terus mengejar semuanya sendiri.',
		ctaLabel: 'Subscribe di YouTube',
		ctaUrl: YOUTUBE_URL,
	},
};
