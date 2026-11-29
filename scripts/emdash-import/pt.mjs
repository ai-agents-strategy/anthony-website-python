// Markdown body -> Portable Text, shared by import.mjs and the fidelity check (WEB-823/824).
//
// EmDash's markdownToPortableText does most of the work. Three fixes on top:
// - Hard line breaks: the blog renders markdown with `breaks: true`, so a single newline
//   inside a paragraph is a <br> (FAQ answers under a bold question, address lines).
//   The converter joins those lines with a space. With `hardBreaks`, each such newline is
//   marked before the conversion and becomes "\n" in the span text, which
//   portableTextToMarkdown writes back as a hard break. Guides render without `breaks`,
//   so they leave it off.
// - A thematic break (`---`) becomes a `break` block (rendered as <hr>).
// - A line holding only <br> tags is dropped (it only added spacing on the old site).
import { Lexer } from 'marked';
import { markdownToPortableText } from 'emdash/client';

const MARK = '';

/** The markdown with every soft line break inside a paragraph marked. */
function markHardBreaks(markdown) {
  const tokens = new Lexer({ gfm: true, breaks: true }).lex(markdown);
  // The mark goes after the newline: before it, it would stop a closing `**` from closing.
  const mark = (raw) => raw.replace(/\n(?=[^\n])/g, (m, offset, s) => (offset < s.trimEnd().length ? `\n${MARK}` : m));
  const walk = (list) =>
    list
      .map((t) => {
        if (t.type === 'paragraph') {
          const body = t.raw.trimEnd();
          return mark(body) + t.raw.slice(body.length);
        }
        if (t.type === 'list') {
          return t.items
            .map((item) => {
              // Only the item's own text lines, never the marker line of a nested list.
              const lines = item.raw.split('\n');
              let out = lines[0];
              for (let i = 1; i < lines.length; i++) {
                const prev = lines[i - 1];
                const cur = lines[i];
                const plain = (l) => l.trim() && !/^\s*([-*+]|\d+[.)])\s/.test(l);
                out += (plain(prev) || i === 1) && plain(cur) && prev.trim() ? `\n${cur.replace(/^(\s*)/, `$1${MARK}`)}` : `\n${cur}`;
              }
              return out;
            })
            .join('');
        }
        if (t.type === 'blockquote') {
          // `> a` directly followed by `> b` is one paragraph with a line break.
          const lines = t.raw.split('\n');
          const quoted = (l) => /^>[ \t]*\S/.test(l);
          return lines
            .map((l, i) => (i > 0 && quoted(l) && quoted(lines[i - 1]) ? l.replace(/^>([ \t]*)/, `>$1${MARK}`) : l))
            .join('\n');
        }
        return t.raw;
      })
      .join('');
  return walk(tokens);
}

/**
 * The few inline HTML tags in the old posts, as markdown (the converter would keep them
 * as escaped text): a link becomes a markdown link, and <br> runs at the end of a line
 * (spacing only) are dropped.
 */
const inlineHtml = (markdown) =>
  markdown
    .replace(/<a\s+href="([^"]+)"[^>]*>(.*?)<\/a>/g, '[$2]($1)')
    .replace(/^[ \t]*(<br\s*\/?>[ \t]*)+$/gm, '')
    .replace(/([^\s>])[ \t]*(<br\s*\/?>[ \t]*)+$/gm, '$1')
    // A lone `-` line (a list item with no text) only drew an empty bullet.
    .replace(/^[ \t]*[-*+][ \t]*$/gm, '');

let breakKey = 0;

export function toPortableText(markdown, { hardBreaks = true } = {}) {
  const clean = inlineHtml(markdown ?? '');
  const source = hardBreaks ? markHardBreaks(clean) : clean;
  const out = [];
  for (const b of markdownToPortableText(source)) {
    if (b._type === 'block') {
      for (const c of b.children ?? []) {
        if (typeof c.text === 'string' && c.text.includes(MARK)) c.text = c.text.replace(new RegExp(` ?${MARK}`, 'g'), '\n');
      }
      // A mark at the very end of a block (before a list or heading) is not a break.
      const last = b.children?.[b.children.length - 1];
      if (last && typeof last.text === 'string') last.text = last.text.replace(/\n+$/, '');
      if (!b.listItem) {
        const text = (b.children ?? []).map((c) => c.text ?? '').join('');
        if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(text)) {
          out.push({ _type: 'break', _key: `hr${(breakKey++).toString(36)}`, style: 'line' });
          continue;
        }
        if (/^\s*(<br\s*\/?>\s*)+$/i.test(text)) continue;
      }
    }
    out.push(b);
  }
  return out;
}
