// @lat: [[pages#/#Lift calculator]]
// Funnel math for the homepage lift calculator, shared by the server render
// (index.astro) and the browser script (src/scripts/lift.js) so both show
// the same numbers.

export const DEFAULTS = { leads: 300, meet: 10, close: 25, aov: 15, meetLift: 5, aovLift: 20 };

export const SCENARIOS = {
	meeting: { meetLift: 5, aovLift: 0 },
	aov: { meetLift: 0, aovLift: 20 },
	both: { meetLift: 5, aovLift: 20 },
};

/** leads × meeting rate × close rate × order value, before and after the lifts. aov is in IDR millions. */
export function compute({ leads, meet, close, aov, meetLift, aovLift }) {
	const m1 = (leads * meet) / 100;
	const d1 = (m1 * close) / 100;
	const r1 = d1 * aov * 1e6;
	const m2 = (leads * Math.min(meet + meetLift, 100)) / 100;
	const d2 = (m2 * close) / 100;
	const r2 = d2 * aov * (1 + aovLift / 100) * 1e6;
	return { m1, d1, r1, m2, d2, r2 };
}

export function idr(v) {
	const sign = v < 0 ? '-' : '';
	const a = Math.abs(v);
	if (a >= 1e9) return `${sign}Rp ${(a / 1e9).toFixed(2).replace(/\.?0+$/, '').replace('.', ',')} M`;
	if (a >= 1e6) return `${sign}Rp ${(a / 1e6).toFixed(1).replace(/\.0$/, '').replace('.', ',')} jt`;
	return `${sign}Rp ${Math.round(a / 1e3)} rb`;
}

export function count(v) {
	return v < 100 ? v.toFixed(1).replace(/\.0$/, '').replace('.', ',') : Math.round(v).toLocaleString('id-ID');
}

export function pct(r1, r2) {
	return r1 > 0 ? Math.round((r2 / r1 - 1) * 100) : 0;
}
