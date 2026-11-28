// @lat: [[pages#/#Homepage motion]]
/**
 * Funnel run: plays one sample lead from impression to paid invoice as a GSAP
 * timeline (pattern borrowed from pSEO.bot's "From query to proof").
 *
 * - GSAP loads only when the section nears the viewport.
 * - Step states (running / done) and the ad_id → invoice line are derived from
 *   the playhead, so a jump renders correctly.
 * - Clicking a step jumps to it and pauses; replay restarts. Off screen pauses.
 * - Reduced motion or no JS: the markup shows the finished run.
 */
export function init(reduced) {
	const root = document.querySelector('[data-flow]');
	if (!root || reduced || !('IntersectionObserver' in window)) return;
	let started = false;
	const near = new IntersectionObserver((entries) => {
		if (started || !entries.some((e) => e.isIntersecting)) return;
		started = true;
		near.disconnect();
		import('gsap').then(({ gsap }) => run(root, gsap));
	}, { rootMargin: '0px 0px -25% 0px' });
	near.observe(root.querySelector('.funnel'));
}

function run(root, gsap) {
	const steps = Array.from(root.querySelectorAll('.funnel dl > div'));
	const fill = root.querySelector('.trace .fill');
	const log = root.querySelector('.run-log');
	const replay = root.querySelector('.run-replay');
	const n = steps.length;
	const D = 1.5;
	const state = { p: 0 };
	let lastLog = -1;
	let manual = false;

	const setLog = (k) => {
		if (k === lastLog) return;
		lastLog = k;
		const s = steps[k];
		log.textContent = `[${k + 1}/${n}] ${s.querySelector('dt').textContent}  ${s.dataset.log}`;
		log.classList.remove('is-new');
		void log.offsetWidth;
		log.classList.add('is-new');
	};

	const render = () => {
		const i = Math.min(Math.floor(state.p), n);
		steps.forEach((s, k) => {
			s.classList.toggle('is-done', k < i);
			s.classList.toggle('is-running', k === i);
		});
		fill.style.transform = `scaleX(${state.p / n})`;
		setLog(Math.min(i, n - 1));
	};

	const tl = gsap.timeline({ paused: true, onUpdate: render, onComplete: () => root.classList.add('is-done') });
	tl.to(state, { p: n, duration: n * D, ease: 'none' });

	root.classList.add('is-live');
	render();
	tl.play();

	steps.forEach((s, k) => {
		s.setAttribute('role', 'button');
		s.setAttribute('tabindex', '0');
		const jump = () => {
			manual = true;
			tl.pause();
			tl.progress((k + 1) / n);
			render();
			steps[k].classList.add('is-running');
			lastLog = -1;
			setLog(k);
		};
		s.addEventListener('click', jump);
		s.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); jump(); } });
	});

	replay.addEventListener('click', () => {
		manual = false;
		root.classList.remove('is-done');
		lastLog = -1;
		tl.restart();
	});

	new IntersectionObserver((entries) => {
		if (manual || tl.progress() === 1) return;
		entries[0].isIntersecting ? tl.resume() : tl.pause();
	}).observe(root);
}
