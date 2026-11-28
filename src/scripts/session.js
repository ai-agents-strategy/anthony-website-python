// @lat: [[pages#/#Homepage motion]]
/**
 * Hero session: types each command character by character, then prints its
 * output lines. Every character already sits in the layout (only its
 * visibility changes), so typing causes no layout shift. The inline script in
 * index.astro adds .js-motion (and a .motion-done failsafe after 9 s); without
 * JS or with reduced motion the full session shows at once. Click to skip.
 */
export function init(reduced) {
	const html = document.documentElement;
	const pre = document.querySelector('.session pre');
	if (!pre || reduced || !html.classList.contains('js-motion')) { html.classList.add('motion-done'); return; }

	const lines = Array.from(pre.querySelectorAll('.ln'));
	lines.filter((l) => l.classList.contains('cmd')).forEach(split);

	const timers = [];
	let t = 300;
	const at = (ms, fn) => timers.push(setTimeout(fn, ms));

	for (const l of lines) {
		at(t, () => l.classList.add('is-shown'));
		if (l.classList.contains('cmd')) {
			for (const c of l.querySelectorAll('.ch')) { t += 22 + Math.random() * 18; at(t, () => c.classList.add('on')); }
			t += 220;
		} else {
			t += 150;
		}
		if (l.nextElementSibling?.classList.contains('cmd')) t += 320;
	}
	at(t, () => html.classList.add('motion-done'));

	pre.closest('.session').addEventListener('click', () => {
		timers.forEach(clearTimeout);
		html.classList.add('motion-done');
	}, { once: true });
}

/** Wraps every typed character (not the prompt) in a .ch span. */
function split(line) {
	const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
	const nodes = [];
	while (walker.nextNode()) if (!walker.currentNode.parentElement.closest('.prompt')) nodes.push(walker.currentNode);
	for (const n of nodes) {
		const frag = document.createDocumentFragment();
		for (const ch of n.textContent) {
			const s = document.createElement('span');
			s.className = 'ch';
			s.textContent = ch;
			frag.append(s);
		}
		n.replaceWith(frag);
	}
}
