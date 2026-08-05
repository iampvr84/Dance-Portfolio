/* ═══════════════════════════════════════════════════════════
   Bundles the whole platform into one self-contained HTML file.

     node build-single-file.mjs

   Output: dist/ai-training-platform.html — open it directly from
   disk (file://), no server required. Regenerate after editing any
   page or curriculum file.
   ═══════════════════════════════════════════════════════════ */

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(join(root, p), 'utf8');

/* Pull the inner HTML of <main> out of each page. */
function mainOf(file) {
  const html = read(file);
  const m = html.match(/<main>([\s\S]*?)<\/main>/);
  if (!m) throw new Error('No <main> found in ' + file);
  return m[1].trim();
}

const PAGES = [
  { id: 'overview', label: 'Overview',     file: 'index.html'    },
  { id: 'claude',   label: 'Claude track', file: 'claude.html'   },
  { id: 'openai',   label: 'OpenAI track', file: 'openai.html'   },
  { id: 'labs',     label: 'Labs',         file: 'labs.html'     },
  { id: 'news',     label: 'News',         file: 'news.html'     },
  { id: 'glossary', label: 'Glossary',     file: 'glossary.html' },
];

/* Rewrite inter-page links to hash routes so navigation works offline. */
function rewriteLinks(html) {
  let out = html;
  for (const p of PAGES) {
    out = out.split(`href="${p.file}"`).join(`href="#/${p.id}"`);
  }
  return out;
}

const sections = PAGES.map((p) => {
  const body = rewriteLinks(mainOf(p.file));
  /* Track pages each mount into #track-mount; give them distinct ids. */
  const scoped = p.id === 'claude' || p.id === 'openai'
    ? body.replace('id="track-mount"', `id="track-mount-${p.id}"`)
    : body;
  return `<div class="page" id="page-${p.id}" hidden>\n${scoped}\n</div>`;
}).join('\n\n');

const nav = PAGES.map(
  (p) => `      <a href="#/${p.id}" data-nav="${p.id}">${p.label}</a>`
).join('\n');

const css = read('assets/css/styles.css');
const appJs = read('assets/js/app.js');
const claudeJs = read('assets/js/curriculum-claude.js');
const openaiJs = read('assets/js/curriculum-openai.js');
const newsJs = read('assets/js/news.js');

const router = `
/* ── Hash router for the single-file build ─────────────────── */
(function () {
  'use strict';
  var PAGES = ${JSON.stringify(PAGES.map((p) => p.id))};
  var newsStarted = false;
  var glossaryReady = false;

  function show(id) {
    if (PAGES.indexOf(id) === -1) id = 'overview';

    PAGES.forEach(function (p) {
      var el = document.getElementById('page-' + p);
      if (el) el.hidden = (p !== id);
    });

    document.querySelectorAll('[data-nav]').forEach(function (a) {
      a.classList.toggle('active', a.dataset.nav === id);
    });

    var nav = document.querySelector('.main-nav');
    if (nav) nav.classList.remove('open');

    /* Per-page initialisation, run on first visit. */
    if (id === 'overview') {
      AITP.renderHome([window.TRACK_CLAUDE, window.TRACK_OPENAI]);
    } else if (id === 'claude') {
      AITP.renderTrack(window.TRACK_CLAUDE, '#track-mount-claude');
      AITP.refreshTrackHeader(window.TRACK_CLAUDE);
    } else if (id === 'openai') {
      AITP.renderTrack(window.TRACK_OPENAI, '#track-mount-openai');
      AITP.refreshTrackHeader(window.TRACK_OPENAI);
    } else if (id === 'news' && !newsStarted) {
      newsStarted = true;
      window.initNewsPage();
    } else if (id === 'glossary' && !glossaryReady) {
      glossaryReady = true;
      AITP.initSearch('#gloss-search', '.gloss-item', '#gloss-empty');
    }

    window.scrollTo(0, 0);
  }

  function route() {
    show((location.hash || '#/overview').replace(/^#\\//, '') || 'overview');
  }

  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', function () {
    AITP.initAccordions();
    route();
  });
})();
`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>AI Training Platform — OpenAI &amp; Claude</title>
<meta name="description" content="Internal training platform for OpenAI and Claude: 30 lessons from foundations to production, 7 hands-on labs, a live AI news feed, and a glossary. Single self-contained file." />
<meta name="color-scheme" content="dark light" />
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧠</text></svg>" />
<style>
${css}
/* Single-file build: pages are swapped by the hash router. */
.page[hidden] { display: none; }
</style>
</head>
<body>

<header class="site-header">
  <div class="nav-inner">
    <a class="brand" href="#/overview">
      <span class="brand-mark">AI</span>
      <span>AI Training Platform<small>Internal enablement</small></span>
    </a>
    <button class="hamburger" type="button" aria-label="Menu"><span></span><span></span><span></span></button>
    <nav class="main-nav">
${nav}
    </nav>
  </div>
</header>

<main>
${sections}
</main>

<footer class="site-footer">
  <div class="footer-inner">
    <span>AI Training Platform · content verified August 2026</span>
    <span>Single-file build — runs offline from disk. See the repo README to edit.</span>
  </div>
</footer>

<script>
${appJs}
</script>
<script>
${claudeJs}
</script>
<script>
${openaiJs}
</script>
<script>
${newsJs}
</script>
<script>
${router}
</script>

</body>
</html>
`;

mkdirSync(join(root, 'dist'), { recursive: true });
const outPath = join(root, 'dist', 'ai-training-platform.html');
writeFileSync(outPath, html, 'utf8');

const kb = (Buffer.byteLength(html) / 1024).toFixed(0);
console.log(`Wrote dist/ai-training-platform.html (${kb} KB, ${PAGES.length} pages inlined)`);
