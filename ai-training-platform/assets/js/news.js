/* ═══════════════════════════════════════════════════════════
   News page — live RSS feed + curated milestones.

   The live feed fetches official vendor RSS through a public CORS
   proxy. Public proxies rate-limit and occasionally go down, so the
   page degrades gracefully: if every proxy fails, the curated
   milestones below still render and the user gets direct links.

   CURATED_LAST_VERIFIED is shown in the UI. Update it whenever you
   revise the milestone list so readers know how stale it is.
   ═══════════════════════════════════════════════════════════ */

window.CURATED_LAST_VERIFIED = '2026-08-05';

/* ── Hand-curated milestones ─────────────────────────────────
   Things a team building on these platforms needs to know about,
   in reverse chronological order. Keep this list short and load-
   bearing — it is a briefing, not an archive.
   ─────────────────────────────────────────────────────────── */

window.CURATED_NEWS = [
  {
    date: '2026-08-05',
    source: 'anthropic',
    title: 'Claude Opus 4.1 reaches end of life',
    body: 'The claude-opus-4-1 alias is retired and returns 404. Anything still pinned to it must move to claude-opus-5. A useful reminder to keep a model-ID inventory: pinned IDs deep in config files are the ones that break at 3am.',
    action: 'Grep your codebase for claude-opus-4-1 and migrate.',
    url: 'https://platform.claude.com/docs/en/about-claude/models/overview'
  },
  {
    date: '2026-08-04',
    source: 'openai',
    title: 'OpenAI advances the price-performance frontier with GPT-5.6',
    body: 'Follow-through on the GPT-5.6 launch, emphasising efficiency gains across serving, speculative decoding, and context management alongside the late-July price cuts.',
    action: 'Re-baseline your cost model — the numbers you built it on are weeks old.',
    url: 'https://openai.com/news/product-releases/'
  },
  {
    date: '2026-07-30',
    source: 'openai',
    title: 'GPT-5.6 Luna cut 80%, Terra cut 20%, Fast mode added for Sol',
    body: 'Three weeks after GA, OpenAI cut Luna to $0.20/$1.20 per million tokens and Terra to $2/$12, citing enterprise cost pressure and competition from open-weight models. Sol held its launch rate and gained a Fast mode.',
    action: 'Tasks you ruled out as too expensive at launch pricing may now be viable. Revisit them.',
    url: 'https://openai.com/news/product-releases/'
  },
  {
    date: '2026-07-09',
    source: 'openai',
    title: 'GPT-5.6 family reaches general availability',
    body: 'Three tiers — Sol, Terra, and Luna — all sharing a 1.05M-token context window. Sol targets frontier reasoning, Terra is the production workhorse, Luna handles high-volume simple work.',
    action: 'Run your eval set across all three tiers before choosing. Positioning is a hypothesis, not a result.',
    url: 'https://openai.com/news/product-releases/'
  },
  {
    date: '2026-07-01',
    source: 'anthropic',
    title: 'Mid-conversation tool changes and simplified refusal fallbacks',
    body: 'Two additions on Claude Opus 5. Tool sets can now be changed between turns without invalidating the prompt cache, using tool_addition and tool_removal blocks on a system message. Separately, fallbacks: "default" routes a declined request to Anthropic\'s recommended fallback model automatically, by refusal category, instead of you pinning one.',
    action: 'Prefer fallbacks: "default" over a pinned model — it removes a migration you would otherwise owe later.',
    url: 'https://platform.claude.com/docs/en/build-with-claude/tool-use'
  },
  {
    date: '2026-06-03',
    source: 'openai',
    title: 'Agent Builder and the Evals platform deprecated',
    body: 'Both scheduled to leave the platform on 30 November 2026. Anything built on Agent Builder needs a migration plan, and hosted evals need a new home.',
    action: 'If your evals live there, move them now. Your eval suite is a durable asset and should not depend on a vendor convenience layer.',
    url: 'https://openai.com/news/product-releases/'
  },
  {
    date: '2026-05-21',
    source: 'anthropic',
    title: 'Code execution tool updated to code_execution_20260521',
    body: 'The current code execution tool version. Runs Python in an isolated container with pandas, numpy, matplotlib, openpyxl, python-docx, python-pptx and more pre-installed; containers persist 30 days and can be reused across requests.',
    action: 'Reach for it wherever a task involves real arithmetic or file generation — it turns estimation into computation.',
    url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool'
  },
  {
    date: '2026-04-01',
    source: 'anthropic',
    title: 'Managed Agents: hosted agent loop with per-session sandboxes',
    body: 'Anthropic runs the agent loop and hosts the container where tools execute. Persisted, versioned agent configurations; sessions that stream events; vault-held credentials injected at egress so secrets never enter the sandbox. Later additions include rubric-graded outcomes, multi-agent threads, memory stores, and cron-scheduled deployments.',
    action: 'Create the agent once and store the ID. Creating one per run is the most common and most expensive mistake here.',
    url: 'https://platform.claude.com/docs/en/managed-agents/overview'
  },
  {
    date: '2026-03-13',
    source: 'anthropic',
    title: 'Task budgets for agentic loops',
    body: 'Give Claude a token ceiling for a whole agentic loop so it paces itself and finishes gracefully, rather than being cut off. Distinct from max_tokens, which is an enforced per-response cap the model cannot see. Minimum 20,000 tokens.',
    action: 'Use it on long agent runs; use max_tokens as the hard ceiling underneath it.',
    url: 'https://platform.claude.com/docs/en/build-with-claude/effort'
  },
  {
    date: '2026-02-19',
    source: 'industry',
    title: 'Claude Sonnet 3.7 and Haiku 3.5 retired',
    body: 'Both now return 404. Replacements are claude-sonnet-5 and claude-haiku-4-5 respectively.',
    action: 'Model retirements are the most predictable outage you will ever have. Keep an inventory and a calendar.',
    url: 'https://platform.claude.com/docs/en/about-claude/models/overview'
  },
  {
    date: '2026-02-09',
    source: 'anthropic',
    title: 'Web search and web fetch gain dynamic filtering',
    body: 'The web_search_20260209 and web_fetch_20260209 tool versions filter search results with generated code before they reach the context window, improving both accuracy and token efficiency. It activates automatically.',
    action: 'Do not separately declare the code execution tool alongside these — a second execution environment confuses the model.',
    url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview'
  },
  {
    date: '2026-01-12',
    source: 'anthropic',
    title: 'Server-side compaction for long conversations',
    body: 'The API summarises earlier context automatically as a conversation approaches the context limit, returning a compaction block you must pass back on subsequent requests.',
    action: 'Append the full response.content each turn, not just the text — dropping compaction blocks loses the state silently, with no error.',
    url: 'https://platform.claude.com/docs/en/build-with-claude/compaction'
  }
];

/* ── Live feed ───────────────────────────────────────────────
   Public CORS proxies, tried in order. Best-effort by design.
   ─────────────────────────────────────────────────────────── */

var FEEDS = [
  { source: 'anthropic', label: 'Anthropic', url: 'https://www.anthropic.com/rss.xml' },
  { source: 'openai',    label: 'OpenAI',    url: 'https://openai.com/news/rss.xml' }
];

var PROXIES = [
  function (u) { return 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u); },
  function (u) { return 'https://corsproxy.io/?url=' + encodeURIComponent(u); },
  function (u) { return 'https://r.jina.ai/' + u; }
];

function fetchWithTimeout(url, ms) {
  var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  var opts = controller ? { signal: controller.signal } : {};
  var timer = setTimeout(function () { if (controller) controller.abort(); }, ms || 9000);
  return fetch(url, opts).then(function (r) {
    clearTimeout(timer);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.text();
  }, function (e) {
    clearTimeout(timer);
    throw e;
  });
}

/* Try each proxy in sequence until one returns something parseable. */
function fetchFeed(feed) {
  var attempt = function (i) {
    if (i >= PROXIES.length) return Promise.reject(new Error('all proxies failed'));
    return fetchWithTimeout(PROXIES[i](feed.url)).then(function (text) {
      var items = parseFeed(text, feed);
      if (!items.length) throw new Error('no items parsed');
      return items;
    }).catch(function () { return attempt(i + 1); });
  };
  return attempt(0);
}

/* Parse RSS 2.0 and Atom. Returns [] on anything unexpected. */
function parseFeed(text, feed) {
  var out = [];
  try {
    var doc = new DOMParser().parseFromString(text, 'text/xml');
    if (doc.querySelector('parsererror')) return out;

    var nodes = doc.querySelectorAll('item');
    var isAtom = false;
    if (!nodes.length) { nodes = doc.querySelectorAll('entry'); isAtom = true; }

    Array.prototype.slice.call(nodes, 0, 12).forEach(function (n) {
      var pick = function (tag) {
        var el = n.querySelector(tag);
        return el ? (el.textContent || '').trim() : '';
      };
      var title = pick('title');
      if (!title) return;

      var link = pick('link');
      if (!link && isAtom) {
        var a = n.querySelector('link');
        if (a) link = a.getAttribute('href') || '';
      }

      var date = pick('pubDate') || pick('published') || pick('updated') || '';
      var desc = pick('description') || pick('summary') || '';
      desc = desc.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
      if (desc.length > 220) desc = desc.slice(0, 220).replace(/\s\S*$/, '') + '…';

      out.push({
        source: feed.source,
        sourceLabel: feed.label,
        title: title,
        url: link,
        date: date ? normaliseDate(date) : '',
        body: desc
      });
    });
  } catch (e) { /* fall through to [] */ }
  return out;
}

function normaliseDate(raw) {
  var d = new Date(raw);
  if (isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

function prettyDate(iso) {
  if (!iso) return '';
  var d = new Date(iso + (iso.length === 10 ? 'T12:00:00Z' : ''));
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

/* ── Rendering ───────────────────────────────────────────── */

function newsCard(item, opts) {
  var esc = window.AITP.esc;
  var a = document.createElement('a');
  a.className = 'news-item';
  a.href = item.url || '#';
  if (item.url) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  a.dataset.source = item.source;

  var label = item.sourceLabel ||
    (item.source === 'anthropic' ? 'Anthropic' : item.source === 'openai' ? 'OpenAI' : 'Industry');

  var html =
    '<div class="news-meta">' +
      '<span class="pill ' + esc(item.source) + '">' + esc(label) + '</span>' +
      (item.date ? '<span class="pill date">' + esc(prettyDate(item.date)) + '</span>' : '') +
      (opts && opts.live ? '<span class="pill date">Live feed</span>' : '') +
    '</div>' +
    '<h3>' + esc(item.title) + '</h3>' +
    (item.body ? '<p>' + esc(item.body) + '</p>' : '') +
    (item.action ? '<p style="margin-top:9px"><strong style="color:var(--text)">What to do:</strong> ' + esc(item.action) + '</p>' : '');

  a.innerHTML = html;
  return a;
}

var newsInitialised = false;

function initNewsPage() {
  /* Idempotent: the single-file build has #curated-list present from the
     start, so this can be reached from both the DOMContentLoaded hook
     below and the bundle's router. Rendering twice would duplicate every
     item and double-bind the filters. */
  if (newsInitialised) return;
  newsInitialised = true;

  var curatedMount = document.querySelector('#curated-list');
  var liveMount = document.querySelector('#live-list');
  var statusEl = document.querySelector('#feed-status');
  var verifiedEl = document.querySelector('[data-curated-verified]');

  if (verifiedEl) verifiedEl.textContent = prettyDate(window.CURATED_LAST_VERIFIED);

  /* Curated renders immediately and never depends on the network. */
  if (curatedMount) {
    window.CURATED_NEWS.forEach(function (item) {
      curatedMount.appendChild(newsCard(item));
    });
  }

  /* Filters apply to both lists. */
  document.querySelectorAll('.chip[data-filter]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      document.querySelectorAll('.chip[data-filter]').forEach(function (c) { c.classList.remove('on'); });
      chip.classList.add('on');
      var f = chip.dataset.filter;
      document.querySelectorAll('.news-item').forEach(function (n) {
        n.style.display = (f === 'all' || n.dataset.source === f) ? '' : 'none';
      });
    });
  });

  if (!liveMount || !statusEl) return;

  statusEl.textContent = 'Fetching the latest posts from Anthropic and OpenAI…';

  Promise.all(FEEDS.map(function (f) {
    return fetchFeed(f).catch(function () { return []; });
  })).then(function (results) {
    var items = [].concat.apply([], results);

    if (!items.length) {
      statusEl.innerHTML =
        'The live feed could not be reached right now. This page fetches vendor RSS through a public CORS proxy, ' +
        'which rate-limits and occasionally goes down — the curated briefing below is unaffected. ' +
        'Read the sources directly: ' +
        '<a href="https://www.anthropic.com/news" target="_blank" rel="noopener noreferrer">Anthropic News</a> · ' +
        '<a href="https://openai.com/news/" target="_blank" rel="noopener noreferrer">OpenAI News</a>';
      return;
    }

    items.sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });

    statusEl.style.display = 'none';
    items.slice(0, 20).forEach(function (item) {
      liveMount.appendChild(newsCard(item, { live: true }));
    });
  });
}

/* Exported so the single-file bundle can drive it from its router. */
window.initNewsPage = initNewsPage;

document.addEventListener('DOMContentLoaded', function () {
  if (document.querySelector('#curated-list')) initNewsPage();
});
