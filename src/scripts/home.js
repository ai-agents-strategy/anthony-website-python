// @lat: [[pages#/#Homepage motion]]
// Homepage behaviour, one module per section. Each takes the reduced-motion
// flag and leaves the static markup alone when it is set.
import { init as session } from './session.js';
import { init as flow } from './flow.js';
import { init as lift } from './lift.js';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

session(reduced);
reveal(reduced);
flow(reduced);
lift(reduced);

/** Adds .is-in to [data-reveal] blocks the first time they scroll into view; [data-stagger] children get --i. */
function reveal(reduced) {
	const els = document.querySelectorAll('[data-reveal]');
	if (reduced || !els.length || !('IntersectionObserver' in window)) return;
	document.querySelectorAll('[data-stagger]').forEach((list) => {
		Array.from(list.children).forEach((c, i) => c.style.setProperty('--i', String(i)));
	});
	const io = new IntersectionObserver((entries) => {
		entries.forEach((e) => {
			if (!e.isIntersecting) return;
			e.target.classList.add('is-in');
			io.unobserve(e.target);
		});
	}, { threshold: 0.15 });
	els.forEach((el) => { el.classList.add('will-reveal'); io.observe(el); });
}
