(function () {
  'use strict';

  var STORAGE_KEY = 'fu_studium_v1';
  var DATA = window.FU_DATA || {};

  var CLASS_LABELS = {
    '0': '0 – Dlhodobý majetok',
    '1': '1 – Zásoby',
    '2': '2 – Finančné účty',
    '3': '3 – Zúčtovacie vzťahy',
    '4': '4 – Kapitálové účty a dlhodobé záväzky',
    '5': '5 – Náklady',
    '6': '6 – Výnosy',
    '7': '7 – Uzávierkové a podsúvahové účty'
  };

  var TYPE_LABELS = {
    'A': 'Aktívny',
    'K': 'Korekčný k aktívam (pasívny zostatok)',
    'P': 'Pasívny',
    'N': 'Nákladový',
    'V': 'Výnosový',
    'U': 'Uzávierkový',
    'A/P': 'Aktívny / Pasívny'
  };

  var STUDENT_TOPIC_LABELS = {
    vseobecne: 'Všeobecné (DUÚP)',
    op: 'Opravné položky',
    rezervy: 'Rezervy, dotácie a ČR',
    cp: 'Cenné papiere a podiely',
    prenajom: 'Finančný prenájom a platby'
  };

  var DEFAULT_STATE = {
    completedModules: [],
    quizBestScores: {},
    examBestScore: null,
    studentQuizBest: null,
    knownCards: [],
    theme: 'light'
  };

  var state = loadState();
  var activeTabs = {}; // moduleId -> tabKey
  var flashState = { moduleId: 'all', category: 'all', onlyUnknown: false, index: 0, flipped: false };
  var accountFilter = { query: '', classNum: 'all', moduleId: 'all' };
  var examState = { count: 25, moduleFilter: 'all', questions: [] };
  var studentQuizState = { topic: 'all', mode: 'all-seq', query: '', questions: [] };

  // ---------- Persistence & Utilities ----------
  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      var parsed = JSON.parse(raw);
      return {
        completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
        quizBestScores: parsed.quizBestScores && typeof parsed.quizBestScores === 'object' ? parsed.quizBestScores : {},
        examBestScore: parsed.examBestScore || null,
        studentQuizBest: parsed.studentQuizBest || null,
        knownCards: Array.isArray(parsed.knownCards) ? parsed.knownCards : [],
        theme: parsed.theme === 'dark' ? 'dark' : 'light'
      };
    } catch (e) {
      return cloneDefault();
    }
  }

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota / private mode restriction
    }
  }

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtEur(num) {
    if (num === null || num === undefined || num === '' || isNaN(Number(num))) return '—';
    var n = Number(num);
    var hasDecimals = Math.abs(n - Math.round(n)) > 0.001;
    return n.toLocaleString('sk-SK', {
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: 2
    }) + ' €';
  }

  function fmtRawAmount(val) {
    if (val === null || val === undefined || val === '' || val === '—' || val === '-') return '—';
    var cleaned = String(val).replace(/\s+/g, '').replace(',', '.');
    var n = Number(cleaned);
    return isNaN(n) ? esc(val) : fmtEur(n);
  }

  function getAllModulesMeta() {
    var list = (DATA.modules || []).map(function (m) {
      return { id: m.id, shortTitle: m.shortTitle, title: m.title, subtitle: m.subtitle };
    });
    if (DATA.agrofarma) {
      list.push({
        id: DATA.agrofarma.id,
        shortTitle: DATA.agrofarma.shortTitle,
        title: DATA.agrofarma.title,
        subtitle: DATA.agrofarma.subtitle
      });
    }
    return list;
  }

  function getModuleById(id) {
    var numId = Number(id);
    if (DATA.agrofarma && DATA.agrofarma.id === numId) return DATA.agrofarma;
    var mods = DATA.modules || [];
    for (var i = 0; i < mods.length; i++) {
      if (mods[i].id === numId) return mods[i];
    }
    return null;
  }

  // ---------- Theme & Mobile Drawer ----------
  function applyTheme() {
    if (state.theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  }

  function setDrawerOpen(open) {
    var sb = document.getElementById('sidebar');
    var bd = document.getElementById('sidebar-backdrop');
    var btn = document.getElementById('menu-toggle');
    if (!sb || !bd || !btn) return;
    sb.classList.toggle('open', open);
    bd.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  // ---------- Navigation & Progress ----------
  function renderSidebar(currentRoute) {
    var navModules = document.getElementById('nav-modules');
    var mods = getAllModulesMeta();
    navModules.innerHTML = mods.map(function (m) {
      var done = state.completedModules.indexOf(m.id) !== -1;
      var qScore = state.quizBestScores[m.id];
      var badge = '';
      if (done) {
        badge = '<span class="nav-badge" title="Modul splnený">✓</span>';
      } else if (qScore) {
        badge = '<span class="nav-badge">' + qScore.best + '/' + qScore.total + '</span>';
      }
      return (
        '<a href="#module-' + m.id + '" class="nav-link" data-route="module-' + m.id + '">' +
          '<span class="nav-num">' + m.id + '</span>' +
          '<span class="nav-label">' + esc(m.shortTitle) + '</span>' +
          badge +
        '</a>'
      );
    }).join('');

    var links = document.querySelectorAll('.nav-link');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('active', links[i].getAttribute('data-route') === currentRoute);
    }

    var doneCount = state.completedModules.length;
    var pct = Math.round((doneCount / 9) * 100);
    document.getElementById('sidebar-progress-text').textContent = doneCount + ' / 9';
    document.getElementById('sidebar-progress-fill').style.width = pct + '%';

    var examBadge = document.getElementById('badge-exam');
    if (state.examBestScore) {
      examBadge.textContent = state.examBestScore.best + '/' + state.examBestScore.total;
      examBadge.classList.remove('hidden');
    } else {
      examBadge.classList.add('hidden');
    }

    var sqBadge = document.getElementById('badge-student-quiz');
    if (sqBadge) {
      if (state.studentQuizBest) {
        sqBadge.textContent = state.studentQuizBest.best + '/' + state.studentQuizBest.total;
        sqBadge.classList.remove('hidden');
      } else {
        sqBadge.classList.add('hidden');
      }
    }
  }

  // ---------- Shared Renderers: Tables & Sections ----------
  function renderComparisonTable(headers, rows) {
    return (
      '<div class="table-wrap"><table>' +
        '<thead><tr>' + headers.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead>' +
        '<tbody>' +
          rows.map(function (r) {
            return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
          }).join('') +
        '</tbody>' +
      '</table></div>'
    );
  }

  function renderJournalTable(rows) {
    return (
      '<div class="table-wrap"><table>' +
        '<thead><tr><th>Doklad</th><th>Text účtovného prípadu</th><th>MD</th><th>D</th></tr></thead>' +
        '<tbody>' +
          rows.map(function (r) {
            return (
              '<tr>' +
                '<td class="mono">' + esc(r.doc) + '</td>' +
                '<td>' + esc(r.text) + '</td>' +
                '<td><span class="acct-badge">' + esc(r.md) + '</span></td>' +
                '<td><span class="acct-badge">' + esc(r.d) + '</span></td>' +
              '</tr>'
            );
          }).join('') +
        '</tbody>' +
      '</table></div>'
    );
  }

  function renderSection(sec) {
    var html = '<section class="section-block"><h3 class="section-title">' + esc(sec.title) + '</h3>';
    if (sec.type === 'cards') {
      html += '<div class="grid-cards">' +
        sec.items.map(function (item) {
          return (
            '<div class="card">' +
              '<h4 class="card-title">' + esc(item.heading) + '</h4>' +
              '<ul>' + item.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
            '</div>'
          );
        }).join('') +
      '</div>';
    } else if (sec.type === 'comparison') {
      html += renderComparisonTable(sec.headers, sec.rows);
    } else if (sec.type === 'journal') {
      html += renderJournalTable(sec.rows);
    } else if (sec.type === 'note') {
      var cls = 'callout-' + (sec.callout || 'info');
      html += '<div class="callout ' + cls + '">' + esc(sec.text) + '</div>';
    }
    html += '</section>';
    return html;
  }

  // ---------- Interactive Predkontácia & Amount Trainer ----------
  function parseNumericAmount(val) {
    var str = String(val == null ? '' : val).trim().replace(/€|eur/gi, '').replace(/\s+/g, '').replace(',', '.');
    if (!str) return null;
    var num = Number(str);
    return isNaN(num) ? null : num;
  }

  function isAmountMatch(userVal, expectedVal) {
    var expStr = String(expectedVal == null ? '' : expectedVal).trim();
    if (!expStr || expStr === '—' || expStr === '-') return true;
    var uNum = parseNumericAmount(userVal);
    var eNum = parseNumericAmount(expStr);
    if (uNum !== null && eNum !== null) {
      return Math.abs(uNum - eNum) < 0.015;
    }
    return String(userVal).trim().toLowerCase() === expStr.toLowerCase();
  }

  function extractAccountTokens(str) {
    var cleaned = String(str == null ? '' : str)
      .toLowerCase()
      .replace(/\(alebo[^)]*\)/g, '')
      .replace(/resp\.|príp\./g, ',');
    return cleaned
      .split(/[,;/&\s]+/)
      .map(function (t) { return t.replace(/[()]/g, '').trim(); })
      .filter(Boolean);
  }

  function tokenMatches(uTok, eTok) {
    if (uTok === eTok) return true;
    if (/x/i.test(eTok)) {
      var pattern = '^' + eTok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/x/gi, '[0-9x]') + '$';
      return new RegExp(pattern, 'i').test(uTok);
    }
    return false;
  }

  function isAccountFieldMatch(userVal, expectedVal) {
    var uTrim = String(userVal == null ? '' : userVal).trim();
    if (!uTrim) return false;
    var eStr = String(expectedVal == null ? '' : expectedVal).trim();
    if (uTrim.toLowerCase().replace(/\s+/g, '') === eStr.toLowerCase().replace(/\s+/g, '')) return true;

    // Handle explicit alternatives like "378 / 315" or "323 / 451 / 459" when noted in hint/text or "alebo"
    if (/\balebo\b/i.test(eStr)) {
      var parts = eStr.split(/\balebo\b/i);
      for (var p = 0; p < parts.length; p++) {
        if (isAccountFieldMatch(userVal, parts[p])) return true;
      }
    }

    var uTokens = extractAccountTokens(uTrim);
    var eTokens = extractAccountTokens(eStr);
    if (uTokens.length === 0 || uTokens.length !== eTokens.length) return false;

    var used = [];
    for (var i = 0; i < uTokens.length; i++) {
      var found = false;
      for (var j = 0; j < eTokens.length; j++) {
        if (!used[j] && tokenMatches(uTokens[i], eTokens[j])) {
          used[j] = true;
          found = true;
          break;
        }
      }
      if (!found) return false;
    }
    return true;
  }

  function renderTrainerHTML(ex, showCaseCol) {
    var rowsHtml = ex.rows.map(function (r, idx) {
      var docLabel = showCaseCol && r.caseNo
        ? '<span class="mono">' + esc(r.caseNo) + '</span> ' + esc(r.doc)
        : esc(r.doc);
      var noAmountNeeded = r.amount === '' || r.amount === null || r.amount === '—' || r.amount === '-';
      var amountCell = noAmountNeeded
        ? '<span class="text-muted mono">—</span>'
        : '<input class="train-input amount-input" type="text" data-field="amount" data-expected="' + esc(r.amount) + '" placeholder="Suma €" aria-label="Suma">';

      return (
        '<tr class="trainer-row" data-row-idx="' + idx + '">' +
          '<td class="mono">' + docLabel + '</td>' +
          '<td>' +
            '<div>' + esc(r.text) + '</div>' +
            (r.hint ? '<div class="hint-box hidden" data-hint><strong>Postup:</strong> ' + esc(r.hint) + '</div>' : '') +
            '<div class="feedback-line hidden" data-row-feedback></div>' +
          '</td>' +
          '<td>' + amountCell + '</td>' +
          '<td><input class="train-input" type="text" data-field="md" data-expected="' + esc(r.md) + '" placeholder="MD" aria-label="Má dať"></td>' +
          '<td><input class="train-input" type="text" data-field="d" data-expected="' + esc(r.d) + '" placeholder="D" aria-label="Dal"></td>' +
          '<td>' +
            '<div class="exercise-actions">' +
              '<button type="button" class="btn btn-sm" data-act="reveal-row">Odkryť</button>' +
              (r.hint ? '<button type="button" class="btn btn-sm btn-ghost" data-act="toggle-hint">?</button>' : '') +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    return (
      '<div class="exercise-box" data-trainer-id="' + esc(ex.id) + '">' +
        '<div class="exercise-head">' +
          '<div>' +
            '<h4 class="card-title">' + esc(ex.title) + '</h4>' +
            (ex.description ? '<p class="text-muted" style="margin:0;">' + esc(ex.description) + '</p>' : '') +
          '</div>' +
          '<div class="exercise-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" data-act="check-all">Skontrolovať zadané</button>' +
            '<button type="button" class="btn btn-sm" data-act="reveal-all">Odkryť všetko</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-act="reset-all">Skryť a zopakovať</button>' +
          '</div>' +
        '</div>' +
        '<div class="table-wrap"><table>' +
          '<thead><tr><th>Doklad</th><th>Text prípadu a poznámka</th><th class="text-right">Suma</th><th>MD</th><th>D</th><th>Akcia</th></tr></thead>' +
          '<tbody>' + rowsHtml + '</tbody>' +
        '</table></div>' +
        '<div class="feedback-line hidden" data-trainer-summary></div>' +
      '</div>'
    );
  }

  function bindTrainers(root) {
    var boxes = root.querySelectorAll('.exercise-box');
    for (var i = 0; i < boxes.length; i++) {
      (function (box) {
        box.addEventListener('click', function (e) {
          var btn = e.target.closest('button[data-act]');
          if (!btn) return;
          var act = btn.getAttribute('data-act');

          if (act === 'toggle-hint') {
            var row = btn.closest('.trainer-row');
            var hb = row.querySelector('[data-hint]');
            if (hb) hb.classList.toggle('hidden');
            return;
          }

          if (act === 'reveal-row') {
            revealTrainerRow(btn.closest('.trainer-row'));
            return;
          }

          if (act === 'reveal-all') {
            var rows = box.querySelectorAll('.trainer-row');
            for (var r = 0; r < rows.length; r++) revealTrainerRow(rows[r]);
            showTrainerSummary(box, 'Všetky riešenia a postupy výpočtu boli odkryté.', false);
            return;
          }

          if (act === 'reset-all') {
            var inputs = box.querySelectorAll('.train-input');
            for (var k = 0; k < inputs.length; k++) {
              inputs[k].value = '';
              inputs[k].classList.remove('is-correct', 'is-wrong');
            }
            var hints = box.querySelectorAll('[data-hint], [data-row-feedback]');
            for (var h = 0; h < hints.length; h++) hints[h].classList.add('hidden');
            var sum = box.querySelector('[data-trainer-summary]');
            if (sum) sum.classList.add('hidden');
            return;
          }

          if (act === 'check-all') {
            checkTrainerAll(box);
          }
        });

        box.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' && e.target && e.target.classList.contains('train-input')) {
            e.preventDefault();
            var row = e.target.closest('.trainer-row');
            if (row) checkTrainerRow(row);
          }
        });
      })(boxes[i]);
    }
  }

  function revealTrainerRow(row) {
    var inputs = row.querySelectorAll('.train-input');
    for (var i = 0; i < inputs.length; i++) {
      var exp = inputs[i].getAttribute('data-expected');
      inputs[i].value = exp;
      inputs[i].classList.remove('is-wrong');
      inputs[i].classList.add('is-correct');
    }
    var hb = row.querySelector('[data-hint]');
    if (hb) hb.classList.remove('hidden');
    var fb = row.querySelector('[data-row-feedback]');
    if (fb) fb.classList.add('hidden');
  }

  function checkTrainerRow(row) {
    var inputs = row.querySelectorAll('.train-input');
    var rowOk = true;
    var expectedParts = [];
    for (var j = 0; j < inputs.length; j++) {
      var inp = inputs[j];
      var field = inp.getAttribute('data-field');
      var exp = inp.getAttribute('data-expected');
      var val = inp.value;
      var matched = field === 'amount' ? isAccountOrAmount(val, exp, true) : isAccountOrAmount(val, exp, false);
      inp.classList.remove('is-correct', 'is-wrong');
      inp.classList.add(matched ? 'is-correct' : 'is-wrong');
      if (!matched) {
        rowOk = false;
        expectedParts.push(field.toUpperCase() + ': ' + exp);
      }
    }
    var fb = row.querySelector('[data-row-feedback]');
    if (fb) {
      fb.classList.remove('hidden', 'feedback-ok', 'feedback-wrong');
      if (rowOk) {
        fb.textContent = 'Správne!';
        fb.classList.add('feedback-ok');
      } else {
        fb.textContent = 'Očakávané: ' + expectedParts.join(' | ');
        fb.classList.add('feedback-wrong');
      }
    }
    return rowOk;
  }

  function checkTrainerAll(box) {
    var rows = box.querySelectorAll('.trainer-row');
    var okRows = 0;
    var filledRows = 0;
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var inputs = row.querySelectorAll('.train-input');
      var hasAny = false;
      for (var k = 0; k < inputs.length; k++) {
        if (inputs[k].value.trim() !== '') {
          hasAny = true;
          break;
        }
      }
      if (!hasAny) {
        for (var c = 0; c < inputs.length; c++) inputs[c].classList.remove('is-correct', 'is-wrong');
        var emptyFb = row.querySelector('[data-row-feedback]');
        if (emptyFb) emptyFb.classList.add('hidden');
        continue;
      }
      filledRows++;
      if (checkTrainerRow(row)) okRows++;
    }
    if (filledRows === 0) {
      showTrainerSummary(box, 'Najprv vyplňte aspoň jeden riadok alebo použite tlačidlo Odkryť.', false);
      return;
    }
    var unfilled = rows.length - filledRows;
    var msg = 'Skontrolovaných vyplnených riadkov: ' + okRows + ' / ' + filledRows + ' správne' +
      (unfilled > 0 ? ' (nevyplnených: ' + unfilled + ').' : '.');
    showTrainerSummary(box, msg, okRows === filledRows);
  }

  function isAccountOrAmount(val, exp, isAmt) {
    return isAmt ? isAmountMatch(val, exp) : isAccountFieldMatch(val, exp);
  }

  function showTrainerSummary(box, msg, isAllOk) {
    var sum = box.querySelector('[data-trainer-summary]');
    if (!sum) return;
    sum.textContent = msg;
    sum.classList.remove('hidden', 'feedback-ok', 'feedback-wrong');
    sum.classList.add(isAllOk ? 'feedback-ok' : 'feedback-wrong');
  }

  // ---------- Shared Quiz Engine ----------
  function prepareQuizOptions(q) {
    var entries = q.options.map(function (opt, oIdx) {
      return { text: opt, isCorrect: oIdx === q.correct };
    });
    if (!q.author) {
      entries = shuffleArray(entries);
    }
    var correctIdx = 0;
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isCorrect) {
        correctIdx = i;
        break;
      }
    }
    return { options: entries, correct: correctIdx };
  }

  function renderQuizSection(questions, opts) {
    if (!questions.length) {
      return '<div class="callout callout-info">Pre túto časť zatiaľ nie sú k dispozícii žiadne otázky.</div>';
    }
    var typeNames = { teoria: 'Teória', predkontacia: 'Predkontácia', vypocet: 'Výpočet' };
    var cards = questions.map(function (q, idx) {
      var prep = prepareQuizOptions(q);
      var metaLeft = q.author
        ? ('Otázka ' + (idx + 1) + ' / ' + questions.length + ' · ' + esc(q.author))
        : ('Otázka ' + (idx + 1) + ' / ' + questions.length + ' · Modul ' + q.moduleId);
      var pillText = q.author
        ? (STUDENT_TOPIC_LABELS[q.topic] || q.topic)
        : (typeNames[q.type] || q.type);
      var expTitle = q.author ? 'Zdôvodnenie:' : 'Vysvetlenie:';
      var expBody = q.explanation ? esc(q.explanation) : 'Bez zdôvodnenia v zdrojovom CSV.';
      var noteHtml = q.note
        ? '<div style="margin-top:0.35rem;color:var(--warn);"><strong>Poznámka:</strong> ' + esc(q.note) + '</div>'
        : '';
      return (
        '<div class="quiz-card" data-q-id="' + esc(q.id) + '" data-correct="' + prep.correct + '" data-module-id="' + esc(q.moduleId || q.topic || '') + '">' +
          '<div class="quiz-meta">' +
            '<span>' + metaLeft + '</span>' +
            '<span class="pill">' + esc(pillText) + '</span>' +
          '</div>' +
          '<div class="quiz-question">' + esc(q.question) + '</div>' +
          '<div class="quiz-options">' +
            prep.options.map(function (opt, oIdx) {
              return '<button type="button" class="quiz-opt" data-opt-idx="' + oIdx + '">' + String.fromCharCode(65 + oIdx) + ') ' + esc(opt.text) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="quiz-explain hidden"><strong>' + expTitle + '</strong> ' + expBody + noteHtml + '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="exercise-box" data-quiz-root="1">' +
        '<div class="exercise-head">' +
          '<div>' +
            '<h3 class="card-title" style="margin:0;">' + esc(opts.title) + '</h3>' +
            '<div class="text-muted" data-quiz-score>Zodpovedané: 0 / ' + questions.length + ' · Správne: 0</div>' +
          '</div>' +
          '<button type="button" class="btn btn-sm" data-quiz-reset>Opakovať test</button>' +
        '</div>' +
        cards +
        '<div class="hidden" data-quiz-final></div>' +
      '</div>'
    );
  }

  function bindQuiz(root, onComplete) {
    var box = root.querySelector('[data-quiz-root]');
    if (!box) return;
    var cards = box.querySelectorAll('.quiz-card');
    var answered = 0;
    var correctCount = 0;

    box.addEventListener('click', function (e) {
      if (e.target.matches('[data-quiz-reset]')) {
        onComplete(null, true);
        return;
      }
      var btn = e.target.closest('.quiz-opt');
      if (!btn || btn.disabled) return;
      var card = btn.closest('.quiz-card');
      var chosen = Number(btn.getAttribute('data-opt-idx'));
      var correctIdx = Number(card.getAttribute('data-correct'));
      var opts = card.querySelectorAll('.quiz-opt');

      for (var i = 0; i < opts.length; i++) {
        opts[i].disabled = true;
        if (i === correctIdx) opts[i].classList.add('opt-correct');
      }
      if (chosen !== correctIdx) {
        btn.classList.add('opt-wrong');
      } else {
        correctCount++;
      }
      answered++;
      var expEl = card.querySelector('.quiz-explain');
      if (expEl) expEl.classList.remove('hidden');

      var scoreEl = box.querySelector('[data-quiz-score]');
      scoreEl.textContent = 'Zodpovedané: ' + answered + ' / ' + cards.length + ' · Správne: ' + correctCount;

      if (answered === cards.length) {
        var pct = Math.round((correctCount / cards.length) * 100);
        var fin = box.querySelector('[data-quiz-final]');
        fin.className = 'callout ' + (pct >= 70 ? 'callout-info' : 'callout-warning');
        fin.innerHTML = '<strong>Kvíz dokončený:</strong> ' + correctCount + ' / ' + cards.length + ' (' + pct + ' %).';
        onComplete({ best: correctCount, total: cards.length, pct: pct }, false);
      }
    });
  }

  // ---------- Views ----------
  function renderDashboard(main) {
    var mods = getAllModulesMeta();
    var doneCount = state.completedModules.length;
    var totalQuizzes = (DATA.quizzes || []).length;
    var totalCards = (DATA.flashcards || []).length;
    var knownCount = state.knownCards.length;

    var cardsHtml = mods.map(function (m) {
      var done = state.completedModules.indexOf(m.id) !== -1;
      var qs = state.quizBestScores[m.id];
      var qText = qs ? ('Kvíz: ' + qs.best + '/' + qs.total) : 'Kvíz: zatiaľ neabsolvovaný';
      return (
        '<div class="card module-card">' +
          '<div>' +
            '<div class="module-card-top">' +
              '<span class="pill pill-primary">Modul ' + m.id + '</span>' +
              (done ? '<span class="pill pill-ok">Splnené ✓</span>' : '<span class="pill">Rozpracované</span>') +
            '</div>' +
            '<h3 class="card-title" style="margin-top:0.55rem;">' + esc(m.title) + '</h3>' +
            '<p class="text-muted" style="font-size:0.86rem;margin:0;">' + esc(m.subtitle) + '</p>' +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;padding-top:0.5rem;border-top:1px solid var(--border);">' +
            '<span class="text-muted" style="font-size:0.8rem;">' + esc(qText) + '</span>' +
            '<a href="#module-' + m.id + '" class="btn btn-primary btn-sm">Študovať →</a>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<div class="page-kicker">Príprava na skúšku · 2026</div>' +
          '<h2 class="page-title">Finančné účtovníctvo (podvojné účtovníctvo SK)</h2>' +
          '<p class="page-subtitle">Kompletné poznámky, porovnávacie tabuľky, predkontácie, trenažér príkladov, AGROFARMA a kvízy spracované výhradne podľa podkladov.</p>' +
        '</div>' +
        '<div class="exercise-actions">' +
          '<a href="#exam" class="btn btn-primary">Súhrnný skúškový test</a>' +
          '<a href="#student-quiz" class="btn">Študentské otázky (' + (DATA.studentQuizzes || []).length + ')</a>' +
          '<a href="#accounts" class="btn">Účtový rozvrh</a>' +
        '</div>' +
      '</div>' +

      '<div class="stat-strip">' +
        '<div class="stat-card"><div class="stat-label">Splnené moduly</div><div class="stat-value">' + doneCount + ' / 9</div></div>' +
        '<div class="stat-card"><div class="stat-label">Skúškové otázky</div><div class="stat-value">' + totalQuizzes + '</div></div>' +
        '<div class="stat-card"><div class="stat-label">Študentské otázky</div><div class="stat-value">' + (DATA.studentQuizzes || []).length + '</div></div>' +
        '<div class="stat-card"><div class="stat-label">Zvládnuté kartičky</div><div class="stat-value">' + knownCount + ' / ' + totalCards + '</div></div>' +
        '<div class="stat-card"><div class="stat-label">Skúškový test</div><div class="stat-value">' + (state.examBestScore ? (state.examBestScore.best + '/' + state.examBestScore.total) : '—') + '</div></div>' +
      '</div>' +

      '<div class="grid-cards">' + cardsHtml + '</div>'
    );
  }

  function renderStandardModule(main, mod) {
    var tab = activeTabs[mod.id] || 'summary';
    var isDone = state.completedModules.indexOf(mod.id) !== -1;
    var modQuestions = (DATA.quizzes || []).filter(function (q) { return q.moduleId === mod.id; });

    var bodyHtml = '';
    if (tab === 'summary') {
      var objHtml = mod.objectives && mod.objectives.length
        ? '<div class="card section-block"><h3 class="card-title">Čo musíte ovládať na skúšku</h3><ul>' +
            mod.objectives.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') +
          '</ul></div>'
        : '';
      bodyHtml = objHtml + mod.sections.map(renderSection).join('');
    } else if (tab === 'training') {
      bodyHtml = '<p class="text-muted">Stĺpce <strong>Suma</strong>, <strong>MD</strong> a <strong>D</strong> sú skryté. Zadajte riešenie a kliknite na <em>Skontrolovať zadané</em> alebo si príklad odkryte po riadkoch.</p>' +
        mod.exercises.map(function (ex) { return renderTrainerHTML(ex, false); }).join('');
    } else if (tab === 'quiz') {
      bodyHtml = renderQuizSection(modQuestions, { title: 'Kvíz k téme: ' + mod.shortTitle });
    }

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<div class="page-kicker">Modul ' + mod.id + '</div>' +
          '<h2 class="page-title">' + esc(mod.title) + '</h2>' +
          '<p class="page-subtitle">' + esc(mod.subtitle) + '</p>' +
        '</div>' +
        '<button type="button" id="toggle-complete-btn" class="btn ' + (isDone ? 'btn-ok' : '') + '">' +
          (isDone ? 'Splnené ✓' : 'Označiť modul ako splnený') +
        '</button>' +
      '</div>' +

      '<div class="tabs">' +
        '<button type="button" class="tab-btn ' + (tab === 'summary' ? 'active' : '') + '" data-tab="summary">Zhrnutie a predkontácie</button>' +
        '<button type="button" class="tab-btn ' + (tab === 'training' ? 'active' : '') + '" data-tab="training">Tréning príkladov (' + mod.exercises.length + ')</button>' +
        '<button type="button" class="tab-btn ' + (tab === 'quiz' ? 'active' : '') + '" data-tab="quiz">Kvíz k téme (' + modQuestions.length + ')</button>' +
      '</div>' +

      '<div id="module-body">' + bodyHtml + '</div>'
    );

    bindCommonModuleEvents(main, mod.id, function () { renderStandardModule(main, mod); });
    if (tab === 'training') bindTrainers(main);
    if (tab === 'quiz') {
      bindQuiz(main, function (res, isReset) {
        if (isReset) {
          renderStandardModule(main, mod);
          return;
        }
        var prev = state.quizBestScores[mod.id];
        if (!prev || res.best > prev.best) {
          state.quizBestScores[mod.id] = { best: res.best, total: res.total };
          saveState();
          renderSidebar('module-' + mod.id);
        }
      });
    }
  }

  function renderAgrofarmaModule(main) {
    var af = DATA.agrofarma;
    var tab = activeTabs[9] || 'journal';
    var isDone = state.completedModules.indexOf(9) !== -1;
    var afQuestions = (DATA.quizzes || []).filter(function (q) { return q.moduleId === 9; });

    var bodyHtml = '';
    if (tab === 'opening') {
      var aRows = af.openingBalances701.filter(function (r) { return r.md > 0; });
      var pRows = af.openingBalances701.filter(function (r) { return r.d > 0; });
      var sumA = aRows.reduce(function (s, r) { return s + r.md; }, 0);
      var sumP = pRows.reduce(function (s, r) { return s + r.d; }, 0);
      bodyHtml =
        '<div class="callout callout-info">' + esc(af.assignment) + '</div>' +
        '<div class="two-col-grid">' +
          '<div class="table-wrap"><table><thead><tr><th colspan="3">701 – Aktíva (otvárajú sa na MD príslušných účtov / D 701)</th></tr><tr><th>Účet</th><th>Názov</th><th class="text-right">Suma</th></tr></thead><tbody>' +
            aRows.map(function (r) { return '<tr><td class="mono">' + esc(r.code) + '</td><td>' + esc(r.name) + '</td><td class="mono text-right">' + fmtEur(r.md) + '</td></tr>'; }).join('') +
            '<tr class="row-total"><td colspan="2">Súčet aktív 701</td><td class="mono text-right">' + fmtEur(sumA) + '</td></tr>' +
          '</tbody></table></div>' +
          '<div class="table-wrap"><table><thead><tr><th colspan="3">701 – Pasíva (otvárajú sa na MD 701 / D príslušných účtov)</th></tr><tr><th>Účet</th><th>Názov</th><th class="text-right">Suma</th></tr></thead><tbody>' +
            pRows.map(function (r) { return '<tr><td class="mono">' + esc(r.code) + '</td><td>' + esc(r.name) + '</td><td class="text-right mono">' + fmtEur(r.d) + '</td></tr>'; }).join('') +
            '<tr class="row-total"><td colspan="2">Súčet pasív 701</td><td class="mono text-right">' + fmtEur(sumP) + '</td></tr>' +
          '</tbody></table></div>' +
        '</div>' +
        '<div class="card"><h4 class="card-title">Otvárací zápis v denníku (prípad 0)</h4>' +
          '<p class="mono" style="margin:0;">' + esc(af.openingRow.doc) + ' | ' + esc(af.openingRow.text) + ' | <strong>Suma: ' + fmtRawAmount(af.openingRow.amount) + '</strong> | MD: ' + esc(af.openingRow.md) + ' | D: ' + esc(af.openingRow.d) + '</p>' +
        '</div>';
    } else if (tab === 'journal') {
      var trainerObj = {
        id: 'af-journal',
        title: 'Účtovný denník AGROFARMA, s. r. o. (22 prípadov)',
        description: 'Účtovanie zásob spôsobom A, sadzba DPH 23 %. Doplňte sumy, MD a D alebo si riadky postupne odkrývajte.',
        rows: af.journalEntries
      };
      bodyHtml = renderTrainerHTML(trainerObj, true);
    } else if (tab === 'is710') {
      var is = af.incomeStatement710;
      bodyHtml =
        '<div class="two-col-grid">' +
          '<div class="table-wrap"><table><thead><tr><th colspan="3">710 – Náklady (MD)</th></tr><tr><th>Účet</th><th>Názov</th><th class="text-right">Suma</th></tr></thead><tbody>' +
            is.expenses.map(function (r) { return '<tr><td class="mono">' + esc(r.code) + '</td><td>' + esc(r.name) + '</td><td class="mono text-right">' + fmtEur(r.amount) + '</td></tr>'; }).join('') +
            '<tr class="row-total"><td colspan="2">Súčet nákladov</td><td class="mono text-right">' + fmtEur(is.expenses.reduce(function (s, x) { return s + x.amount; }, 0)) + '</td></tr>' +
          '</tbody></table></div>' +
          '<div class="table-wrap"><table><thead><tr><th colspan="3">710 – Výnosy a výsledok hospodárenia (D)</th></tr><tr><th>Účet</th><th>Názov</th><th class="text-right">Suma</th></tr></thead><tbody>' +
            is.revenues.map(function (r) { return '<tr><td class="mono">' + esc(r.code) + '</td><td>' + esc(r.name) + '</td><td class="mono text-right">' + fmtEur(r.amount) + '</td></tr>'; }).join('') +
            '<tr><td class="mono">' + esc(is.loss.code) + '</td><td><strong>' + esc(is.loss.name) + '</strong></td><td class="mono text-right"><strong>' + fmtEur(is.loss.amount) + '</strong></td></tr>' +
            '<tr class="row-total"><td colspan="2">Kontrolný súčet 710 (MD = D)</td><td class="mono text-right">' + fmtEur(is.total) + '</td></tr>' +
          '</tbody></table></div>' +
        '</div>' +
        '<div class="callout callout-warning">Výsledkom hospodárenia je <strong>strata ' + fmtEur(is.loss.amount) + '</strong>. Uzavretie na Konečný účet súvahový sa účtuje zápisom <strong>702 / 710</strong>.</div>';
    } else if (tab === 'closing702') {
      var c702A = af.closingBalances702.filter(function (r) { return r.md > 0; });
      var c702P = af.closingBalances702.filter(function (r) { return r.d > 0; });
      var sum702A = c702A.reduce(function (s, r) { return s + r.md; }, 0);
      var sum702P = c702P.reduce(function (s, r) { return s + r.d; }, 0);
      var nb = af.netBalanceCheck;
      bodyHtml =
        '<div class="two-col-grid">' +
          '<div class="table-wrap"><table><thead><tr><th colspan="3">702 – Konečné zostatky aktív a strata (MD)</th></tr><tr><th>Účet</th><th>Názov</th><th class="text-right">Suma</th></tr></thead><tbody>' +
            c702A.map(function (r) { return '<tr><td class="mono">' + esc(r.code) + '</td><td>' + esc(r.name) + '</td><td class="mono text-right">' + fmtEur(r.md) + '</td></tr>'; }).join('') +
            '<tr class="row-total"><td colspan="2">Obrat MD účtu 702</td><td class="mono text-right">' + fmtEur(sum702A) + '</td></tr>' +
          '</tbody></table></div>' +
          '<div class="table-wrap"><table><thead><tr><th colspan="3">702 – Pasíva, oprávky a OP (D)</th></tr><tr><th>Účet</th><th>Názov</th><th class="text-right">Suma</th></tr></thead><tbody>' +
            c702P.map(function (r) { return '<tr><td class="mono">' + esc(r.code) + '</td><td>' + esc(r.name) + '</td><td class="mono text-right">' + fmtEur(r.d) + '</td></tr>'; }).join('') +
            '<tr class="row-total"><td colspan="2">Obrat D účtu 702</td><td class="mono text-right">' + fmtEur(sum702P) + '</td></tr>' +
          '</tbody></table></div>' +
        '</div>' +
        '<div class="card"><h4 class="card-title">Kontrola zostavenia Súvahy v netto ocenení</h4>' +
          '<div class="table-wrap" style="margin-bottom:0;"><table>' +
            '<thead><tr><th>Strana Aktív (netto)</th><th class="text-right">Suma</th><th>Strana Pasív</th><th class="text-right">Suma</th></tr></thead>' +
            '<tbody>' +
              '<tr><td>Aktíva brutto (bez straty)</td><td class="mono text-right">' + fmtEur(nb.assetsGross) + '</td><td>Vlastné imanie po strate (411, 417 − strata 8 854 €)</td><td class="mono text-right">' + fmtEur(nb.equityAfterLoss) + '</td></tr>' +
              '<tr><td>− Oprávky k samostatným hnuteľným veciam (082)</td><td class="mono text-right">−' + fmtEur(nb.opravky082) + '</td><td>Záväzky (321, 474)</td><td class="mono text-right">' + fmtEur(nb.liabilities321_474) + '</td></tr>' +
              '<tr><td>− Opravná položka k pohľadávkam (391)</td><td class="mono text-right">−' + fmtEur(nb.op391) + '</td><td>Výnosy budúcich období (384 – dotácia na traktor)</td><td class="mono text-right">' + fmtEur(nb.accruals384) + '</td></tr>' +
              '<tr class="row-total"><td>Súčet Aktíva NETTO</td><td class="mono text-right">' + fmtEur(nb.assetsNet) + '</td><td>Súčet Pasíva</td><td class="mono text-right">' + fmtEur(nb.liabilitiesNet) + '</td></tr>' +
            '</tbody>' +
          '</table></div>' +
        '</div>';
    } else if (tab === 'quiz') {
      bodyHtml = renderQuizSection(afQuestions, { title: 'Kvíz k príkladu AGROFARMA, s. r. o.' });
    }

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<div class="page-kicker">Modul 9 · Komplexný príklad</div>' +
          '<h2 class="page-title">' + esc(af.title) + '</h2>' +
          '<p class="page-subtitle">' + esc(af.subtitle) + '</p>' +
        '</div>' +
        '<button type="button" id="toggle-complete-btn" class="btn ' + (isDone ? 'btn-ok' : '') + '">' +
          (isDone ? 'Splnené ✓' : 'Označiť modul ako splnený') +
        '</button>' +
      '</div>' +

      '<div class="tabs">' +
        '<button type="button" class="tab-btn ' + (tab === 'opening' ? 'active' : '') + '" data-tab="opening">Začiatočné stavy (701)</button>' +
        '<button type="button" class="tab-btn ' + (tab === 'journal' ? 'active' : '') + '" data-tab="journal">Denník – 22 prípadov (Tréning)</button>' +
        '<button type="button" class="tab-btn ' + (tab === 'is710' ? 'active' : '') + '" data-tab="is710">Účet ziskov a strát (710)</button>' +
        '<button type="button" class="tab-btn ' + (tab === 'closing702' ? 'active' : '') + '" data-tab="closing702">Konečný účet (702) a Súvaha netto</button>' +
        '<button type="button" class="tab-btn ' + (tab === 'quiz' ? 'active' : '') + '" data-tab="quiz">Kvíz k AGROFARMA (' + afQuestions.length + ')</button>' +
      '</div>' +

      '<div id="module-body">' + bodyHtml + '</div>'
    );

    bindCommonModuleEvents(main, 9, function () { renderAgrofarmaModule(main); });
    if (tab === 'journal') bindTrainers(main);
    if (tab === 'quiz') {
      bindQuiz(main, function (res, isReset) {
        if (isReset) {
          renderAgrofarmaModule(main);
          return;
        }
        var prev = state.quizBestScores[9];
        if (!prev || res.best > prev.best) {
          state.quizBestScores[9] = { best: res.best, total: res.total };
          saveState();
          renderSidebar('module-9');
        }
      });
    }
  }

  function bindCommonModuleEvents(main, moduleId, rerender) {
    var tabs = main.querySelectorAll('.tab-btn[data-tab]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        activeTabs[moduleId] = this.getAttribute('data-tab');
        rerender();
      });
    }
    var compBtn = document.getElementById('toggle-complete-btn');
    if (compBtn) {
      compBtn.addEventListener('click', function () {
        var idx = state.completedModules.indexOf(moduleId);
        var nowDone = idx === -1;
        if (nowDone) state.completedModules.push(moduleId);
        else state.completedModules.splice(idx, 1);
        saveState();
        renderSidebar('module-' + moduleId);
        compBtn.classList.toggle('btn-ok', nowDone);
        compBtn.textContent = nowDone ? 'Splnené ✓' : 'Označiť modul ako splnený';
      });
    }
  }

  // ---------- Combined Exam & Student Quiz Views ----------
  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function isBetterScore(next, prev) {
    if (!prev || !prev.total) return true;
    var prevPct = Math.round((prev.best / prev.total) * 100);
    return next.pct > prevPct || (next.pct === prevPct && next.total >= prev.total);
  }

  function pickExamQuestions() {
    var pool = shuffleArray((DATA.quizzes || []).filter(function (q) {
      return examState.moduleFilter === 'all' || String(q.moduleId) === String(examState.moduleFilter);
    }));
    var limit = examState.count === 'all' ? pool.length : Math.min(Number(examState.count), pool.length);
    examState.questions = pool.slice(0, limit);
  }

  function renderExamView(main) {
    if (!examState.questions.length) pickExamQuestions();
    var modOpts = '<option value="all">Všetky moduly (1–9)</option>' +
      getAllModulesMeta().map(function (m) {
        return '<option value="' + m.id + '"' + (String(examState.moduleFilter) === String(m.id) ? ' selected' : '') + '>Modul ' + m.id + ': ' + esc(m.shortTitle) + '</option>';
      }).join('');

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<div class="page-kicker">Testovanie</div>' +
          '<h2 class="page-title">Súhrnný skúškový test</h2>' +
          '<p class="page-subtitle">Náhodne vybraný mix teoretických otázok, predkontácií (MD/D) a výpočtov zo všetkých modulov.</p>' +
        '</div>' +
      '</div>' +
      '<div class="toolbar">' +
        '<label>Počet otázok: <select id="exam-count" class="control-select">' +
          '<option value="25"' + (String(examState.count) === '25' ? ' selected' : '') + '>25 otázok</option>' +
          '<option value="45"' + (String(examState.count) === '45' ? ' selected' : '') + '>45 otázok</option>' +
          '<option value="all"' + (String(examState.count) === 'all' ? ' selected' : '') + '>Všetky (' + (DATA.quizzes || []).length + ')</option>' +
        '</select></label>' +
        '<label>Rozsah: <select id="exam-mod" class="control-select">' + modOpts + '</select></label>' +
        '<button type="button" id="exam-new-btn" class="btn btn-primary">Vygenerovať nový test</button>' +
      '</div>' +
      '<div id="exam-body">' +
        renderQuizSection(examState.questions, { title: 'Skúškový test (' + examState.questions.length + ' otázok)' }) +
      '</div>'
    );

    document.getElementById('exam-count').addEventListener('change', function () {
      examState.count = this.value;
      pickExamQuestions();
      renderExamView(main);
    });
    document.getElementById('exam-mod').addEventListener('change', function () {
      examState.moduleFilter = this.value;
      pickExamQuestions();
      renderExamView(main);
    });
    document.getElementById('exam-new-btn').addEventListener('click', function () {
      pickExamQuestions();
      renderExamView(main);
    });

    bindQuiz(main, function (res, isReset) {
      if (isReset) {
        pickExamQuestions();
        renderExamView(main);
        return;
      }
      if (examState.moduleFilter === 'all') {
        if (isBetterScore(res, state.examBestScore)) {
          state.examBestScore = { best: res.best, total: res.total };
          saveState();
          renderSidebar('exam');
        }
      }
    });
  }

  function pickStudentQuestions() {
    var qText = studentQuizState.query.trim().toLowerCase();
    var filtered = (DATA.studentQuizzes || []).filter(function (item) {
      if (studentQuizState.topic !== 'all' && item.topic !== studentQuizState.topic) return false;
      if (qText) {
        var hay = (item.author + ' ' + item.question + ' ' + item.options.join(' ') + ' ' + item.explanation).toLowerCase();
        if (hay.indexOf(qText) === -1) return false;
      }
      return true;
    });

    if (studentQuizState.mode === 'all-seq') {
      studentQuizState.questions = filtered;
    } else {
      var shuffled = shuffleArray(filtered);
      var limit = studentQuizState.mode === 'rand-20' ? 20
        : (studentQuizState.mode === 'rand-40' ? 40 : shuffled.length);
      studentQuizState.questions = shuffled.slice(0, Math.min(limit, shuffled.length));
    }
  }

  function renderStudentQuizView(main) {
    var allSq = DATA.studentQuizzes || [];
    var topicCounts = {};
    allSq.forEach(function (q) { topicCounts[q.topic] = (topicCounts[q.topic] || 0) + 1; });

    var topicOrder = ['op', 'rezervy', 'cp', 'prenajom', 'vseobecne'];
    var topicOpts = '<option value="all">Všetky okruhy (' + allSq.length + ')</option>' +
      topicOrder.map(function (t) {
        return '<option value="' + t + '"' + (studentQuizState.topic === t ? ' selected' : '') + '>' +
          esc(STUDENT_TOPIC_LABELS[t] || t) + ' (' + (topicCounts[t] || 0) + ')</option>';
      }).join('');

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<div class="page-kicker">Študentská banka otázok</div>' +
          '<h2 class="page-title">Študentské otázky (' + allSq.length + ')</h2>' +
          '<p class="page-subtitle">Otázky vytvorené študentmi zo 4 okruhov: Opravné položky, Rezervy a ČR, Cenné papiere a Finančný prenájom.</p>' +
        '</div>' +
      '</div>' +
      '<div class="toolbar">' +
        '<select id="sq-topic" class="control-select" aria-label="Okruh otázok">' + topicOpts + '</select>' +
        '<select id="sq-mode" class="control-select" aria-label="Režim zobrazenia">' +
          '<option value="all-seq"' + (studentQuizState.mode === 'all-seq' ? ' selected' : '') + '>Všetky vyfiltrované (poradie)</option>' +
          '<option value="all-rand"' + (studentQuizState.mode === 'all-rand' ? ' selected' : '') + '>Všetky vyfiltrované (náhodne)</option>' +
          '<option value="rand-20"' + (studentQuizState.mode === 'rand-20' ? ' selected' : '') + '>Náhodných 20</option>' +
          '<option value="rand-40"' + (studentQuizState.mode === 'rand-40' ? ' selected' : '') + '>Náhodných 40</option>' +
        '</select>' +
        '<input type="search" id="sq-search" class="control-input" style="flex:1;" placeholder="Hľadať otázku alebo autora (napr. Schneider)..." value="' + esc(studentQuizState.query) + '" aria-label="Hľadať v študentských otázkach">' +
        '<button type="button" id="sq-refresh" class="btn btn-primary">Obnoviť / Zamiešať</button>' +
      '</div>' +
      '<div id="sq-quiz-body"></div>'
    );

    function updateStudentQuizBody() {
      pickStudentQuestions();
      var body = document.getElementById('sq-quiz-body');
      body.innerHTML = renderQuizSection(studentQuizState.questions, {
        title: 'Precvičovanie študentských otázok (' + studentQuizState.questions.length + ')'
      });
      bindQuiz(body, function (res, isReset) {
        if (isReset) {
          updateStudentQuizBody();
          return;
        }
        if (studentQuizState.topic === 'all' && studentQuizState.query.trim() === '') {
          if (isBetterScore(res, state.studentQuizBest)) {
            state.studentQuizBest = { best: res.best, total: res.total };
            saveState();
            renderSidebar('student-quiz');
          }
        }
      });
    }

    updateStudentQuizBody();

    document.getElementById('sq-topic').addEventListener('change', function () {
      studentQuizState.topic = this.value;
      updateStudentQuizBody();
    });
    document.getElementById('sq-mode').addEventListener('change', function () {
      studentQuizState.mode = this.value;
      updateStudentQuizBody();
    });
    document.getElementById('sq-search').addEventListener('input', function () {
      studentQuizState.query = this.value;
      updateStudentQuizBody();
    });
    document.getElementById('sq-refresh').addEventListener('click', function () {
      updateStudentQuizBody();
    });
  }

  // ---------- Flashcards View ----------
  function getFilteredFlashcards() {
    return (DATA.flashcards || []).filter(function (c) {
      if (flashState.moduleId !== 'all' && String(c.moduleId) !== String(flashState.moduleId)) return false;
      if (flashState.category !== 'all' && c.category !== flashState.category) return false;
      if (flashState.onlyUnknown && state.knownCards.indexOf(c.id) !== -1) return false;
      return true;
    });
  }

  function renderFlashcardsView(main) {
    var list = getFilteredFlashcards();
    if (flashState.index >= list.length) flashState.index = 0;
    var card = list[flashState.index] || null;
    var isKnown = card && state.knownCards.indexOf(card.id) !== -1;

    var modOpts = '<option value="all">Všetky moduly</option>' +
      getAllModulesMeta().map(function (m) {
        return '<option value="' + m.id + '"' + (String(flashState.moduleId) === String(m.id) ? ' selected' : '') + '>' + m.id + '. ' + esc(m.shortTitle) + '</option>';
      }).join('');

    var stageHtml = card ? (
      '<div class="text-muted" style="text-align:center;">Kartička ' + (flashState.index + 1) + ' z ' + list.length + ' · Modul ' + card.moduleId + ' · ' + (card.category === 'ucet' ? 'Účet' : 'Definícia') + (isKnown ? ' · <strong style="color:var(--ok);">Zvládnutá ✓</strong>' : '') + '</div>' +
      '<div class="flashcard-stage">' +
        '<div id="flashcard-el" class="flashcard ' + (flashState.flipped ? 'is-flipped' : '') + '" role="button" tabindex="0" aria-label="Otočiť kartičku">' +
          '<div class="flashcard-face">' +
            '<span class="pill">Kliknutím alebo medzerníkom otočíte</span>' +
            '<div class="flashcard-front-text">' + esc(card.front) + '</div>' +
          '</div>' +
          '<div class="flashcard-face flashcard-back">' +
            '<div class="flashcard-back-text">' + esc(card.back) + '</div>' +
            (card.hint ? '<div class="text-muted" style="font-size:0.86rem;">' + esc(card.hint) + '</div>' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="flashcard-controls">' +
        '<div class="exercise-actions">' +
          '<button type="button" id="fc-prev" class="btn">← Predchádzajúca</button>' +
          '<button type="button" id="fc-flip" class="btn">Otočiť</button>' +
          '<button type="button" id="fc-next" class="btn">Ďalšia →</button>' +
        '</div>' +
        '<div class="exercise-actions">' +
          '<button type="button" id="fc-know" class="btn btn-ok">' + (isKnown ? 'Zrušiť označenie Viem' : 'Viem ✓') + '</button>' +
        '</div>' +
      '</div>'
    ) : '<div class="callout callout-info">Pre zvolený filter nezostali žiadne kartičky.</div>';

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<div class="page-kicker">Rýchle opakovanie</div>' +
          '<h2 class="page-title">Kartičky (Flashcards)</h2>' +
          '<p class="page-subtitle">Čísla účtov, pravidlá účtovania a definície zo všetkých 9 modulov. Klávesy: Medzerník = otočiť, šípky = prepínanie.</p>' +
        '</div>' +
      '</div>' +
      '<div class="toolbar">' +
        '<select id="fc-mod" class="control-select" aria-label="Filter podľa modulu">' + modOpts + '</select>' +
        '<select id="fc-cat" class="control-select" aria-label="Filter podľa typu">' +
          '<option value="all"' + (flashState.category === 'all' ? ' selected' : '') + '>Účty aj definície</option>' +
          '<option value="ucet"' + (flashState.category === 'ucet' ? ' selected' : '') + '>Iba čísla účtov</option>' +
          '<option value="definicia"' + (flashState.category === 'definicia' ? ' selected' : '') + '>Iba definície a limity</option>' +
        '</select>' +
        '<label style="display:inline-flex;align-items:center;gap:0.35rem;cursor:pointer;">' +
          '<input type="checkbox" id="fc-unknown"' + (flashState.onlyUnknown ? ' checked' : '') + '> Len nezvládnuté' +
        '</label>' +
      '</div>' +
      stageHtml
    );

    document.getElementById('fc-mod').addEventListener('change', function () {
      flashState.moduleId = this.value;
      flashState.index = 0;
      flashState.flipped = false;
      renderFlashcardsView(main);
    });
    document.getElementById('fc-cat').addEventListener('change', function () {
      flashState.category = this.value;
      flashState.index = 0;
      flashState.flipped = false;
      renderFlashcardsView(main);
    });
    document.getElementById('fc-unknown').addEventListener('change', function () {
      flashState.onlyUnknown = this.checked;
      flashState.index = 0;
      flashState.flipped = false;
      renderFlashcardsView(main);
    });

    if (card) {
      var flipCard = function () {
        flashState.flipped = !flashState.flipped;
        var el = document.getElementById('flashcard-el');
        if (el) el.classList.toggle('is-flipped', flashState.flipped);
      };
      var fcEl = document.getElementById('flashcard-el');
      fcEl.addEventListener('click', flipCard);
      fcEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          flipCard();
        }
      });
      document.getElementById('fc-flip').addEventListener('click', flipCard);
      document.getElementById('fc-prev').addEventListener('click', function () {
        flashState.index = (flashState.index - 1 + list.length) % list.length;
        flashState.flipped = false;
        renderFlashcardsView(main);
      });
      document.getElementById('fc-next').addEventListener('click', function () {
        flashState.index = (flashState.index + 1) % list.length;
        flashState.flipped = false;
        renderFlashcardsView(main);
      });
      document.getElementById('fc-know').addEventListener('click', function () {
        var idx = state.knownCards.indexOf(card.id);
        if (idx === -1) {
          state.knownCards.push(card.id);
          if (list.length > 1) flashState.index = (flashState.index + 1) % list.length;
        } else {
          state.knownCards.splice(idx, 1);
        }
        flashState.flipped = false;
        saveState();
        renderFlashcardsView(main);
      });
    }
  }

  // ---------- Searchable Chart of Accounts (Page & Quick Drawer) ----------
  function mountAccountsUI(container, isDrawer) {
    var prefix = isDrawer ? 'drawer-acc-' : 'acc-';
    var classOpts = '<option value="all">Všetky triedy (0–7)</option>' +
      Object.keys(CLASS_LABELS).map(function (k) {
        return '<option value="' + k + '"' + (accountFilter.classNum === k ? ' selected' : '') + '>' + esc(CLASS_LABELS[k]) + '</option>';
      }).join('');

    var modOpts = '<option value="all">Všetky moduly</option>' +
      getAllModulesMeta().map(function (m) {
        return '<option value="' + m.id + '"' + (String(accountFilter.moduleId) === String(m.id) ? ' selected' : '') + '>' + m.id + '. ' + esc(m.shortTitle) + '</option>';
      }).join('');

    container.innerHTML = (
      '<div class="toolbar">' +
        '<input type="search" id="' + prefix + 'search" class="control-input" style="flex:1;" placeholder="Hľadať podľa čísla účtu, názvu alebo použitia..." value="' + esc(accountFilter.query) + '" aria-label="Hľadať účet">' +
        '<select id="' + prefix + 'class" class="control-select" aria-label="Filter triedy">' + classOpts + '</select>' +
        '<select id="' + prefix + 'mod" class="control-select" aria-label="Filter modulu">' + modOpts + '</select>' +
      '</div>' +
      '<div class="text-muted" style="font-size:0.82rem;margin-bottom:0.45rem;">Legenda typov: <strong>A</strong> Aktívny · <strong>K</strong> Korekčný k A (pasívny zostatok) · <strong>P</strong> Pasívny · <strong>A/P</strong> Aktívny/Pasívny · <strong>N</strong> Nákladový · <strong>V</strong> Výnosový · <strong>U</strong> Uzávierkový</div>' +
      '<div id="' + prefix + 'count" class="text-muted" style="margin-bottom:0.5rem;"></div>' +
      '<div id="' + prefix + 'table-wrap"></div>'
    );

    function updateTable() {
      var q = accountFilter.query.trim().toLowerCase();
      var rows = (DATA.accounts || []).filter(function (a) {
        if (accountFilter.classNum !== 'all' && a.classNum !== accountFilter.classNum) return false;
        if (accountFilter.moduleId !== 'all' && a.modules.indexOf(Number(accountFilter.moduleId)) === -1) return false;
        if (q) {
          var hay = (a.code + ' ' + a.name + ' ' + a.desc).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      var countEl = document.getElementById(prefix + 'count');
      var wrapEl = document.getElementById(prefix + 'table-wrap');
      if (!countEl || !wrapEl) return;

      countEl.textContent = 'Zobrazených účtov: ' + rows.length + ' z ' + (DATA.accounts || []).length;

      if (isDrawer) {
        wrapEl.innerHTML =
          '<div class="table-wrap"><table>' +
            '<thead><tr><th>Účet</th><th>Názov a použitie</th><th>Typ</th></tr></thead>' +
            '<tbody>' +
              rows.map(function (a) {
                var tCls = 'type-' + a.type.replace('/', '');
                var modBadges = a.modules.map(function (mId) {
                  return '<span class="pill" style="margin-right:0.2rem;font-size:0.7rem;">M' + mId + '</span>';
                }).join('');
                return (
                  '<tr>' +
                    '<td class="mono"><strong>' + esc(a.code) + '</strong></td>' +
                    '<td><div><strong>' + esc(a.name) + '</strong></div><div class="text-muted" style="font-size:0.82rem;margin-top:0.15rem;">' + esc(a.desc) + '</div><div style="margin-top:0.25rem;">' + modBadges + '</div></td>' +
                    '<td><span class="type-badge ' + tCls + '" title="' + esc(TYPE_LABELS[a.type] || a.type) + '">' + esc(a.type) + '</span></td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table></div>';
      } else {
        wrapEl.innerHTML =
          '<div class="table-wrap"><table>' +
            '<thead><tr><th>Účet</th><th>Názov účtu</th><th>Typ</th><th>Použitie a poznámka</th><th>Moduly</th></tr></thead>' +
            '<tbody>' +
              rows.map(function (a) {
                var tCls = 'type-' + a.type.replace('/', '');
                var modLinks = a.modules.map(function (mId) {
                  return '<a href="#module-' + mId + '" class="pill" style="margin-right:0.25rem;">M' + mId + '</a>';
                }).join('');
                return (
                  '<tr>' +
                    '<td class="mono"><strong>' + esc(a.code) + '</strong></td>' +
                    '<td>' + esc(a.name) + '</td>' +
                    '<td><span class="type-badge ' + tCls + '" title="' + esc(TYPE_LABELS[a.type] || a.type) + '">' + esc(a.type) + '</span></td>' +
                    '<td>' + esc(a.desc) + '</td>' +
                    '<td>' + modLinks + '</td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table></div>';
      }
    }

    updateTable();

    document.getElementById(prefix + 'search').addEventListener('input', function () {
      accountFilter.query = this.value;
      updateTable();
    });
    document.getElementById(prefix + 'class').addEventListener('change', function () {
      accountFilter.classNum = this.value;
      updateTable();
    });
    document.getElementById(prefix + 'mod').addEventListener('change', function () {
      accountFilter.moduleId = this.value;
      updateTable();
    });
  }

  function renderAccountsView(main) {
    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<div class="page-kicker">Rýchly prehľad</div>' +
          '<h2 class="page-title">Účtový rozvrh (Tahák)</h2>' +
          '<p class="page-subtitle">Všetky účty použité v prednáškach a príkladoch vrátane typu účtu a príslušnosti k modulom.</p>' +
        '</div>' +
      '</div>' +
      '<div id="accounts-page-body"></div>'
    );
    mountAccountsUI(document.getElementById('accounts-page-body'), false);
  }

  function setAccountsDrawerOpen(open) {
    var drawer = document.getElementById('accounts-drawer');
    var bd = document.getElementById('accounts-backdrop');
    var body = document.getElementById('accounts-drawer-body');
    if (!drawer || !bd || !body) return;
    if (open) {
      setDrawerOpen(false);
      mountAccountsUI(body, true);
    }
    drawer.classList.toggle('open', open);
    bd.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      var inp = document.getElementById('drawer-acc-search');
      if (inp) inp.focus();
    }
  }

  // ---------- Router ----------
  function getRoute() {
    var hash = (window.location.hash || '#dashboard').replace(/^#/, '');
    return hash || 'dashboard';
  }

  function renderRoute() {
    var route = getRoute();
    var main = document.getElementById('app-content');
    setDrawerOpen(false);
    setAccountsDrawerOpen(false);
    var fab = document.getElementById('accounts-fab');
    if (fab) fab.classList.toggle('hidden', route === 'accounts');
    renderSidebar(route);

    if (route === 'dashboard') {
      renderDashboard(main);
    } else if (/^module-([1-9])$/.test(route)) {
      var id = Number(RegExp.$1);
      if (id === 9) renderAgrofarmaModule(main);
      else {
        var mod = getModuleById(id);
        if (mod) renderStandardModule(main, mod);
        else renderDashboard(main);
      }
    } else if (route === 'exam') {
      renderExamView(main);
    } else if (route === 'student-quiz') {
      renderStudentQuizView(main);
    } else if (route === 'flashcards') {
      renderFlashcardsView(main);
    } else if (route === 'accounts') {
      renderAccountsView(main);
    } else {
      renderDashboard(main);
    }

    window.scrollTo(0, 0);
  }

  // ---------- Integrity Self-Check ----------
  window.FU_SELF_CHECK = function () {
    var errors = [];
    var accounts = DATA.accounts || [];
    var modules = DATA.modules || [];
    var af = DATA.agrofarma;
    var quizzes = DATA.quizzes || [];
    var studentQuizzes = DATA.studentQuizzes || [];
    var flashcards = DATA.flashcards || [];

    if (accounts.length < 80) errors.push('Too few accounts: ' + accounts.length);
    var accMap = {};
    accounts.forEach(function (a) { accMap[a.code] = a; });
    if (!accMap['555']) errors.push('Missing account 555');
    ['082', '092', '196', '391'].forEach(function (c) {
      if (!accMap[c] || accMap[c].type !== 'K') errors.push('Contra-asset account ' + c + ' must have type K');
    });
    if (typeof document !== 'undefined' && (!document.getElementById('accounts-drawer') || !document.getElementById('accounts-fab'))) {
      errors.push('Missing quick accounts drawer elements');
    }
    if (modules.length !== 8) errors.push('Expected 8 standard modules, got ' + modules.length);
    for (var i = 0; i < 8; i++) {
      var expectedId = i + 1;
      if (!modules[i] || modules[i].id !== expectedId) errors.push('Missing module ' + expectedId);
      else if (!modules[i].exercises || !modules[i].exercises.length) errors.push('Module ' + expectedId + ' has no exercises');
    }

    if (!af || af.id !== 9) {
      errors.push('Missing module 9 AGROFARMA');
    } else {
      var sum701Md = af.openingBalances701.reduce(function (s, r) { return s + (r.md || 0); }, 0);
      var sum701D = af.openingBalances701.reduce(function (s, r) { return s + (r.d || 0); }, 0);
      if (sum701Md !== 150000 || sum701D !== 150000) errors.push('701 mismatch: ' + sum701Md + ' / ' + sum701D);

      var cases = {};
      af.journalEntries.forEach(function (j) { if (j.caseNo) cases[j.caseNo] = true; });
      if (Object.keys(cases).length !== 22) errors.push('AGROFARMA case count is not 22: ' + Object.keys(cases).length);

      var isExp = af.incomeStatement710.expenses.reduce(function (s, x) { return s + x.amount; }, 0);
      var isRev = af.incomeStatement710.revenues.reduce(function (s, x) { return s + x.amount; }, 0);
      if (isExp !== 25454 || isRev !== 16600 || af.incomeStatement710.loss.amount !== 8854) {
        errors.push('710 mismatch: exp=' + isExp + ', rev=' + isRev + ', loss=' + af.incomeStatement710.loss.amount);
      }

      var sum702Md = af.closingBalances702.reduce(function (s, r) { return s + (r.md || 0); }, 0);
      var sum702D = af.closingBalances702.reduce(function (s, r) { return s + (r.d || 0); }, 0);
      if (sum702Md !== 180196 || sum702D !== 180196) errors.push('702 mismatch: ' + sum702Md + ' / ' + sum702D);

      if (af.netBalanceCheck.assetsNet !== 142792 || af.netBalanceCheck.liabilitiesNet !== 142792) {
        errors.push('Net balance mismatch: ' + af.netBalanceCheck.assetsNet + ' / ' + af.netBalanceCheck.liabilitiesNet);
      }
    }

    var qByMod = {};
    var distinctCorrectIdx = {};
    quizzes.forEach(function (q) {
      qByMod[q.moduleId] = (qByMod[q.moduleId] || 0) + 1;
      if (!Array.isArray(q.options) || q.correct < 0 || q.correct >= q.options.length) {
        errors.push('Invalid quiz question ' + q.id);
      } else {
        var prep = prepareQuizOptions(q);
        if (!prep.options[prep.correct] || prep.options[prep.correct].text !== q.options[q.correct]) {
          errors.push('Option shuffle mismatch on ' + q.id);
        }
        distinctCorrectIdx[prep.correct] = true;
      }
    });
    if (quizzes.length >= 10 && Object.keys(distinctCorrectIdx).length < 3) {
      errors.push('Quiz options did not vary across positions');
    }
    for (var m = 1; m <= 9; m++) {
      if ((qByMod[m] || 0) < 8) errors.push('Module ' + m + ' has fewer than 8 quiz questions');
    }

    if (studentQuizzes.length !== 228) {
      errors.push('Expected 228 student quiz questions, got ' + studentQuizzes.length);
    } else {
      studentQuizzes.forEach(function (sq) {
        if (!sq.id || !sq.topic || !sq.author || !sq.question || !Array.isArray(sq.options) || sq.options.length < 3 || sq.correct < 0 || sq.correct >= sq.options.length) {
          errors.push('Invalid student quiz question ' + (sq && sq.id));
        }
      });
    }

    var fcByMod = {};
    flashcards.forEach(function (c) {
      fcByMod[c.moduleId] = (fcByMod[c.moduleId] || 0) + 1;
      if (!c.front || !c.back) errors.push('Invalid flashcard ' + c.id);
    });
    for (var fm = 1; fm <= 9; fm++) {
      if ((fcByMod[fm] || 0) < 6) errors.push('Module ' + fm + ' has fewer than 6 flashcards');
    }

    return {
      ok: errors.length === 0,
      errors: errors,
      stats: {
        accounts: accounts.length,
        modules: modules.length + (af ? 1 : 0),
        agrofarmaRows: af ? af.journalEntries.length : 0,
        quizzes: quizzes.length,
        studentQuizzes: studentQuizzes.length,
        flashcards: flashcards.length
      }
    };
  };

  // ---------- Bootstrap ----------
  function init() {
    applyTheme();

    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('theme-toggle-mobile').addEventListener('click', toggleTheme);
    document.getElementById('menu-toggle').addEventListener('click', function () {
      var isOpen = document.getElementById('sidebar').classList.contains('open');
      setDrawerOpen(!isOpen);
    });
    document.getElementById('sidebar-backdrop').addEventListener('click', function () {
      setDrawerOpen(false);
    });
    var accFab = document.getElementById('accounts-fab');
    var accMob = document.getElementById('accounts-toggle-mobile');
    var accClose = document.getElementById('accounts-drawer-close');
    var accBd = document.getElementById('accounts-backdrop');
    if (accFab) accFab.addEventListener('click', function () { setAccountsDrawerOpen(true); });
    if (accMob) accMob.addEventListener('click', function () { setAccountsDrawerOpen(true); });
    if (accClose) accClose.addEventListener('click', function () { setAccountsDrawerOpen(false); });
    if (accBd) accBd.addEventListener('click', function () { setAccountsDrawerOpen(false); });

    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href="#accounts"]');
      if (!link) return;
      if (getRoute() !== 'accounts') {
        e.preventDefault();
        setAccountsDrawerOpen(true);
      }
    });

    document.getElementById('reset-progress-btn').addEventListener('click', function () {
      if (window.confirm('Naozaj chcete vymazať uložený progres, skóre kvízov a označené kartičky?')) {
        var keepTheme = state.theme;
        state = cloneDefault();
        state.theme = keepTheme;
        saveState();
        renderRoute();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var accDr = document.getElementById('accounts-drawer');
        if (accDr && accDr.classList.contains('open')) {
          setAccountsDrawerOpen(false);
          return;
        }
        setDrawerOpen(false);
        return;
      }
      if (e.altKey && e.key && e.key.toLowerCase() === 'u') {
        e.preventDefault();
        var dr = document.getElementById('accounts-drawer');
        if (dr) setAccountsDrawerOpen(!dr.classList.contains('open'));
        return;
      }
      if (getRoute() !== 'flashcards') return;
      if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        var fl = document.getElementById('fc-flip');
        if (fl) fl.click();
      } else if (e.code === 'ArrowRight') {
        var nx = document.getElementById('fc-next');
        if (nx) nx.click();
      } else if (e.code === 'ArrowLeft') {
        var pv = document.getElementById('fc-prev');
        if (pv) pv.click();
      }
    });

    window.addEventListener('hashchange', renderRoute);
    renderRoute();

    var sc = window.FU_SELF_CHECK();
    document.body.setAttribute('data-selfcheck', sc.ok ? 'ok' : sc.errors.join(' | '));
    if (!sc.ok) {
      console.error('FU_SELF_CHECK failed:', sc.errors);
      var main = document.getElementById('app-content');
      if (main) {
        main.insertAdjacentHTML('afterbegin', '<div class="callout callout-danger"><strong>Chyba dátovej kontroly:</strong> ' + esc(sc.errors.join('; ')) + '</div>');
      }
    }
  }

  init();
})();
