// Small enhancements. Every page works without them.

// Wide tables scroll sideways; make them reachable with the keyboard.
const markScrollers = () => {
  for (const t of document.querySelectorAll('.prose table')) {
    if (t.scrollWidth > t.clientWidth + 1 && !t.hasAttribute('tabindex')) { t.tabIndex = 0; t.setAttribute('role', 'region'); t.setAttribute('aria-label', 'Table, scrolls sideways'); }
  }
};
markScrollers();
for (const d of document.querySelectorAll('.prose details')) d.addEventListener('toggle', markScrollers);

// Copy buttons on code blocks.
for (const pre of document.querySelectorAll('.prose pre')) {
  if (!pre.hasAttribute('tabindex')) pre.tabIndex = 0; // long lines scroll sideways
  const box = pre.closest('.highlight') || pre;
  if (box.querySelector(':scope > .copy')) continue;
  if (box === pre) {
    const wrap = document.createElement('div');
    wrap.className = 'code';
    pre.replaceWith(wrap);
    wrap.appendChild(pre);
  }
  const host = box === pre ? pre.parentElement : box;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy';
  button.textContent = 'Copy';
  button.setAttribute('aria-label', 'Copy the code');
  button.addEventListener('click', async () => {
    const code = pre.querySelector('code') || pre;
    // Chroma line-number cells are not part of the code.
    const text = [...code.querySelectorAll('.cl')].map((l) => l.textContent).join('') || code.innerText;
    try {
      await navigator.clipboard.writeText(text.replace(/\n$/, ''));
      button.textContent = 'Copied';
      button.dataset.done = '';
    } catch {
      button.textContent = 'Press Ctrl+C';
      const range = document.createRange();
      range.selectNodeContents(code);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
    clearTimeout(button._t);
    button._t = setTimeout(() => { button.textContent = 'Copy'; delete button.dataset.done; }, 2000);
  });
  host.appendChild(button);
}

// Table of contents: mark the section that the reader is in.
const tocLinks = [...document.querySelectorAll('.toc a[href^="#"]')];
if (tocLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map(tocLinks.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
  const targets = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  const mark = (id) => tocLinks.forEach((a) => (a === byId.get(id) ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) mark(e.target.id);
  }, { rootMargin: '0px 0px -70% 0px' });
  targets.forEach((t) => io.observe(t));
}

// Guides page: filter the list in place.
const input = document.getElementById('q');
if (input && document.querySelector('.topic-group')) {
  input.form.hidden = false;
  const groups = [...document.querySelectorAll('.topic-group')];
  const empty = document.getElementById('empty');
  const emptyQ = document.getElementById('empty-q');
  const count = document.getElementById('count');
  const total = count ? count.textContent : '';
  const apply = () => {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const g of groups) {
      let inGroup = 0;
      for (const li of g.querySelectorAll('li[data-search]')) {
        const hit = words.every((w) => li.dataset.search.includes(w));
        li.hidden = !hit;
        if (hit) inGroup += 1;
      }
      g.hidden = inGroup === 0;
      shown += inGroup;
    }
    empty.hidden = shown > 0;
    emptyQ.textContent = input.value.trim();
    if (count) count.textContent = words.length ? `${shown} ${shown === 1 ? 'guide matches' : 'guides match'}` : total;
    const url = new URL(location.href);
    if (words.length) url.searchParams.set('q', input.value.trim()); else url.searchParams.delete('q');
    history.replaceState(null, '', url);
  };
  input.addEventListener('input', apply);
  input.addEventListener('keydown', (e) => { if (e.key === 'Escape') { input.value = ''; apply(); } });
  const q = new URLSearchParams(location.search).get('q');
  if (q) { input.value = q; apply(); }
}
