// The notes of one version from CHANGELOG.md, for the GitHub release:  node .github/release-notes.mjs 0.16.0
// CHANGELOG.md breaks its lines at about 120 characters. In a Markdown file that does not show, but a release page keeps
// every line break, so sentences were cut in the middle. Here each paragraph and list item becomes one line.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export function unwrap(markdown) {
  const out = [];
  let code = false;
  for (const line of markdown.replace(/\r/g, '').split('\n')) {
    const fence = /^\s*(```|~~~)/.test(line);
    const last = out.at(-1);
    // A line that starts something of its own: a list item, heading, table, quote, HTML, link definition or code.
    const starts = fence || /^\s*([-*+]\s|\d+[.)]\s|#{1,6}\s|\||>|<|\[[^\]]+\]:\s)/.test(line);
    if (!code && last?.text && !last.alone && line.trim() && !starts) last.text += ` ${line.trim()}`;
    else out.push({ text: line, alone: code || fence || /^\s*(#{1,6}\s|\||<)/.test(line) });
    if (fence) code = !code;
  }
  return out.map((l) => l.text).join('\n');
}

export function notesOf(changelog, version) {
  const lines = changelog.replace(/\r/g, '').split('\n');
  const from = lines.findIndex((l) => l.startsWith(`## [${version}]`));
  if (from < 0) return '';
  const length = lines.slice(from + 1).findIndex((l) => l.startsWith('## [') || /^\[[^\]]+\]:\s/.test(l));
  return unwrap(lines.slice(from + 1, length < 0 ? undefined : from + 1 + length).join('\n')).trim();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const notes = notesOf(fs.readFileSync('CHANGELOG.md', 'utf8'), process.argv[2]);
  if (!notes) { console.error(`CHANGELOG.md has no notes for ${process.argv[2]}`); process.exit(1); }
  console.log(notes);
}
