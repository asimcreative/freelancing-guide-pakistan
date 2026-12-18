#!/usr/bin/env node
// Checks the Markdown in this repository. No dependencies: `npm test`.
//
// 1. Required files exist, and every chapter and template is linked from the README.
// 2. Every relative link [text](path) or [text](path#anchor) points to a file or
//    folder that exists, and the #anchor matches a heading in that file
//    (GitHub-style heading slugs). Fenced code blocks and inline code are ignored.
// 3. Every fenced code block is closed.
// 4. Every chapter has a title, an "In this chapter" list that links every
//    "## " section, a "Key takeaways" section and a link back to the README.
// 5. Every template file has a "## Templates" list that links every template
//    (### heading), each template has a code block to copy, and the README
//    badge shows the right template count.
// 6. The payments and taxes chapters contain no percentages or currency amounts,
//    because fees, limits and tax rates change and must be checked at the source.

import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const IGNORED_DIRS = new Set(['node_modules', '.git']);
const CHAPTER_COUNT = 14;

const REQUIRED_FILES = [
  'README.md',
  'CHANGELOG.md',
  'CONTRIBUTING.md',
  'LICENSE',
  'LICENSE-CODE',
  '.gitignore',
  'package.json',
  'templates/proposal-templates.md',
  'templates/email-templates.md',
  'templates/scope-and-estimate-template.md',
];

// Chapters that must not contain numbers that go out of date.
const NO_FIGURES = ['docs/10-receiving-payments.md', 'docs/11-taxes.md'];
const FIGURE_PATTERNS = [
  [/\d+(?:\.\d+)?\s*(?:%|percent\b)/i, 'a percentage'],
  [/(?:\b(?:PKR|Rs\.?|USD|US\$)|\$)\s*\d/i, 'a currency amount'],
  [/\d[\d,.]*\s*(?:PKR|rupees|dollars|USD)\b/i, 'a currency amount'],
];

async function findMarkdown(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) out.push(...(await findMarkdown(join(dir, entry.name))));
    } else if (entry.name.toLowerCase().endsWith('.md')) {
      out.push(join(dir, entry.name));
    }
  }
  return out.sort();
}

/** Blanks out fenced code (keeping line numbers) and collects the code blocks. */
function scan(markdown) {
  const lines = markdown.split('\n');
  const prose = [];
  const blockStarts = [];
  let fence = null;
  lines.forEach((line, i) => {
    const bare = line.replace(/^\s*(>\s?)*/, '');
    const marker = bare.match(/^(```+|~~~+)\s*([\w-]*)\s*$/);
    if (fence) {
      prose.push('');
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2]) fence = null;
      return;
    }
    if (marker) {
      fence = marker[1];
      blockStarts.push(i);
      prose.push('');
      return;
    }
    prose.push(line);
  });
  return { lines, prose, blockStarts, unclosedFence: fence !== null };
}

const stripInlineCode = (line) => line.replace(/(`+)[\s\S]*?\1/g, '');

/** GitHub-style heading slug. */
function slugify(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')
    .replace(/ /g, '-');
}

/** Slug of a heading line's text, as GitHub builds it (before duplicate numbering). */
function headingSlug(text) {
  return slugify(
    text
      .replace(/`([^`]*)`/g, '$1')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\*\*|__/g, ''),
  );
}

/** The #anchors linked from the list under `heading`, up to the next "## " heading. */
function listAnchors(prose, heading) {
  const start = prose.indexOf(heading);
  const anchors = new Set();
  if (start === -1) return anchors;
  for (let i = start + 1; i < prose.length && !/^## /.test(prose[i]); i += 1) {
    for (const match of prose[i].matchAll(/\]\(#([^)\s]+)\)/g)) anchors.add(decodeURIComponent(match[1]).toLowerCase());
  }
  return anchors;
}

function headingSlugs(markdown) {
  const slugs = new Set();
  const seen = new Map();
  for (const line of scan(markdown).prose) {
    const match = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/);
    if (!match) continue;
    const base = headingSlug(match[1]);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    slugs.add(count === 0 ? base : `${base}-${count}`);
  }
  return slugs;
}

const problems = [];
const toRel = (file) => relative(root, file).replaceAll('\\', '/');

// 1. Required files and README links
for (const file of REQUIRED_FILES) {
  const info = await stat(join(root, file)).catch(() => null);
  if (!info || !info.isFile()) problems.push(`missing required file: ${file}`);
}

const files = await findMarkdown(root);
const sources = new Map();
for (const file of files) sources.set(file, (await readFile(file, 'utf8')).replace(/\r\n/g, '\n'));

const chapters = files.filter((file) => /^docs\/\d{2}-.+\.md$/.test(toRel(file)));
const templates = files.filter((file) => toRel(file).startsWith('templates/'));
if (chapters.length !== CHAPTER_COUNT) problems.push(`expected ${CHAPTER_COUNT} chapters in docs/, found ${chapters.length}`);

const readme = sources.get(join(root, 'README.md')) ?? '';
for (const file of [...chapters, ...templates]) {
  const rel = toRel(file);
  if (!readme.includes(`](${rel})`)) problems.push(`README.md does not link to ${rel}`);
}

const slugCache = new Map();
async function slugsFor(file) {
  if (!slugCache.has(file)) {
    const source = sources.get(file) ?? (await readFile(file, 'utf8')).replace(/\r\n/g, '\n');
    slugCache.set(file, headingSlugs(source));
  }
  return slugCache.get(file);
}

// 2 and 3. Links, anchors and fences
let linkCount = 0;
for (const file of files) {
  const rel = toRel(file);
  const { prose, unclosedFence } = scan(sources.get(file));
  if (unclosedFence) problems.push(`${rel}: a fenced code block is never closed`);

  const linkRe = /!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
  for (let i = 0; i < prose.length; i += 1) {
    for (const match of stripInlineCode(prose[i]).matchAll(linkRe)) {
      const target = match[1];
      if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('//')) continue;
      linkCount += 1;
      const [pathPart, anchor] = target.split('#');
      const targetFile = pathPart ? resolve(dirname(file), decodeURIComponent(pathPart)) : file;
      const info = await stat(targetFile).catch(() => null);
      if (!info) {
        problems.push(`${rel}:${i + 1}: broken link "${target}" (not found)`);
        continue;
      }
      if (anchor !== undefined && info.isFile() && targetFile.toLowerCase().endsWith('.md')) {
        const slugs = await slugsFor(targetFile);
        if (!slugs.has(decodeURIComponent(anchor).toLowerCase())) {
          problems.push(`${rel}:${i + 1}: broken anchor "#${anchor}" in "${target}"`);
        }
      }
    }
  }
}

// 4. Chapter structure
const chapterStats = [];
for (const file of chapters) {
  const rel = toRel(file);
  const { prose } = scan(sources.get(file));
  if (!/^# \S/.test(prose[0] ?? '')) problems.push(`${rel}: first line must be a "# " title`);
  if (!prose.includes('## In this chapter')) problems.push(`${rel}: no "## In this chapter" list`);
  if (!prose.includes('## Key takeaways')) problems.push(`${rel}: no "## Key takeaways" section`);
  if (!prose.some((line) => line.includes('](../README.md#table-of-contents)'))) problems.push(`${rel}: no link back to the README`);
  const listed = listAnchors(prose, '## In this chapter');
  prose.forEach((line, i) => {
    if (/^## /.test(line) && line !== '## In this chapter' && !listed.has(headingSlug(line.slice(3)))) {
      problems.push(`${rel}:${i + 1}: section "${line.slice(3)}" is missing from the "In this chapter" list`);
    }
  });
  const sections = prose.filter((line) => /^## /.test(line) && line !== '## In this chapter').length;
  const words = prose.join(' ').split(/\s+/).filter(Boolean).length;
  chapterStats.push([rel, sections, words]);
}

// 5. Templates
let templateTotal = 0;
const templateStats = [];
for (const file of templates) {
  const rel = toRel(file);
  const { lines, prose, blockStarts } = scan(sources.get(file));
  if (!prose.includes('## Templates')) problems.push(`${rel}: no "## Templates" list`);
  const headings = [];
  prose.forEach((line, i) => {
    if (/^### \S/.test(line)) headings.push(i);
  });
  const listed = listAnchors(prose, '## Templates');
  headings.forEach((start, index) => {
    if (!listed.has(headingSlug(prose[start].slice(4)))) {
      problems.push(`${rel}:${start + 1}: template "${prose[start].slice(4)}" is missing from the "## Templates" list`);
    }
    const end = index + 1 < headings.length ? headings[index + 1] : lines.length;
    if (!blockStarts.some((b) => b > start && b < end)) {
      problems.push(`${rel}:${start + 1}: template "${prose[start].slice(4)}" has no code block`);
    }
  });
  templateTotal += headings.length;
  templateStats.push([rel, headings.length]);
}
const badge = readme.match(/templates-(\d+)-/);
if (!badge) problems.push('README.md: template count badge not found');
else if (Number(badge[1]) !== templateTotal) problems.push(`README.md: badge says ${badge[1]} templates, found ${templateTotal}`);

// 6. No out-of-date figures in payments and taxes chapters
for (const relPath of NO_FIGURES) {
  const source = sources.get(join(root, relPath));
  if (!source) continue;
  source.split('\n').forEach((line, i) => {
    for (const [pattern, what] of FIGURE_PATTERNS) {
      if (pattern.test(line)) problems.push(`${relPath}:${i + 1}: contains ${what}; describe options without quoting figures`);
    }
  });
}

console.log('Chapters (sections, words):');
for (const [rel, sections, words] of chapterStats) console.log(`  ${String(sections).padStart(3)} ${String(words).padStart(6)}  ${rel}`);
console.log('Templates:');
for (const [rel, count] of templateStats) console.log(`  ${String(count).padStart(3)}  ${rel}`);
console.log(`  ${String(templateTotal).padStart(3)}  total\n`);
console.log(`Checked ${files.length} Markdown files and ${linkCount} relative links.`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const problem of problems) console.log(`  - ${problem}`);
  process.exit(1);
}
console.log('All links resolve, every chapter and template is complete, and no fee or tax figures were found.');
