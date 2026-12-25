// Browser side of the page: filters, cards, and the prompt popup.
// The prompts arrive as JSON that the build wrote into the page from prompts.md.

import { STAGE_ICON } from '../lib/stages';

const VAR_RE = /\{\{(.+?)\}\}/g;

const $ = (id) => document.getElementById(id);
const CASES = JSON.parse($('data').textContent);
const BASE = $('app').dataset.base;
const SITE_NAME = $('app').dataset.name;
const state = { q: '', stage: '', author: '', open: null, variant: {}, vars: {} };
// True while the open popup was reached by a click on this page, so closing it can step back in history.
let pushed = false;

function el(tag, props, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (k === 'class') n.className = v || '';
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) n.append(kid);
  return n;
}
const fill = (v) => v.text.replace(VAR_RE, (m, k) => state.vars[v.id + ':' + k] || m);
const current = (u) => u.variants.find((v) => v.id === state.variant[u.slug]) || u.variants[0];
// prompts.md is edited by contributors, so only link to plain https URLs.
const safeUrl = (s) => (/^https:\/\//.test(s) ? s : null);
// A bare x.com/name link is the author's profile, not the post the prompt came from.
const isProfile = (s) => /^https:\/\/(x|twitter)\.com\/[^/]+\/?$/.test(s);
const blanks = (v) => [...new Set([...v.text.matchAll(VAR_RE)].map((m) => m[1]))].filter((k) => !state.vars[v.id + ':' + k]);
const copyPrompt = (v) => {
  const left = blanks(v);
  copyText(fill(v), left.length ? 'Copied. Still to fill in: ' + left.join(', ') : 'Copied');
};
// The prompt with its {{blanks}} marked, so it is clear what to fill in and where it went.
const marked = (v) =>
  v.text.split(VAR_RE).map((part, i) => {
    if (i % 2 === 0) return part;
    const value = state.vars[v.id + ':' + part];
    return el('mark', { class: value ? 'filled' : null }, value || `{{${part}}}`);
  });
const label = (stage) => (STAGE_ICON[stage] ? STAGE_ICON[stage] + ' ' : '') + stage;
const urlFor = (u, v) => `${BASE}/${u.slug}/` + (u.variants.length > 1 ? '#' + encodeURIComponent(v.author) : '');

function face(author) {
  const h = [...author].reduce((a, c) => a + c.charCodeAt(0) * 7, 0) % 360;
  return el('span', { class: 'avatar', style: `background:hsl(${h} 45% 22%);color:hsl(${h} 80% 78%)` }, author[0].toUpperCase());
}
function toast(msg) {
  document.querySelector('.toast')?.remove();
  const t = el('div', { class: 'toast' }, msg);
  document.body.append(t);
  setTimeout(() => t.remove(), 1600);
}
async function copyText(text, msg) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    const t = el('textarea', { style: 'position:fixed;opacity:0' });
    t.value = text;
    document.body.append(t);
    t.select();
    ok = document.execCommand('copy');
    t.remove();
  }
  toast(ok ? msg || 'Copied' : 'Copy failed. Select the text and copy it manually.');
}

function visible() {
  const q = state.q.toLowerCase().trim();
  const authorQ = q.startsWith('@') ? q.slice(1) : null;
  return CASES.map((u) => ({
    u,
    vs: u.variants.filter(
      (v) => (authorQ === null || v.author.toLowerCase().startsWith(authorQ)) && (!state.author || v.author === state.author),
    ),
  })).filter(
    ({ u, vs }) =>
      vs.length &&
      (!state.stage || u.stage === state.stage) &&
      (authorQ !== null ||
        !q ||
        [u.title, u.when, u.stage, ...vs.flatMap((v) => [v.text, v.author, v.why])].join(' ').toLowerCase().includes(q)),
  );
}

function renderFilters() {
  const count = CASES.reduce((m, u) => ((m[u.stage] = (m[u.stage] || 0) + 1), m), {});
  const stages = [...Object.keys(STAGE_ICON).filter((s) => count[s]), ...Object.keys(count).filter((s) => !STAGE_ICON[s])];
  $('stages').replaceChildren(
    el('button', { class: 'stage' + (state.stage ? '' : ' on'), 'aria-pressed': String(!state.stage), onclick: () => set({ stage: '' }) }, 'All', el('small', {}, CASES.length)),
    ...stages.map((s) =>
      el('button', { class: 'stage' + (state.stage === s ? ' on' : ''), 'aria-pressed': String(state.stage === s), onclick: () => set({ stage: s }) }, label(s), el('small', {}, count[s])),
    ),
  );
  const authors = [...new Set(CASES.flatMap((u) => u.variants.map((v) => v.author)))];
  $('authors').replaceChildren(
    el('span', { class: 'hint' }, 'By'),
    ...authors.map((a) =>
      el('button', { class: 'tab' + (state.author === a ? ' on' : ''), 'aria-pressed': String(state.author === a), onclick: () => set({ author: state.author === a ? '' : a }) }, face(a), '@' + a),
    ),
  );
}

function renderGrid() {
  const list = visible();
  if (!list.length)
    return $('grid').replaceChildren(
      el('div', { class: 'empty' }, el('p', {}, 'No prompts match.'),
        el('button', { class: 'btn', onclick: () => { $('q').value = ''; set({ q: '', stage: '', author: '' }); $('q').focus(); } }, 'Clear filters')),
    );
  $('grid').replaceChildren(
    el(
      'div',
      { class: 'grid' },
      list.map(({ u, vs }) => {
        const first = vs[0];
        const authors = vs.map((v) => v.author);
        return el(
          'div',
          { class: 'card', onclick: (e) => {
            // Let the browser handle "open in new tab" on the title link.
            if (e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            openCase(u.slug);
          } },
          el('div', { class: 'row' }, el('span', { class: 'pill' }, label(u.stage)),
            u.variants.length > 1 && el('span', { class: 'badge' }, u.variants.length + ' versions')),
          el('h3', {}, el('a', { href: urlFor(u, first), 'data-slug': u.slug }, u.title)),
          el('p', { class: 'when' }, u.when),
          el('div', { class: 'preview' }, el('span', {}, first.text)),
          el('div', { class: 'row foot' },
            el('div', { class: 'faces' }, el('span', { class: 'stack' }, authors.map(face)),
              '@' + authors[0] + (authors.length > 1 ? ' +' + (authors.length - 1) : '')),
            first.excerpt
              ? el('span', { class: 'badge' }, 'excerpt')
              : el('button', { class: 'copy', onclick: (e) => {
                  e.stopPropagation();
                  if (!blanks(first).length) return copyPrompt(first);
                  state.variant[u.slug] = first.id;
                  openCase(u.slug);
                  document.querySelector('.popup .var')?.focus();
                } }, blanks(first).length ? 'Fill in' : 'Copy')),
        );
      }),
    ),
  );
}

function renderPopup(entering) {
  const u = CASES.find((u) => u.slug === state.open);
  document.body.style.overflow = u ? 'hidden' : '';
  // Keeps Tab and screen readers inside the popup while it is open.
  $('app').inert = !!u;
  document.title = u ? `${u.title} · ${SITE_NAME}` : SITE_NAME;
  if (!u) return $('popup-root').replaceChildren();

  const cur = current(u);
  const vars = [...new Set([...cur.text.matchAll(VAR_RE)].map((m) => m[1]))];
  const src = safeUrl(cur.source);
  const enter = entering ? ' enter' : '';
  const pre = el('pre', { class: 'prompt' }, marked(cur));
  const pick = (v) => {
    state.variant[u.slug] = v.id;
    history.replaceState(null, '', urlFor(u, v));
    renderPopup();
    document.querySelector('.popup .tab.on')?.focus();
  };

  $('popup-root').replaceChildren(
    el('div', { class: 'popup-bg' + enter, onclick: closeCase }),
    el('aside', { class: 'popup' + enter, role: 'dialog', 'aria-modal': 'true', 'aria-label': u.title },
      el('div', { class: 'head' },
        el('div', {}, el('span', { class: 'pill' }, label(u.stage)), el('h2', {}, u.title), el('div', { class: 'when' }, u.when)),
        el('button', { class: 'close', 'aria-label': 'Close', onclick: closeCase }, '×')),
      el('div', { class: 'body' },
        u.variants.length > 1 && el('div', { class: 'tabs' }, u.variants.map((v) =>
          el('button', { class: 'tab' + (v === cur ? ' on' : ''), 'aria-pressed': String(v === cur), onclick: () => pick(v) }, face(v.author), '@' + v.author))),
        el('div', { class: 'credit' }, face(cur.author), '@' + cur.author,
          src && [' · ', el('a', { href: src, target: '_blank', rel: 'noopener' }, (isProfile(src) ? 'profile on X' : 'original post') + ' ↗')]),
        cur.why && el('p', { class: 'why' }, cur.why),
        cur.excerpt && el('div', { class: 'notice' }, 'This is an excerpt. ',
          src && el('a', { href: src, target: '_blank', rel: 'noopener' },
            isProfile(src) ? 'Find the original from @' + cur.author + ' ↗' : 'Read the full prompt at the source ↗')),
        vars.length > 0 && el('div', { class: 'vars' }, el('span', { class: 'hint' }, 'Fill in:'),
          vars.map((k) => el('input', { class: 'var', placeholder: k, 'aria-label': k, value: state.vars[cur.id + ':' + k] || '',
            oninput: (e) => { state.vars[cur.id + ':' + k] = e.target.value; pre.replaceChildren(...marked(cur)); } }))),
        pre,
        el('div', { class: 'stats' }, cur.text.split(/\s+/).length + ' words')),
      el('div', { class: 'foot' },
        el('button', { class: 'copy big', id: 'copy', disabled: cur.excerpt ? '' : null, onclick: () => copyPrompt(cur) }, 'Copy prompt'),
        el('button', { class: 'btn big', disabled: cur.excerpt ? '' : null,
          onclick: () => copyText(`---\ndescription: ${JSON.stringify(u.when)}\n---\n\n${fill(cur)}\n`, 'Copied. Save as .claude/commands/' + u.slug + '.md') }, 'Copy as /command'),
        el('button', { class: 'btn big', onclick: () => copyText(location.href, 'Link copied') }, 'Share link'),
        el('span', { class: 'spacer' }),
        el('span', { class: 'hint keys' }, u.variants.length > 1 ? '← → versions · C copy · Esc close' : 'C copy · Esc close'))),
  );
}

function set(patch) {
  Object.assign(state, patch);
  renderFilters();
  renderGrid();
}
function openCase(slug) {
  const u = CASES.find((u) => u.slug === slug);
  // With an author filter on, open on that author's version.
  const v = state.author && u.variants.find((v) => v.author === state.author);
  if (v) state.variant[slug] = v.id;
  state.open = slug;
  history.pushState(null, '', urlFor(u, current(u)));
  pushed = true;
  renderPopup(true);
  // Focus Copy so Enter copies straight away.
  (document.querySelector('#copy:not(:disabled)') || document.querySelector('.popup .close'))?.focus();
}
function closeCase() {
  // Stepping back keeps one history entry per popup, so Back never reopens a closed one.
  if (pushed) return history.back();
  const was = state.open;
  state.open = null;
  history.replaceState(null, '', BASE + '/');
  renderPopup();
  returnFocus(was);
}
/** After closing, puts keyboard focus back on the card the popup came from. */
function returnFocus(slug) {
  if (!state.open && slug) document.querySelector(`.card a[data-slug="${slug}"]`)?.focus({ preventScroll: true });
}
// Each use case has its own page (/cleanup-pass/), so the address decides what is open.
function readLocation() {
  const slug = location.pathname.slice(BASE.length).replace(/^\/|\/$/g, '');
  const u = CASES.find((u) => u.slug === slug);
  state.open = u ? u.slug : null;
  const v = u?.variants.find((v) => v.author === decodeURIComponent(location.hash.slice(1)));
  if (v) state.variant[u.slug] = v.id;
}

$('q').addEventListener('input', (e) => {
  state.q = e.target.value;
  renderGrid();
});
window.addEventListener('popstate', () => {
  pushed = false;
  const was = state.open;
  readLocation();
  renderPopup();
  returnFocus(was);
});
document.addEventListener('keydown', (e) => {
  const inInput = document.activeElement?.tagName === 'INPUT';
  if (state.open) {
    if (e.key === 'Escape') return closeCase();
    if (inInput || e.metaKey || e.ctrlKey) return;
    const u = CASES.find((u) => u.slug === state.open);
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && u.variants.length > 1) {
      const i = u.variants.indexOf(current(u));
      const n = u.variants.length;
      const next = u.variants[(i + (e.key === 'ArrowRight' ? 1 : -1) + n) % n];
      state.variant[u.slug] = next.id;
      history.replaceState(null, '', urlFor(u, next));
      renderPopup();
    } else if (e.key === 'c') $('copy')?.click();
    return;
  }
  if (e.key === '/' && !inInput) {
    e.preventDefault();
    $('q').focus();
  }
});

readLocation();
set({});
renderPopup(true);
