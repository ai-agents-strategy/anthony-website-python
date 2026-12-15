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
		title: 'Anthony Christmantoro, Trainer & Konsultan Agentic BPM',
		description:
			'Saya bantu owner merapikan proses bisnis dulu, baru memasang AI agent di bagian yang tepat. Training dan konsultasi Agentic BPM, supaya bisnis jalan tanpa semua harus lewat Anda.',
		heading: 'Bisnis jalan tanpa semua harus lewat Anda.',
		intro: 'Saya Anthony, trainer dan konsultan Agentic BPM. Saya bantu owner merapikan proses dulu, baru memasang AI agent di bagian yang tepat.',
		ctaLabel: 'Ngobrol 30 menit',
		ctaUrl: BOOK_URL,
	},
	'what-we-do': {
		name: 'Layanan',
		title: 'Training & Konsultasi Agentic BPM, Anthony Christmantoro',
		description:
			'Training untuk owner dan tim, serta konsultasi untuk merombak satu proses sampai hasilnya terukur. Mulai dari masalah bisnis, baru ke AI agent.',
		heading: 'Training dan konsultasi Agentic BPM.',
		intro: 'Agentic BPM adalah cara mengelola proses bisnis ketika sebagian pekerjaannya dijalankan AI agent. Saya mulai dari masalah bisnisnya. Agent datang paling akhir.',
		ctaLabel: 'Ngobrol 30 menit',
		ctaUrl: BOOK_URL,
	},
	'ai-agents-with-your-team': {
		name: 'AI agent dan tim Anda',
		title: 'Cara Memakai AI Agent Bersama Tim yang Sudah Ada, Anthony Christmantoro',
		description:
			'Banyak adopsi AI gagal karena agent dianggap pengganti orang. Ini cara praktis membagi kerja antara tim Anda dan AI agent.',
		heading: 'Pakai AI agent bersama tim yang sudah Anda punya',
		intro:
			'Banyak proyek AI gagal karena alasan yang sederhana. Agent diperlakukan sebagai pengganti, jadi tim diam-diam menolak memakainya. Yang berhasil memperlakukan agent sebagai rekan kerja baru: tugasnya sempit, serah terimanya jelas.',
	},
	about: {
		name: 'Tentang',
		title: 'Tentang Anthony Christmantoro, Trainer & Konsultan Agentic BPM',
		description:
			'Anak matematika yang kuliah desain, ikut mendirikan agency lead generation, membangun chatagent.so, dan sekarang menjalankan bisnisnya bersama AI agent.',
		heading: 'Tentang saya',
		intro:
			'Saya Anthony, trainer dan konsultan Agentic BPM. Yang saya ajarkan adalah cara kerja yang saya pakai sendiri untuk menjalankan bisnis saya.',
	},
	contact: {
		name: 'Kontak',
		title: 'Kontak Anthony Christmantoro, Trainer & Konsultan Agentic BPM',
		description:
			'Jadwalkan obrolan 30 menit tentang satu proses yang masih bergantung pada Anda. Untuk training tim atau konsultasi Agentic BPM.',
		heading: 'Kontak',
		intro:
			'Obrolan biasanya mulai dari satu pertanyaan: pekerjaan apa yang langsung berhenti kalau Anda tidak ada? Jadwalkan waktu, atau kirim email.',
	},
	stack: {
		name: 'Karya',
		title: 'Karya: sistem dan AI agent yang dibangun Anthony Christmantoro',
		description:
			'Produk, integrasi, dan infrastruktur AI agent yang saya bangun dan jalankan: CRM WhatsApp, atribusi iklan ke revenue, agentic SEO, dan MCP server.',
		heading: 'Sistem yang saya bangun dan jalankan sendiri.',
		intro:
			'Saya tidak hanya mengajar Agentic BPM. Saya memakainya setiap hari: AI agent mengerjakan bagian yang berulang, orang memegang keputusan dan hubungan dengan pelanggan.',
	},
	youtube: {
		name: 'YouTube',
		title: 'YouTube: proses bisnis dan AI agent untuk owner',
		description:
			'Channel YouTube Anthony Christmantoro tentang menjalankan bisnis dengan proses yang rapi dan AI agent, lengkap dengan angka yang sebenarnya.',
		heading: 'Menjalankan bisnis dengan AI agent, dengan angka yang sebenarnya',
		intro:
			'Saya berbagi cara kerjanya, biayanya, dan apa yang rusak di tengah jalan. Untuk owner yang ingin bisnisnya jalan tanpa harus diawasi terus.',
		ctaLabel: 'Subscribe di YouTube',
		ctaUrl: YOUTUBE_URL,
	},
};
