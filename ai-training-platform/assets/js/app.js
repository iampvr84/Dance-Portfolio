/* ═══════════════════════════════════════════════════════════
   AI Training Platform — shared engine
   Progress store, curriculum renderer, lesson viewer, quizzes.
   No dependencies, no build step.
   ═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Progress store (localStorage) ───────────────────────── */

  var KEY = 'aitp.progress.v1';

  var Progress = {
    _read: function () {
      try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
      catch (e) { return {}; }
    },
    _write: function (data) {
      try { localStorage.setItem(KEY, JSON.stringify(data)); }
      catch (e) { /* private mode / quota — progress just won't persist */ }
    },
    isDone: function (id) { return !!this._read()[id]; },
    complete: function (id, score) {
      var d = this._read();
      d[id] = { at: new Date().toISOString(), score: score == null ? null : score };
      this._write(d);
    },
    clear: function () { this._write({}); },
    countDone: function (ids) {
      var d = this._read(), n = 0;
      for (var i = 0; i < ids.length; i++) if (d[ids[i]]) n++;
      return n;
    },
    all: function () { return this._read(); }
  };

  /* ── Small helpers ───────────────────────────────────────── */

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function lessonIds(track) {
    var ids = [];
    track.levels.forEach(function (lv) {
      lv.lessons.forEach(function (ls) { ids.push(track.id + ':' + ls.id); });
    });
    return ids;
  }

  /* ── Mobile nav ──────────────────────────────────────────── */

  function initNav() {
    var burger = document.querySelector('.hamburger');
    var nav = document.querySelector('.main-nav');
    if (burger && nav) {
      burger.addEventListener('click', function () { nav.classList.toggle('open'); });
    }
    // Mark the current page in the nav
    var here = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.main-nav a').forEach(function (a) {
      var href = a.getAttribute('href');
      if (href === here || (here === 'index.html' && href === './')) a.classList.add('active');
    });
  }

  /* ── Copy-to-clipboard on code blocks ────────────────────── */

  function initCopyButtons(root) {
    (root || document).querySelectorAll('pre').forEach(function (pre) {
      if (pre.parentElement.classList.contains('pre-wrap')) return;
      var wrap = el('div', 'pre-wrap');
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      var btn = el('button', 'copy-btn', 'Copy');
      btn.type = 'button';
      btn.addEventListener('click', function () {
        var text = pre.innerText;
        var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1400); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { btn.textContent = 'Press ⌘C'; });
        } else {
          var ta = el('textarea'); ta.value = text; document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); done(); } catch (e) { btn.textContent = 'Press ⌘C'; }
          document.body.removeChild(ta);
        }
      });
      wrap.appendChild(btn);
    });
  }

  /* ── Lesson viewer ───────────────────────────────────────── */

  var viewer, viewerBody, viewerTitle, viewerKicker, lastFocus;

  function buildViewer() {
    if (viewer) return;
    viewer = el('div', 'viewer');
    viewer.setAttribute('role', 'dialog');
    viewer.setAttribute('aria-modal', 'true');
    viewer.innerHTML =
      '<div class="viewer-panel">' +
        '<div class="viewer-top">' +
          '<div class="meta"><div class="kicker"></div><h2></h2></div>' +
          '<button class="viewer-close" type="button" aria-label="Close lesson">&times;</button>' +
        '</div>' +
        '<div class="viewer-body"></div>' +
      '</div>';
    document.body.appendChild(viewer);
    viewerBody = viewer.querySelector('.viewer-body');
    viewerTitle = viewer.querySelector('.viewer-top h2');
    viewerKicker = viewer.querySelector('.kicker');

    viewer.querySelector('.viewer-close').addEventListener('click', closeViewer);
    viewer.addEventListener('click', function (e) { if (e.target === viewer) closeViewer(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && viewer.classList.contains('open')) closeViewer();
    });
  }

  function closeViewer() {
    viewer.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  function openLesson(track, level, lesson, onComplete) {
    buildViewer();
    lastFocus = document.activeElement;
    var uid = track.id + ':' + lesson.id;

    viewerKicker.textContent = track.name + ' · Level ' + level.n + ' — ' + level.name;
    viewerTitle.textContent = lesson.title;

    viewerBody.innerHTML = '';

    var content = el('div', 'lesson-content', lesson.body);
    viewerBody.appendChild(content);

    if (lesson.takeaways && lesson.takeaways.length) {
      var tk = el('div', 'block');
      tk.appendChild(el('h4', null, 'Key takeaways'));
      var ul = el('ul');
      lesson.takeaways.forEach(function (t) { ul.appendChild(el('li', null, t)); });
      tk.appendChild(ul);
      viewerBody.appendChild(tk);
    }

    if (lesson.exercise) {
      var ex = el('div', 'block');
      ex.appendChild(el('h4', null, 'Try it yourself'));
      ex.insertAdjacentHTML('beforeend', lesson.exercise);
      viewerBody.appendChild(ex);
    }

    if (lesson.quiz && lesson.quiz.length) {
      viewerBody.appendChild(buildQuiz(uid, lesson.quiz, onComplete));
    } else {
      var foot = el('div', 'quiz-foot');
      var b = el('button', 'btn btn-primary', Progress.isDone(uid) ? 'Completed ✓' : 'Mark complete');
      b.type = 'button';
      b.addEventListener('click', function () {
        Progress.complete(uid, null);
        b.textContent = 'Completed ✓';
        b.disabled = true;
        if (onComplete) onComplete();
      });
      if (Progress.isDone(uid)) b.disabled = true;
      foot.appendChild(el('span', 'faint small', 'No quiz for this lesson.'));
      foot.appendChild(b);
      viewerBody.appendChild(foot);
    }

    initCopyButtons(viewerBody);

    viewer.classList.add('open');
    viewer.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    viewer.querySelector('.viewer-close').focus();
  }

  /* ── Quiz engine ─────────────────────────────────────────── */

  function buildQuiz(uid, questions, onComplete) {
    var wrap = el('div', 'quiz');
    wrap.appendChild(el('h4', null, 'Knowledge check'));

    var answers = new Array(questions.length).fill(null);

    questions.forEach(function (q, qi) {
      var qEl = el('div', 'q');
      qEl.appendChild(el('div', 'q-text', (qi + 1) + '. ' + q.q));
      var opts = el('div', 'opts');
      var explain = el('div', 'explain');
      explain.hidden = true;

      q.options.forEach(function (text, oi) {
        var btn = el('button', 'opt');
        btn.type = 'button';
        btn.innerHTML = '<span class="mark">' + 'ABCDE'[oi] + '</span><span>' + esc(text) + '</span>';
        btn.addEventListener('click', function () {
          if (answers[qi] !== null) return;
          answers[qi] = oi;
          opts.querySelectorAll('.opt').forEach(function (o, idx) {
            o.disabled = true;
            if (idx === q.answer) o.classList.add('right');
            else if (idx === oi) o.classList.add('wrong');
          });
          if (q.explain) {
            explain.innerHTML = (oi === q.answer ? '<strong>Correct.</strong> ' : '<strong>Not quite.</strong> ') + q.explain;
            explain.hidden = false;
          }
          updateScore();
        });
        opts.appendChild(btn);
      });

      qEl.appendChild(opts);
      qEl.appendChild(explain);
      wrap.appendChild(qEl);
    });

    var foot = el('div', 'quiz-foot');
    var score = el('span', 'score faint', 'Answer all ' + questions.length + ' questions to finish.');
    var doneBtn = el('button', 'btn btn-primary', 'Mark complete');
    doneBtn.type = 'button';
    doneBtn.disabled = true;
    foot.appendChild(score);
    foot.appendChild(doneBtn);
    wrap.appendChild(foot);

    function updateScore() {
      var answered = answers.filter(function (a) { return a !== null; }).length;
      if (answered < questions.length) {
        score.textContent = answered + ' of ' + questions.length + ' answered.';
        return;
      }
      var correct = 0;
      answers.forEach(function (a, i) { if (a === questions[i].answer) correct++; });
      var pct = Math.round((correct / questions.length) * 100);
      score.textContent = 'Score: ' + correct + '/' + questions.length + ' (' + pct + '%)';
      score.className = 'score ' + (pct >= 70 ? 'pass' : 'fail');
      doneBtn.disabled = false;
      doneBtn.dataset.score = String(pct);
    }

    doneBtn.addEventListener('click', function () {
      Progress.complete(uid, Number(doneBtn.dataset.score || 0));
      doneBtn.textContent = 'Completed ✓';
      doneBtn.disabled = true;
      if (onComplete) onComplete();
    });

    if (Progress.isDone(uid)) {
      var prev = Progress.all()[uid];
      score.textContent = 'Already completed' + (prev && prev.score != null ? ' — scored ' + prev.score + '%' : '') + '. Retake below.';
      score.className = 'score pass';
    }

    return wrap;
  }

  /* ── Curriculum renderer ─────────────────────────────────── */

  function renderTrack(track, mountSelector) {
    var mount = document.querySelector(mountSelector);
    if (!mount) return;
    mount.innerHTML = '';

    track.levels.forEach(function (level, li) {
      var block = el('div', 'level-block');

      var doneInLevel = level.lessons.filter(function (ls) {
        return Progress.isDone(track.id + ':' + ls.id);
      }).length;

      var head = el('button', 'level-head');
      head.type = 'button';
      head.setAttribute('aria-expanded', li === 0 ? 'true' : 'false');
      head.innerHTML =
        '<span class="level-badge">L' + level.n + '</span>' +
        '<span class="level-title"><strong>' + esc(level.name) + '</strong>' +
        '<span>' + esc(level.blurb) + '</span></span>' +
        '<span class="level-count">' + doneInLevel + '/' + level.lessons.length + '</span>' +
        '<span class="chev">&#9654;</span>';

      var list = el('div', 'lesson-list');
      list.hidden = li !== 0;

      level.lessons.forEach(function (lesson) {
        var uid = track.id + ':' + lesson.id;
        var row = el('div', 'lesson-row' + (Progress.isDone(uid) ? ' done' : ''));
        row.setAttribute('tabindex', '0');
        row.setAttribute('role', 'button');
        row.innerHTML =
          '<span class="tick">&#10003;</span>' +
          '<span class="lesson-name">' + esc(lesson.title) + '</span>' +
          '<span class="lesson-mins">' + lesson.mins + ' min</span>';

        function open() {
          openLesson(track, level, lesson, function () { renderTrack(track, mountSelector); refreshTrackHeader(track); });
        }
        row.addEventListener('click', open);
        row.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
        });
        list.appendChild(row);
      });

      head.addEventListener('click', function () {
        var open = head.getAttribute('aria-expanded') === 'true';
        head.setAttribute('aria-expanded', String(!open));
        list.hidden = open;
      });

      block.appendChild(head);
      block.appendChild(list);
      mount.appendChild(block);
    });
  }

  function refreshTrackHeader(track) {
    var ids = lessonIds(track);
    var done = Progress.countDone(ids);
    var pct = ids.length ? Math.round((done / ids.length) * 100) : 0;

    var bar = document.querySelector('[data-track-progress="' + track.id + '"] span');
    if (bar) bar.style.width = pct + '%';

    var label = document.querySelector('[data-track-label="' + track.id + '"]');
    if (label) label.textContent = done + ' of ' + ids.length + ' lessons';

    var pctEl = document.querySelector('[data-track-pct="' + track.id + '"]');
    if (pctEl) pctEl.textContent = pct + '%';
  }

  /* ── Home page dashboard ─────────────────────────────────── */

  function renderHome(tracks) {
    var totalLessons = 0, totalDone = 0, totalMins = 0;

    tracks.forEach(function (t) {
      var ids = lessonIds(t);
      totalLessons += ids.length;
      totalDone += Progress.countDone(ids);
      t.levels.forEach(function (lv) {
        lv.lessons.forEach(function (ls) { totalMins += ls.mins; });
      });
      refreshTrackHeader(t);
    });

    var set = function (sel, val) { var n = document.querySelector(sel); if (n) n.textContent = val; };
    set('[data-stat="lessons"]', totalLessons);
    set('[data-stat="done"]', totalDone);
    set('[data-stat="hours"]', Math.round(totalMins / 60) + 'h');
    set('[data-stat="pct"]', (totalLessons ? Math.round((totalDone / totalLessons) * 100) : 0) + '%');

    var reset = document.querySelector('[data-action="reset-progress"]');
    if (reset) {
      reset.addEventListener('click', function () {
        if (confirm('Reset all lesson progress on this device? This cannot be undone.')) {
          Progress.clear();
          location.reload();
        }
      });
    }
  }

  /* ── Accordion (labs, FAQ) ───────────────────────────────── */

  function initAccordions() {
    document.querySelectorAll('[data-accordion] .lab-head').forEach(function (head) {
      var body = head.nextElementSibling;
      if (!body) return;
      /* Guard against double-binding — the single-file build can reach this
         from both the DOMContentLoaded hook and its router. Two handlers
         would toggle open then immediately closed. */
      if (head.dataset.accordionBound) return;
      head.dataset.accordionBound = '1';
      head.addEventListener('click', function () {
        var open = head.getAttribute('aria-expanded') === 'true';
        head.setAttribute('aria-expanded', String(!open));
        body.hidden = open;
        var chev = head.querySelector('.chev');
        if (chev) chev.style.transform = open ? '' : 'rotate(90deg)';
      });
    });
  }

  /* ── Live search filter (glossary) ───────────────────────── */

  function initSearch(inputSel, itemSel, emptySel) {
    var input = document.querySelector(inputSel);
    if (!input) return;
    var items = Array.prototype.slice.call(document.querySelectorAll(itemSel));
    var empty = emptySel ? document.querySelector(emptySel) : null;
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (it) {
        var match = !q || it.textContent.toLowerCase().indexOf(q) !== -1;
        it.style.display = match ? '' : 'none';
        if (match) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    });
  }

  /* ── Export ──────────────────────────────────────────────── */

  window.AITP = {
    Progress: Progress,
    renderTrack: renderTrack,
    refreshTrackHeader: refreshTrackHeader,
    renderHome: renderHome,
    initAccordions: initAccordions,
    initCopyButtons: initCopyButtons,
    initSearch: initSearch,
    lessonIds: lessonIds,
    esc: esc,
    el: el
  };

  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initAccordions();
    initCopyButtons(document.querySelector('main') || document.body);
    var yr = document.querySelector('[data-year]');
    if (yr) yr.textContent = new Date().getFullYear();
  });
})();
