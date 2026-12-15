// @lat: [[pages#/#Lift calculator]]
/**
 * Lift calculator: sliders and scenario tabs recompute the funnel, and the
 * numbers and bars tween to the new values. The first time the section comes
 * into view, the "after" row starts at the "before" values and grows, so the
 * visitor watches the lift happen. Reduced motion: values update instantly.
 */
import { SCENARIOS, compute, idr, count, pct } from '../lib/lift.js';

const FMT = {
	leads: (v) => String(v),
	meet: (v) => `${v}%`,
	close: (v) => `${v}%`,
	aov: (v) => `Rp ${v} jt`,
	meetLift: (v) => `+${v} poin`,
	aovLift: (v) => `+${v}%`,
};

export function init(reduced) {
	const root = document.querySelector('[data-lift]');
	if (!root) return;

	const inp = (k) => root.querySelector(`[data-in="${k}"]`);
	const out = (k) => root.querySelector(`[data-out="${k}"]`);
	const tabs = Array.from(root.querySelectorAll('.lift-tab'));
	const read = () => Object.fromEntries(Object.keys(FMT).map((k) => [k, Number(inp(k).value)]));

	let shown = compute(read());
	let raf = 0;

	const paint = (v) => {
		out('m1').textContent = count(v.m1);
		out('d1').textContent = count(v.d1);
		out('r1').textContent = idr(v.r1);
		out('m2').textContent = count(v.m2);
		out('d2').textContent = count(v.d2);
		out('r2').textContent = idr(v.r2);
		const max = Math.max(v.r1, v.r2) || 1;
		root.querySelector('[data-bar="r1"]').style.width = `${(v.r1 / max) * 100}%`;
		root.querySelector('[data-bar="r2"]').style.width = `${(v.r2 / max) * 100}%`;
		const delta = v.r2 - v.r1;
		out('delta').textContent = `${delta >= 0 ? '+' : ''}${idr(delta)}`;
		out('pct').textContent = `+${pct(v.r1, v.r2)}%`;
		out('year').textContent = idr(delta * 12);
	};

	const tweenTo = (target, ms) => {
		cancelAnimationFrame(raf);
		if (reduced || ms === 0) { shown = target; paint(target); return; }
		const from = { ...shown };
		const t0 = performance.now();
		const step = (now) => {
			const p = Math.min((now - t0) / ms, 1);
			const e = 1 - Math.pow(1 - p, 3);
			shown = Object.fromEntries(Object.keys(target).map((k) => [k, from[k] + (target[k] - from[k]) * e]));
			paint(shown);
			if (p < 1) raf = requestAnimationFrame(step);
		};
		raf = requestAnimationFrame(step);
	};

	const update = (ms) => {
		const v = read();
		for (const k of Object.keys(FMT)) out(k).textContent = FMT[k](v[k]);
		root.querySelector('[data-f="meet"]').classList.toggle('is-lifted', v.meetLift > 0);
		root.querySelector('[data-f="aov"]').classList.toggle('is-lifted', v.aovLift > 0);
		tweenTo(compute(v), ms);
	};

	const setTabs = (name) => tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.scenario === name)));

	tabs.forEach((t) =>
		t.addEventListener('click', () => {
			const s = SCENARIOS[t.dataset.scenario];
			inp('meetLift').value = s.meetLift;
			inp('aovLift').value = s.aovLift;
			setTabs(t.dataset.scenario);
			// Replay from "before" so each scenario shows its own lift.
			const v = compute(read());
			shown = { ...v, m2: v.m1, d2: v.d1, r2: v.r1 };
			update(900);
		}),
	);

	root.addEventListener('input', (e) => {
		const k = e.target.dataset?.in;
		if (k === 'meetLift' || k === 'aovLift') {
			const v = read();
			const hit = Object.entries(SCENARIOS).find(([, s]) => s.meetLift === v.meetLift && s.aovLift === v.aovLift);
			setTabs(hit ? hit[0] : '');
		}
		update(260);
	});

	if (reduced || !('IntersectionObserver' in window)) return;
	// First view: start "after" at "before" and let it grow.
	const io = new IntersectionObserver((entries) => {
		if (!entries.some((e) => e.isIntersecting)) return;
		io.disconnect();
		const v = compute(read());
		shown = { ...v, m2: v.m1, d2: v.d1, r2: v.r1 };
		paint(shown);
		setTimeout(() => update(1400), 350);
	}, { threshold: 0.35 });
	io.observe(root.querySelector('.lift-out'));
}
