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
		title: 'Anthony Christmantoro, Trainer & Konsultan Proses Sales dan AI Agent',
		description:
			'Lead masuk terus, tapi closing tidak ikut naik? Saya bantu owner merapikan proses sales di WhatsApp dulu, baru memasang AI agent di bagian yang tepat.',
		heading: 'Sales jalan tanpa semua harus kamu kejar.',
		intro: 'Lead sudah masuk, tapi banyak yang hilang sebelum closing. Saya Anthony. Saya bantu owner merapikan proses sales dulu, baru memasang AI agent di bagian yang tepat.',
		ctaLabel: 'Ngobrol 30 menit',
		ctaUrl: BOOK_URL,
	},
	'what-we-do': {
		name: 'Layanan',
		title: 'Training & Konsultasi Proses Sales dengan AI Agent, Anthony Christmantoro',
		description:
			'Training untuk owner dan tim sales, serta konsultasi untuk merapikan proses sales dari chat masuk sampai closing. Prosesnya dulu, AI agent belakangan.',
		heading: 'Rapikan proses sales kamu, dari chat masuk sampai closing.',
		intro: 'Saya melatih owner dan tim sales menemukan di mana lead hilang, lalu memperbaiki prosesnya. AI agent baru dipasang setelah prosesnya jelas.',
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
		title: 'Tentang Anthony Christmantoro, Trainer & Konsultan Proses Sales',
		description:
			'Anak matematika yang kuliah desain, pernah kehilangan deal karena telat follow-up, lalu membangun chatagent.so dan mengajarkan cara merapikan proses sales.',
		heading: 'Saya pernah kehilangan deal karena telat follow-up.',
		intro:
			'Saya Anthony, trainer dan konsultan Agentic BPM. Sekarang saya fokus ke satu proses yang paling cepat terasa di rekening: sales.',
	},
	contact: {
		name: 'Kontak',
		title: 'Kontak Anthony Christmantoro, Trainer & Konsultan Proses Sales',
		description:
			'Jadwalkan obrolan 30 menit tentang proses sales kamu. Untuk training tim sales atau konsultasi dari chat masuk sampai closing.',
		heading: 'Ceritakan di mana lead kamu hilang.',
		intro:
			'Belum tahu jawabannya? Tidak apa-apa. Justru itu yang kita cari bersama. Pilih waktu ngobrol, atau kirim email.',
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
