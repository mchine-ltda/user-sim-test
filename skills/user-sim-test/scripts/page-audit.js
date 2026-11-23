// page-audit.js — paste the whole file into the browser's JavaScript tool
// (mcp__Claude_Browser__javascript_tool / claude-in-chrome javascript_tool).
// Read-only: it inspects the current page and returns a JSON summary.
// Note: it cannot see inside iframes (booking widgets, checkouts, maps).
await (async () => {
  const txt = (el, n = 60) => (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, n);
  const box = (el) => el.getBoundingClientRect();
  const visible = (el) => { const r = box(el); return r.width > 0 && r.height > 0; };
  const meta = (sel) => document.querySelector(sel)?.getAttribute('content') ?? null;

  const lcp = await new Promise((res) => {
    try {
      new PerformanceObserver((l) => { const e = l.getEntries(); res(e[e.length - 1]?.startTime ?? null); })
        .observe({ type: 'largest-contentful-paint', buffered: true });
    } catch { res(null); }
    setTimeout(() => res(null), 1500);
  });
  const nav = performance.getEntriesByType('navigation')[0];
  const resources = performance.getEntriesByType('resource');

  const interactive = [...document.querySelectorAll('a[href], button, [role=button], input, select, textarea')].filter(visible);

  return {
    url: location.href,
    title: document.title,
    lang: document.documentElement.lang || null,
    meta: {
      description: meta('meta[name=description]'),
      robots: meta('meta[name=robots]'),
      canonical: document.querySelector('link[rel=canonical]')?.href ?? null,
      ogTitle: meta('meta[property="og:title"]'),
      ogImage: meta('meta[property="og:image"]'),
      viewport: meta('meta[name=viewport]'),
    },
    headings: [...document.querySelectorAll('h1,h2,h3')].map((h) => `${h.tagName} ${txt(h, 80)}`),
    h1Count: document.querySelectorAll('h1').length,
    skipLink: !!document.querySelector('a[href^="#main"], a[href^="#content"], .skip-link'),
    links: [...document.querySelectorAll('a[href]')].map((a) => `${txt(a, 40)} -> ${a.getAttribute('href')}${a.target === '_blank' ? ' (new tab)' : ''}`),
    buttons: [...document.querySelectorAll('button, [role=button]')].map((b) => txt(b, 40) || b.getAttribute('aria-label') || '(no name)'),
    unnamedControls: interactive.filter((e) => !txt(e) && !e.getAttribute('aria-label') && !e.getAttribute('aria-labelledby') && !e.getAttribute('title') && !(e.labels && e.labels.length)).map((e) => e.outerHTML.slice(0, 100)),
    imagesWithoutAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).map((i) => i.src.slice(-60)),
    smallTapTargets: interactive.filter((e) => { const r = box(e); return r.width < 44 || r.height < 44; }).map((e) => `${txt(e, 25) || e.tagName} ${Math.round(box(e).width)}x${Math.round(box(e).height)}`),
    horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    viewport: `${innerWidth}x${innerHeight}`,
    dialogs: [...document.querySelectorAll('dialog, [role=dialog]')].map((d) => ({ tag: d.tagName, open: d.open ?? null, label: d.getAttribute('aria-label') || d.getAttribute('aria-labelledby') })),
    forms: [...document.querySelectorAll('form')].map((f) => ({ action: f.getAttribute('action'), fields: [...f.elements].filter((x) => x.name || x.id).map((x) => `${x.type}:${x.name || x.id}${x.required ? '*' : ''}${x.labels?.length ? '' : ' (no label)'}`) })),
    iframes: [...document.querySelectorAll('iframe')].map((f) => ({ title: f.title || '(no title)', src: (f.src || '').slice(0, 80), h: Math.round(box(f).height) })),
    placeholders: [...document.querySelectorAll('body *')].filter((e) => e.children.length === 0 && /\b(lorem|ipsum|todo|tbd|coming soon|soon|placeholder|sample)\b/i.test(e.textContent || '')).map((e) => txt(e, 60)).slice(0, 20),
    media: { videos: document.querySelectorAll('video').length, images: document.querySelectorAll('img').length },
    perf: {
      ttfbMs: nav ? Math.round(nav.responseStart) : null,
      domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
      lcpMs: lcp ? Math.round(lcp) : null,
      requests: resources.length,
      transferKB: Math.round(resources.reduce((a, r) => a + (r.transferSize || 0), 0) / 1024),
      heaviest: [...resources].sort((a, b) => b.transferSize - a.transferSize).slice(0, 5).map((r) => `${r.name.split('/').pop().slice(0, 50)} ${Math.round(r.transferSize / 1024)}KB`),
    },
    reducedMotionPreferred: matchMedia('(prefers-reduced-motion: reduce)').matches,
  };
})();
