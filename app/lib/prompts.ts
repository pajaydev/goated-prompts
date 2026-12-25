import md from '../../prompts.md?raw';
import { STAGE_ICON } from './stages';

export type Variant = {
  id: string;
  author: string;
  source: string;
  why: string;
  excerpt: boolean;
  text: string;
};

export type UseCase = {
  slug: string;
  title: string;
  stage: string;
  when: string;
  variants: Variant[];
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Parses prompts.md. The format is described at the top of that file. */
export function parse(source: string): UseCase[] {
  const cases: UseCase[] = [];
  let u: UseCase | null = null;
  let v: Variant | null = null;
  let fence: string | null = null;
  let buf: string[] = [];

  for (const line of source.split('\n')) {
    if (fence) {
      if (line.trim() === fence) {
        if (v) v.text = buf.join('\n').trim();
        fence = null;
        buf = [];
      } else {
        buf.push(line);
      }
      continue;
    }

    let m: RegExpMatchArray | null;
    if ((m = line.match(/^(`{3,})prompt\s*$/))) {
      fence = m[1];
    } else if ((m = line.match(/^## (.+)$/))) {
      u = { slug: slugify(m[1]), title: m[1].trim(), stage: '', when: '', variants: [] };
      v = null;
      cases.push(u);
    } else if (u && (m = line.match(/^### @?(\S+)/))) {
      v = { id: `${u.slug}/${m[1]}`, author: m[1], source: '', why: '', excerpt: false, text: '' };
      u.variants.push(v);
    } else if (u && (m = line.match(/^(stage|when|source|why|excerpt):\s*(.+)$/))) {
      const value = m[2].trim();
      if (m[1] === 'excerpt') {
        if (v) v.excerpt = value === 'true';
      } else if (v && (m[1] === 'source' || m[1] === 'why')) {
        v[m[1]] = value;
      } else if (!v && (m[1] === 'stage' || m[1] === 'when')) {
        u[m[1]] = value;
      }
    }
  }

  return cases;
}

/** Lists what a contributor needs to fix in prompts.md. Empty when the file is fine. */
export function validate(cases: UseCase[]): string[] {
  const problems: string[] = [];
  const slugs = new Set<string>();

  for (const c of cases) {
    const at = `"${c.title}"`;
    if (slugs.has(c.slug)) problems.push(`${at}: another use case already has this title`);
    slugs.add(c.slug);
    if (!(c.stage in STAGE_ICON)) {
      problems.push(`${at}: "stage:" must be one of ${Object.keys(STAGE_ICON).join(', ')} (got "${c.stage}")`);
    }
    if (!c.when) problems.push(`${at}: missing "when:"`);
    if (!c.variants.length) problems.push(`${at}: needs at least one "### @author" block`);

    const authors = new Set<string>();
    for (const v of c.variants) {
      const who = `${at} by @${v.author}`;
      if (authors.has(v.author)) problems.push(`${who}: this author is listed twice`);
      authors.add(v.author);
      if (!/^https:\/\//.test(v.source)) problems.push(`${who}: "source:" must be an https link`);
      if (!v.why) problems.push(`${who}: missing "why:"`);
      if (!v.text) problems.push(`${who}: missing the prompt block, or it is not closed`);
    }
  }

  return problems;
}

// A mistake in prompts.md fails the build with a message that says what to fix,
// so a pull request cannot publish a broken or uncredited prompt.
const parsed = parse(md);
const problems = validate(parsed);
if (problems.length) {
  throw new Error(`prompts.md has ${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
}

export const cases = parsed;
