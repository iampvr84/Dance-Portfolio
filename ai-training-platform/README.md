# AI Training Platform

An internal team training platform for **OpenAI** and **Claude** — two structured tracks
running from foundations to production, plus hands-on labs, a live AI news feed, and a
glossary.

Plain HTML, CSS, and JavaScript. No framework, no build step, no dependencies. Open
`index.html` in a browser and it works.

---

## What's in it

| Page | Contents |
|---|---|
| `index.html` | Dashboard — progress across both tracks, suggested paths by role, rollout guidance |
| `claude.html` | Claude track — 15 lessons across 5 levels |
| `openai.html` | OpenAI track — 15 lessons across 5 levels |
| `labs.html` | 7 hands-on build labs, each finishable in an afternoon |
| `news.html` | Live vendor RSS feed + a hand-curated briefing of changes needing action |
| `glossary.html` | 37 searchable plain-English definitions |

**30 lessons, roughly 7 hours of core content.** Every lesson has an exercise designed to be
done against your own data, and a multiple-choice knowledge check with explanations.

### Curriculum structure

Both tracks follow the same five levels, so a team can run them in parallel:

1. **Foundations** — the model lineup, how to choose, which surface to use
2. **Prompting** — structure, reasoning controls, and unlearning older habits
3. **Building with the API** — first call, cost control, structured outputs, retrieval
4. **Tools and agents** — tool use, server-side tools, MCP, agent design
5. **Expert and production** — hosted agents, evals, reliability, governance

---

## Running it

```bash
# Anything that serves static files works
python3 -m http.server 8000
# then open http://localhost:8000
```

Or deploy the folder to Netlify, Vercel, GitHub Pages, S3, or an internal web server.
`netlify.toml` is included with pretty-URL redirects and sensible security headers.

There is no backend, no database, and no analytics. Lesson progress is stored in
`localStorage` under the key `aitp.progress.v1` — per browser, never transmitted anywhere.
For team-level completion reporting, use whatever you already use for training.

---

## Keeping the content accurate

**Content verified: August 2026.** This is the part of the project that needs maintenance.

Model names, prices, parameters, and deprecations on both platforms move fast — GPT-5.6 Luna
dropped 80% in price three weeks after launch, and two OpenAI platform products were deprecated
within a single year. Treat every figure here as a dated snapshot.

### Quarterly re-verification checklist

| Check | Where it lives |
|---|---|
| Claude model IDs, context windows, prices | `assets/js/curriculum-claude.js` — lesson `c1-2` |
| OpenAI tier names and prices | `assets/js/curriculum-openai.js` — lesson `o1-1` |
| Deprecations and retirement dates | `assets/js/news.js` — `CURATED_NEWS` |
| Beta headers and tool version strings | Claude lessons `c4-1`, `c4-2`, `c5-1` |
| Anything marked with a date in prose | Search both curriculum files for `2026` |

When you update the curated news list, bump `CURATED_LAST_VERIFIED` at the top of
`assets/js/news.js` — the value is displayed on the news page so readers know how stale it is.

**Sources of truth:**
- [Claude model overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Anthropic News](https://www.anthropic.com/news)
- [OpenAI News](https://openai.com/news/) · [Product releases](https://openai.com/news/product-releases/)

---

## Editing the curriculum

Lessons are plain data. To add one, append an object to a level's `lessons` array in
`assets/js/curriculum-claude.js` or `assets/js/curriculum-openai.js`:

```js
{
  id: 'c3-4',                    // must be unique within the track — it keys progress
  title: 'Lesson title',
  mins: 12,                      // reading estimate, shown in the list and summed on the dashboard
  body: `<p>HTML content…</p>`,  // rendered as-is; use <pre><code> for code blocks
  takeaways: ['One line each'],  // rendered as the "Key takeaways" block
  exercise: `<p>HTML…</p>`,      // rendered as the "Try it yourself" block
  quiz: [{
    q: 'Question text',
    options: ['A', 'B', 'C', 'D'],
    answer: 1,                   // zero-based index of the correct option
    explain: 'Why, shown after the user answers.'
  }]
}
```

Notes:
- The `body` field is a JS template literal, so avoid backticks and `${` inside it. Use
  `<code>` tags for inline code rather than markdown backticks.
- Changing a lesson `id` orphans anyone's existing progress for that lesson. Prefer editing
  content in place over renumbering.
- Code blocks get a copy button automatically.
- A lesson with no `quiz` array gets a plain "Mark complete" button instead.

To add a whole level, append an object with `n`, `name`, `blurb`, and `lessons` to the track's
`levels` array. The dashboard totals, progress bars, and per-level counters all derive from the
data — nothing else needs changing.

---

## The news page

`news.html` has two independent sections:

**Live feed** — fetches Anthropic and OpenAI RSS in the browser. Since neither vendor sends
CORS headers, requests route through public CORS proxies, tried in sequence
(`allorigins` → `corsproxy.io` → `r.jina.ai`). These are best-effort: they rate-limit and
occasionally go down.

**Curated briefing** — a hand-written list in `assets/js/news.js`, rendered from local data.
It never touches the network, so if every proxy fails the page still delivers its most valuable
content plus direct links to the sources.

If you want a guaranteed-reliable live feed, replace the proxy chain with a small server-side
endpoint that fetches the RSS and serves it with `Access-Control-Allow-Origin`. A Netlify
function of about fifteen lines is enough.

---

## Running this with a team

Content alone does not create capability. What works:

1. **Cohorts, not self-service.** Six to ten people, one level per week, with a 45-minute
   session at the end of each to compare exercise results. Self-paced course completion rates
   round to zero; cohort completion rates do not.
2. **Real work, not toy examples.** Every exercise is written to be done against your own data
   and systems. Substitute a real task at every opportunity.
3. **Ship one artifact per level.** A shared prompt library after Level 2. A working integration
   after Level 3. An eval set after Level 5. Training that produces artifacts survives the next
   quarter's priorities.

Suggested paths by role are on the dashboard.

---

## Accessibility and browser support

- Works in current Chrome, Firefox, Safari, and Edge. No transpilation, no polyfills.
- Respects `prefers-color-scheme` — full light and dark themes.
- Keyboard navigable: lesson rows are focusable and activate on Enter or Space; the lesson
  viewer closes on Escape.
- Responsive from 360px up; the lesson viewer goes full-screen on mobile.
- Degrades gracefully if `localStorage` is unavailable (private browsing) — progress simply
  does not persist.

---

## Licence and content notes

Internal training material. The curriculum is original writing; it links to official vendor
documentation rather than reproducing it, so vendor docs remain the authority on any specific
API detail. Where this material and the official docs disagree, the official docs are right and
this repository needs updating.

---

## Single-file build (run it locally with no server)

For local use or emailing to a colleague, bundle everything — all six pages,
both curricula, labs, glossary, and the news page — into one self-contained
HTML file:

```bash
node build-single-file.mjs
# → dist/ai-training-platform.html  (~307 KB)
```

Open that file directly from disk. It works over `file://` with no web server,
no network, and no dependencies. Pages become hash routes (`#/claude`,
`#/labs`, …) so deep links and browser back/forward still work, and lesson
progress persists in `localStorage` exactly as in the multi-page version.

The only thing that needs the network is the live news feed at the top of the
News page; the curated briefing beneath it renders from local data and works
offline.

Regenerate the bundle after editing any page or curriculum file — it is a
build artifact, not a source of truth.
