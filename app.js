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
    prenajom: 'Finančný prenájom a platby',
    druzstvo: 'Družstvo',
    uzavierka: 'Účtovná uzávierka',
    zavierka: 'Účtovná závierka'
  };

  var DEFAULT_STATE = {
    completedModules: [],
    quizBestScores: {},
    examBestScore: null,
    practiceTestBest: null,
    practiceTestSession: null,
    studentQuizBest: null,
    knownCards: [],
    theme: 'light',
    showTrainerAmounts: false,
    trainerDrafts: {},
    quizProgress: {}
  };

  var MAX_IMPORT_BYTES = 2 * 1024 * 1024;
  var state = loadState();
  var activeTabs = {}; // moduleId -> tabKey
  var flashState = { moduleId: 'all', category: 'all', onlyUnknown: false, index: 0, flipped: false };
  var accountFilter = { query: '', classNum: 'all', moduleId: 'all' };
  var examState = { count: 25, moduleFilter: 'all', questions: [] };
  var practiceTestState = { mode: 'mix-1', order: 'random', hideModule: false, exerciseIds: [] };
  var studentQuizState = { topic: 'all', mode: 'all-seq', query: '', questions: [] };

  // ---------- Persistence & Utilities ----------
  function isPlainObj(val) {
    return Boolean(val && typeof val === 'object' && !Array.isArray(val));
  }

  function isSafeKey(k) {
    return typeof k === 'string' && k !== '' && k !== '__proto__' && k !== 'constructor' && k !== 'prototype';
  }

  function normalizeScore(val) {
    if (!isPlainObj(val)) return null;
    var best = Number(val.best);
    var total = Number(val.total);
    if (!isFinite(best) || !isFinite(total)) return null;
    best = Math.floor(best);
    total = Math.floor(total);
    if (total <= 0 || best < 0 || best > total) return null;
    return { best: best, total: total };
  }

  function normalizeState(parsed) {
    var base = cloneDefault();
    if (!isPlainObj(parsed)) return base;

    if (Array.isArray(parsed.completedModules)) {
      var seenMod = {};
      for (var i = 0; i < parsed.completedModules.length; i++) {
        var mId = Number(parsed.completedModules[i]);
        if (mId >= 1 && mId <= 9 && Math.floor(mId) === mId && !seenMod[mId]) {
          seenMod[mId] = true;
          base.completedModules.push(mId);
        }
      }
    }

    if (isPlainObj(parsed.quizBestScores)) {
      Object.keys(parsed.quizBestScores).forEach(function (k) {
        if (!isSafeKey(k)) return;
        var sc = normalizeScore(parsed.quizBestScores[k]);
        if (sc) base.quizBestScores[k] = sc;
      });
    }

    base.examBestScore = normalizeScore(parsed.examBestScore);
    base.practiceTestBest = normalizeScore(parsed.practiceTestBest);
    base.studentQuizBest = normalizeScore(parsed.studentQuizBest);

    if (isPlainObj(parsed.practiceTestSession)) {
      var rawPt = parsed.practiceTestSession;
      var ptIds = Array.isArray(rawPt.exerciseIds)
        ? rawPt.exerciseIds.filter(function (id) { return typeof id === 'string' && id !== ''; })
        : [];
      if (ptIds.length > 0) {
        base.practiceTestSession = {
          mode: (rawPt.mode === 'mix-1' || rawPt.mode === 'quick-4' || rawPt.mode === 'mix-2' || rawPt.mode === 'all') ? rawPt.mode : 'mix-1',
          order: rawPt.order === 'by-module' ? 'by-module' : 'random',
          hideModule: Boolean(rawPt.hideModule),
          exerciseIds: ptIds
        };
      }
    }

    if (Array.isArray(parsed.knownCards)) {
      var seenCard = {};
      for (var c = 0; c < parsed.knownCards.length; c++) {
        var cid = parsed.knownCards[c];
        if (typeof cid === 'string' && cid && !seenCard[cid]) {
          seenCard[cid] = true;
          base.knownCards.push(cid);
        }
      }
    }

    base.theme = parsed.theme === 'dark' ? 'dark' : 'light';
    base.showTrainerAmounts = Boolean(parsed.showTrainerAmounts);

    if (isPlainObj(parsed.trainerDrafts)) {
      Object.keys(parsed.trainerDrafts).forEach(function (tId) {
        if (!isSafeKey(tId) || !isPlainObj(parsed.trainerDrafts[tId])) return;
        var cleanRows = {};
        var hasRow = false;
        Object.keys(parsed.trainerDrafts[tId]).forEach(function (rKey) {
          if (!/^\d+$/.test(rKey)) return;
          var rawRow = parsed.trainerDrafts[tId][rKey];
          if (!isPlainObj(rawRow)) return;
          var cleanRow = {};
          if (typeof rawRow.amount === 'string' && rawRow.amount !== '') cleanRow.amount = rawRow.amount;
          if (typeof rawRow.md === 'string' && rawRow.md !== '') cleanRow.md = rawRow.md;
          if (typeof rawRow.d === 'string' && rawRow.d !== '') cleanRow.d = rawRow.d;
          if (rawRow.status === 'checked' || rawRow.status === 'revealed') cleanRow.status = rawRow.status;
          if (Object.keys(cleanRow).length > 0) {
            cleanRows[rKey] = cleanRow;
            hasRow = true;
          }
        });
        if (hasRow) base.trainerDrafts[tId] = cleanRows;
      });
    }

    if (isPlainObj(parsed.quizProgress)) {
      Object.keys(parsed.quizProgress).forEach(function (sKey) {
        if (!isSafeKey(sKey) || !isPlainObj(parsed.quizProgress[sKey])) return;
        var rawSess = parsed.quizProgress[sKey];
        var cleanAnswers = {};
        var answerCount = 0;
        if (isPlainObj(rawSess.answers)) {
          Object.keys(rawSess.answers).forEach(function (qId) {
            if (!isSafeKey(qId)) return;
            var rawVal = rawSess.answers[qId];
            if (Array.isArray(rawVal)) {
              var seenIdx = {};
              var cleanList = [];
              for (var ai = 0; ai < rawVal.length; ai++) {
                var n = Number(rawVal[ai]);
                if (isFinite(n) && n >= 0 && Math.floor(n) === n && !seenIdx[n]) {
                  seenIdx[n] = true;
                  cleanList.push(n);
                }
              }
              if (cleanList.length > 0) {
                cleanAnswers[qId] = cleanList;
                answerCount++;
              }
            } else {
              var idx = Number(rawVal);
              if (isFinite(idx) && idx >= 0 && Math.floor(idx) === idx) {
                cleanAnswers[qId] = idx;
                answerCount++;
              }
            }
          });
        }
        if (answerCount === 0) return;
        var cleanSess = { answers: cleanAnswers };
        if (Array.isArray(rawSess.questionIds)) {
          cleanSess.questionIds = rawSess.questionIds.filter(function (id) {
            return typeof id === 'string' && id !== '';
          });
        }
        if (rawSess.count === 'all' || rawSess.count === 25 || rawSess.count === 45 || rawSess.count === '25' || rawSess.count === '45') {
          cleanSess.count = rawSess.count;
        }
        if (typeof rawSess.moduleFilter === 'string' || typeof rawSess.moduleFilter === 'number') {
          cleanSess.moduleFilter = String(rawSess.moduleFilter);
        }
        if (typeof rawSess.topic === 'string') cleanSess.topic = rawSess.topic;
        if (typeof rawSess.mode === 'string') cleanSess.mode = rawSess.mode;
        if (typeof rawSess.query === 'string') cleanSess.query = rawSess.query;
        base.quizProgress[sKey] = cleanSess;
      });
    }

    return base;
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      return normalizeState(JSON.parse(raw));
    } catch (e) {
      return cloneDefault();
    }
  }

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function hasAnyProgress(st) {
    if (!st) return false;
    return st.completedModules.length > 0 ||
      st.knownCards.length > 0 ||
      Boolean(st.examBestScore) ||
      Boolean(st.practiceTestBest) ||
      Boolean(st.studentQuizBest) ||
      Object.keys(st.quizBestScores).length > 0 ||
      Object.keys(st.trainerDrafts).length > 0 ||
      Object.keys(st.quizProgress).length > 0;
  }

  function setProgressStatus(msg, kind) {
    var el = document.getElementById('progress-status');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('is-ok', 'is-error');
    if (kind === 'ok') el.classList.add('is-ok');
    else if (kind === 'error') el.classList.add('is-error');
  }

  function formatNowTime() {
    var now = new Date();
    var hh = String(now.getHours());
    var mm = String(now.getMinutes());
    return (hh.length < 2 ? '0' + hh : hh) + ':' + (mm.length < 2 ? '0' + mm : mm);
  }

  function saveState(silent) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (!silent) setProgressStatus('Uložené · ' + formatNowTime(), 'ok');
      return true;
    } catch (e) {
      setProgressStatus('Lokálne ukladanie nedostupné – použite Uložiť progres', 'error');
      return false;
    }
  }

  function buildExportPayload(targetState) {
    return {
      app: 'fu_studium',
      version: 1,
      exportedAt: new Date().toISOString(),
      state: targetState || state
    };
  }

  function parseImportedProgress(rawText) {
    if (typeof rawText !== 'string' || rawText.length === 0) {
      return { ok: false, error: 'Súbor je prázdny.' };
    }
    if (rawText.length > MAX_IMPORT_BYTES) {
      return { ok: false, error: 'Súbor je príliš veľký (max. 2 MB).' };
    }
    var parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (e) {
      return { ok: false, error: 'Neplatný JSON formát súboru.' };
    }
    if (!isPlainObj(parsed)) {
      return { ok: false, error: 'Súbor neobsahuje platný progres pre túto aplikáciu.' };
    }
    var candidate = null;
    if (parsed.app === 'fu_studium' && isPlainObj(parsed.state)) {
      candidate = parsed.state;
    } else {
      var knownKeys = ['completedModules', 'quizBestScores', 'examBestScore', 'practiceTestBest', 'practiceTestSession', 'studentQuizBest', 'knownCards', 'showTrainerAmounts', 'trainerDrafts', 'quizProgress'];
      for (var i = 0; i < knownKeys.length; i++) {
        if (Object.prototype.hasOwnProperty.call(parsed, knownKeys[i])) {
          candidate = parsed;
          break;
        }
      }
    }
    if (!candidate) {
      return { ok: false, error: 'Súbor neobsahuje platný progres pre túto aplikáciu.' };
    }
    return { ok: true, state: normalizeState(candidate) };
  }

  function exportProgress() {
    var payload = JSON.stringify(buildExportPayload(state), null, 2);
    var blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var today = new Date().toISOString().slice(0, 10);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'financne-uctovnictvo-progres-' + today + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    setProgressStatus('Progres uložený do súboru', 'ok');
  }

  function resetInMemoryQuizSessions() {
    examState = { count: 25, moduleFilter: 'all', questions: [] };
    practiceTestState = { mode: 'mix-1', order: 'random', hideModule: false, exerciseIds: [] };
    studentQuizState = { topic: 'all', mode: 'all-seq', query: '', questions: [] };
  }

  function importProgressFile(file) {
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      setProgressStatus('Súbor je príliš veľký (max. 2 MB).', 'error');
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      var res = parseImportedProgress(String(reader.result || ''));
      if (!res.ok) {
        setProgressStatus(res.error, 'error');
        return;
      }
      if (hasAnyProgress(state) && !window.confirm('Naozaj chcete nahradiť aktuálny progres dátami zo súboru?')) {
        return;
      }
      state = res.state;
      resetInMemoryQuizSessions();
      var savedLocally = saveState(true);
      applyTheme();
      renderRoute();
      if (savedLocally) {
        setProgressStatus('Progres načítaný zo súboru', 'ok');
      }
    };
    reader.onerror = function () {
      setProgressStatus('Nepodarilo sa prečítať súbor.', 'error');
    };
    reader.readAsText(file, 'utf-8');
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

  // ---------- Icons, Theme & Mobile Drawer ----------
  function svgIcon(name) {
    var base = '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    if (name === 'check') return base + '<polyline points="20 6 9 17 4 12"/></svg>';
    if (name === 'arrow-right') return base + '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
    if (name === 'arrow-left') return base + '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>';
    if (name === 'help') return base + '<circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
    if (name === 'flip') return base + '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>';
    if (name === 'warning') return base + '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
    if (name === 'danger') return base + '<circle cx="12" cy="12" r="9"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
    return base + '<circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
  }

  function applyTheme() {
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (state.theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (metaTheme) metaTheme.setAttribute('content', '#111513');
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (metaTheme) metaTheme.setAttribute('content', '#F9FAF9');
    }
  }

  function toggleTheme() {
    document.documentElement.classList.add('theme-switching');
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
    void document.documentElement.offsetHeight;
    document.documentElement.classList.remove('theme-switching');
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
        badge = '<span class="nav-badge" title="Modul splnený">' + svgIcon('check') + '</span>';
      } else if (qScore) {
        badge = '<span class="nav-badge">' + qScore.best + '/' + qScore.total + '</span>';
      }
      var numLabel = m.id < 10 ? '0' + m.id : String(m.id);
      return (
        '<a href="#module-' + m.id + '" class="nav-link" data-route="module-' + m.id + '">' +
          '<span class="nav-num">' + numLabel + '</span>' +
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

    var ptBadge = document.getElementById('badge-practice-test');
    if (ptBadge) {
      if (state.practiceTestBest) {
        ptBadge.textContent = state.practiceTestBest.best + '/' + state.practiceTestBest.total;
        ptBadge.classList.remove('hidden');
      } else {
        ptBadge.classList.add('hidden');
      }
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
      var kind = sec.callout || 'info';
      var cls = 'callout-' + kind;
      html += '<div class="callout ' + cls + '">' + svgIcon(kind) + '<div class="callout-body">' + esc(sec.text) + '</div></div>';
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

  function renderTrainerHTML(ex, showCaseCol, opts) {
    var tOpts = opts || {};
    var trainerId = tOpts.trainerId || ex.id;
    var showAmounts = tOpts.showAmounts !== undefined ? Boolean(tOpts.showAmounts) : Boolean(state.showTrainerAmounts);
    var badgeHtml = tOpts.badge
      ? '<div class="exercise-meta"><span class="pill pill-primary">' + esc(tOpts.badge) + '</span></div>'
      : '';
    var rowsHtml = ex.rows.map(function (r, idx) {
      var docLabel = showCaseCol && r.caseNo
        ? '<span class="mono">' + esc(r.caseNo) + '</span> ' + esc(r.doc)
        : esc(r.doc);
      var noAmountNeeded = r.amount === '' || r.amount === null || r.amount === '—' || r.amount === '-';
      var amountCell;
      if (noAmountNeeded) {
        amountCell = '<span class="text-muted mono">—</span>';
      } else if (showAmounts) {
        amountCell = '<span class="mono trainer-amount-shown">' + fmtRawAmount(r.amount) + '</span>';
      } else {
        amountCell = '<input class="train-input amount-input" type="text" data-field="amount" data-expected="' + esc(r.amount) + '" placeholder="Suma €" aria-label="Suma">';
      }

      return (
        '<tr class="trainer-row" data-row-idx="' + idx + '">' +
          '<td class="mono">' + docLabel + '</td>' +
          '<td>' +
            '<div>' + esc(r.text) + '</div>' +
            (r.hint ? '<div class="hint-box hidden" data-hint><strong>Postup:</strong> ' + esc(r.hint) + '</div>' : '') +
            '<div class="feedback-line hidden" data-row-feedback></div>' +
          '</td>' +
          '<td class="text-right">' + amountCell + '</td>' +
          '<td><input class="train-input" type="text" data-field="md" data-expected="' + esc(r.md) + '" placeholder="MD" aria-label="Má dať"></td>' +
          '<td><input class="train-input" type="text" data-field="d" data-expected="' + esc(r.d) + '" placeholder="D" aria-label="Dal"></td>' +
          '<td>' +
            '<div class="exercise-actions">' +
              '<button type="button" class="btn btn-sm" data-act="reveal-row">Odkryť</button>' +
              (r.hint ? '<button type="button" class="btn btn-sm btn-ghost" data-act="toggle-hint" aria-label="Zobraziť postup výpočtu" title="Postup výpočtu">' + svgIcon('help') + '</button>' : '') +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    return (
      '<div class="exercise-box" data-trainer-id="' + esc(trainerId) + '">' +
        '<div class="exercise-head">' +
          '<div>' +
            badgeHtml +
            '<h4 class="card-title">' + esc(ex.title) + '</h4>' +
            (ex.description ? '<p class="exercise-desc">' + esc(ex.description) + '</p>' : '') +
          '</div>' +
          '<div class="exercise-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" data-act="check-all">Skontrolovať</button>' +
            '<button type="button" class="btn btn-sm" data-act="reveal-all">Odkryť všetko</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-act="reset-all">Zopakovať</button>' +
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

  function writeTrainerRowDraft(trainerId, row, status) {
    if (!trainerId || !row) return;
    var rKey = row.getAttribute('data-row-idx');
    if (rKey == null) return;
    var prev = state.trainerDrafts[trainerId] && state.trainerDrafts[trainerId][rKey];
    var entry = {};
    var hasAmountInput = false;
    var inputs = row.querySelectorAll('.train-input');
    for (var i = 0; i < inputs.length; i++) {
      var field = inputs[i].getAttribute('data-field');
      if (field === 'amount') hasAmountInput = true;
      if (inputs[i].value !== '') entry[field] = inputs[i].value;
    }
    if (!hasAmountInput && prev && typeof prev.amount === 'string' && prev.amount !== '') {
      entry.amount = prev.amount;
    }
    if (status === 'checked' || status === 'revealed') entry.status = status;

    if (Object.keys(entry).length === 0) {
      if (state.trainerDrafts[trainerId]) {
        delete state.trainerDrafts[trainerId][rKey];
        if (Object.keys(state.trainerDrafts[trainerId]).length === 0) {
          delete state.trainerDrafts[trainerId];
        }
      }
      return;
    }
    if (!state.trainerDrafts[trainerId]) state.trainerDrafts[trainerId] = {};
    state.trainerDrafts[trainerId][rKey] = entry;
  }

  function restoreTrainerBox(box) {
    var trainerId = box.getAttribute('data-trainer-id');
    var saved = trainerId && state.trainerDrafts[trainerId];
    if (!saved) return;
    var rows = box.querySelectorAll('.trainer-row');
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var rd = saved[row.getAttribute('data-row-idx')];
      if (!rd) continue;
      var inputs = row.querySelectorAll('.train-input');
      for (var j = 0; j < inputs.length; j++) {
        var f = inputs[j].getAttribute('data-field');
        if (typeof rd[f] === 'string') inputs[j].value = rd[f];
      }
      if (rd.status === 'revealed') {
        revealTrainerRow(row, true);
      } else if (rd.status === 'checked') {
        checkTrainerRow(row, true);
      }
    }
  }

  function resetTrainerBox(box, skipSave) {
    var trainerId = box.getAttribute('data-trainer-id');
    var inputs = box.querySelectorAll('.train-input');
    for (var k = 0; k < inputs.length; k++) {
      inputs[k].value = '';
      inputs[k].classList.remove('is-correct', 'is-wrong');
    }
    var rows = box.querySelectorAll('.trainer-row');
    for (var r = 0; r < rows.length; r++) {
      rows[r].removeAttribute('data-row-status');
      rows[r].removeAttribute('data-row-ok');
    }
    var hints = box.querySelectorAll('[data-hint], [data-row-feedback]');
    for (var h = 0; h < hints.length; h++) hints[h].classList.add('hidden');
    var sum = box.querySelector('[data-trainer-summary]');
    if (sum) sum.classList.add('hidden');
    if (trainerId && state.trainerDrafts[trainerId]) {
      delete state.trainerDrafts[trainerId];
      if (!skipSave) saveState();
    }
  }

  function revealTrainerBox(box, skipSave) {
    var trainerId = box.getAttribute('data-trainer-id');
    var rows = box.querySelectorAll('.trainer-row');
    for (var r = 0; r < rows.length; r++) {
      revealTrainerRow(rows[r], true);
      writeTrainerRowDraft(trainerId, rows[r], 'revealed');
    }
    if (!skipSave) saveState();
    showTrainerSummary(box, 'Všetky riešenia a postupy výpočtu boli odkryté.', false);
  }

  function bindTrainers(root, onChange) {
    var boxes = root.querySelectorAll('.exercise-box');
    var notify = typeof onChange === 'function' ? onChange : null;
    for (var i = 0; i < boxes.length; i++) {
      (function (box) {
        var trainerId = box.getAttribute('data-trainer-id');
        restoreTrainerBox(box);

        box.addEventListener('input', function (e) {
          if (!e.target || !e.target.classList.contains('train-input')) return;
          e.target.classList.remove('is-correct', 'is-wrong');
          var row = e.target.closest('.trainer-row');
          if (!row) return;
          row.removeAttribute('data-row-status');
          row.removeAttribute('data-row-ok');
          var fb = row.querySelector('[data-row-feedback]');
          if (fb) fb.classList.add('hidden');
          writeTrainerRowDraft(trainerId, row, null);
          saveState();
          if (notify) notify();
        });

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
            var revRow = btn.closest('.trainer-row');
            revealTrainerRow(revRow, true);
            writeTrainerRowDraft(trainerId, revRow, 'revealed');
            saveState();
            if (notify) notify();
            return;
          }

          if (act === 'reveal-all') {
            revealTrainerBox(box, false);
            if (notify) notify();
            return;
          }

          if (act === 'reset-all') {
            resetTrainerBox(box, false);
            if (notify) notify();
            return;
          }

          if (act === 'check-all') {
            checkTrainerAll(box);
            if (notify) notify();
          }
        });

        box.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' && e.target && e.target.classList.contains('train-input')) {
            e.preventDefault();
            var row = e.target.closest('.trainer-row');
            if (row) {
              checkTrainerRow(row, true);
              writeTrainerRowDraft(trainerId, row, 'checked');
              saveState();
              if (notify) notify();
            }
          }
        });
      })(boxes[i]);
    }
  }

  function revealTrainerRow(row, skipSave) {
    var inputs = row.querySelectorAll('.train-input');
    for (var i = 0; i < inputs.length; i++) {
      var exp = inputs[i].getAttribute('data-expected');
      inputs[i].value = exp;
      inputs[i].classList.remove('is-wrong');
      inputs[i].classList.add('is-correct');
    }
    row.setAttribute('data-row-status', 'revealed');
    row.setAttribute('data-row-ok', '0');
    var hb = row.querySelector('[data-hint]');
    if (hb) hb.classList.remove('hidden');
    var fb = row.querySelector('[data-row-feedback]');
    if (fb) fb.classList.add('hidden');
    if (!skipSave) {
      var box = row.closest('.exercise-box');
      if (box) {
        writeTrainerRowDraft(box.getAttribute('data-trainer-id'), row, 'revealed');
        saveState();
      }
    }
  }

  function checkTrainerRow(row, skipSave) {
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
    row.setAttribute('data-row-status', 'checked');
    row.setAttribute('data-row-ok', rowOk ? '1' : '0');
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
    if (!skipSave) {
      var box = row.closest('.exercise-box');
      if (box) {
        writeTrainerRowDraft(box.getAttribute('data-trainer-id'), row, 'checked');
        saveState();
      }
    }
    return rowOk;
  }

  function checkTrainerAll(box, opts) {
    var cOpts = opts || {};
    var trainerId = box.getAttribute('data-trainer-id');
    var rows = box.querySelectorAll('.trainer-row');
    var okRows = 0;
    var filledRows = 0;
    var revealedRows = 0;
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row.getAttribute('data-row-status') === 'revealed') {
        revealedRows++;
        continue;
      }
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
        row.removeAttribute('data-row-status');
        row.removeAttribute('data-row-ok');
        var emptyFb = row.querySelector('[data-row-feedback]');
        if (emptyFb) emptyFb.classList.add('hidden');
        writeTrainerRowDraft(trainerId, row, null);
        continue;
      }
      filledRows++;
      if (checkTrainerRow(row, true)) okRows++;
      writeTrainerRowDraft(trainerId, row, 'checked');
    }
    if (!cOpts.skipSave) saveState();
    var unfilled = rows.length - filledRows - revealedRows;
    if (filledRows === 0) {
      if (!cOpts.quietEmpty) {
        showTrainerSummary(
          box,
          revealedRows > 0
            ? 'Všetky zobrazené riadky boli odkryté (nevyplnených: ' + unfilled + ').'
            : 'Najprv vyplňte aspoň jeden riadok alebo použite tlačidlo Odkryť.',
          false
        );
      }
      return { okRows: 0, filledRows: 0, revealedRows: revealedRows, totalRows: rows.length };
    }
    var notes = [];
    if (unfilled > 0) notes.push('nevyplnených: ' + unfilled);
    if (revealedRows > 0) notes.push('odkrytých: ' + revealedRows);
    var msg = 'Skontrolovaných vyplnených riadkov: ' + okRows + ' / ' + filledRows + ' správne' +
      (notes.length ? ' (' + notes.join(', ') + ').' : '.');
    showTrainerSummary(box, msg, okRows === filledRows && revealedRows === 0 && unfilled === 0);
    return { okRows: okRows, filledRows: filledRows, revealedRows: revealedRows, totalRows: rows.length };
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
  function recordQuizAnswer(sessionKey, qId, origIdx, sessionMeta) {
    var existing = state.quizProgress[sessionKey];
    var sess = existing ? existing : { answers: {} };
    if (!sess.answers) sess.answers = {};
    if (sessionMeta) {
      Object.keys(sessionMeta).forEach(function (k) {
        sess[k] = sessionMeta[k];
      });
    }
    sess.answers[qId] = origIdx;
    state.quizProgress[sessionKey] = sess;
    saveState();
  }

  function clearQuizProgress(sessionKey) {
    if (state.quizProgress[sessionKey]) {
      delete state.quizProgress[sessionKey];
      saveState();
    }
  }

  function rebuildQuestionsByIds(pool, ids) {
    var byId = {};
    for (var i = 0; i < pool.length; i++) byId[pool[i].id] = pool[i];
    var out = [];
    for (var j = 0; j < ids.length; j++) {
      if (byId[ids[j]]) out.push(byId[ids[j]]);
    }
    return out;
  }

  function prepareQuizOptions(q) {
    var isMulti = Array.isArray(q.correct);
    var entries = q.options.map(function (opt, oIdx) {
      return {
        text: opt,
        origIdx: oIdx,
        isCorrect: isMulti ? q.correct.indexOf(oIdx) !== -1 : oIdx === q.correct
      };
    });
    if (!q.author) {
      entries = shuffleArray(entries);
    }
    var correctIndices = [];
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isCorrect) correctIndices.push(i);
    }
    return {
      options: entries,
      correct: isMulti ? correctIndices : (correctIndices.length ? correctIndices[0] : 0),
      isMulti: isMulti
    };
  }

  function renderQuizSection(questions, opts) {
    if (!questions.length) {
      return '<div class="callout callout-info">' + svgIcon('info') + '<div class="callout-body">Pre túto časť zatiaľ nie sú k dispozícii žiadne otázky.</div></div>';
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
        ? '<div class="quiz-note"><strong>Poznámka:</strong> ' + esc(q.note) + '</div>'
        : '';
      var multiHint = prep.isMulti
        ? '<div class="quiz-multi-hint">Viac správnych odpovedí – označte všetky správne možnosti a kliknite na Skontrolovať.</div>'
        : '';
      var multiActions = prep.isMulti
        ? '<div class="quiz-multi-actions"><button type="button" class="btn btn-sm btn-primary" data-multi-submit disabled>Skontrolovať odpoveď</button></div>'
        : '';
      return (
        '<div class="quiz-card" data-q-id="' + esc(q.id) + '" data-correct="' + (prep.isMulti ? prep.correct.join(',') : prep.correct) + '"' + (prep.isMulti ? ' data-multi="1"' : '') + ' data-module-id="' + esc(q.moduleId || q.topic || '') + '">' +
          '<div class="quiz-meta">' +
            '<span>' + metaLeft + '</span>' +
            '<span class="pill">' + esc(pillText) + '</span>' +
          '</div>' +
          '<div class="quiz-question">' + esc(q.question) + '</div>' +
          multiHint +
          '<div class="quiz-options">' +
            prep.options.map(function (opt, oIdx) {
              return '<button type="button" class="quiz-opt" data-opt-idx="' + oIdx + '" data-orig-idx="' + opt.origIdx + '">' + String.fromCharCode(65 + oIdx) + ') ' + esc(opt.text) + '</button>';
            }).join('') +
          '</div>' +
          multiActions +
          '<div class="quiz-explain hidden"><strong>' + expTitle + '</strong> ' + expBody + noteHtml + '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="quiz-shell" data-quiz-root="1">' +
        '<div class="quiz-header">' +
          '<div class="quiz-header-row">' +
            '<div>' +
              '<h3 class="quiz-header-title">' + esc(opts.title) + '</h3>' +
              '<div class="quiz-score-meta" data-quiz-score>Zodpovedané: 0 / ' + questions.length + ' · Správne: 0</div>' +
            '</div>' +
            '<button type="button" class="btn btn-sm" data-quiz-reset>Opakovať test</button>' +
          '</div>' +
          '<div class="quiz-progress-track" aria-hidden="true"><div class="quiz-progress-fill" data-quiz-bar style="width: 0%;"></div></div>' +
        '</div>' +
        cards +
        '<div class="hidden" data-quiz-final></div>' +
      '</div>'
    );
  }

  function bindQuiz(root, onComplete, quizOpts) {
    var box = root.querySelector('[data-quiz-root]');
    if (!box) return;
    var qOpts = quizOpts || {};
    var cards = box.querySelectorAll('.quiz-card');
    var answered = 0;
    var correctCount = 0;

    function applyChoice(card, btn) {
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
    }

    function applyMultiChoice(card, chosenDisplayIdxs) {
      var correctIdxs = card.getAttribute('data-correct').split(',').map(Number);
      var opts = card.querySelectorAll('.quiz-opt');
      var submitBtn = card.querySelector('[data-multi-submit]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('hidden');
      }

      for (var i = 0; i < opts.length; i++) {
        opts[i].disabled = true;
        opts[i].classList.remove('opt-selected');
        if (correctIdxs.indexOf(i) !== -1) {
          opts[i].classList.add('opt-correct');
        } else if (chosenDisplayIdxs.indexOf(i) !== -1) {
          opts[i].classList.add('opt-wrong');
        }
      }

      var isExact = chosenDisplayIdxs.length === correctIdxs.length;
      if (isExact) {
        for (var j = 0; j < chosenDisplayIdxs.length; j++) {
          if (correctIdxs.indexOf(chosenDisplayIdxs[j]) === -1) {
            isExact = false;
            break;
          }
        }
      }
      if (isExact) correctCount++;
      answered++;
      var expEl = card.querySelector('.quiz-explain');
      if (expEl) expEl.classList.remove('hidden');
    }

    function updateScoreUI(isRestore) {
      var scoreEl = box.querySelector('[data-quiz-score]');
      scoreEl.textContent = 'Zodpovedané: ' + answered + ' / ' + cards.length + ' · Správne: ' + correctCount;
      var bar = box.querySelector('[data-quiz-bar]');
      if (bar && cards.length > 0) {
        bar.style.width = Math.round((answered / cards.length) * 100) + '%';
      }

      if (cards.length > 0 && answered === cards.length) {
        var pct = Math.round((correctCount / cards.length) * 100);
        var fin = box.querySelector('[data-quiz-final]');
        var finKind = pct >= 70 ? 'info' : 'warning';
        fin.className = 'callout ' + (pct >= 70 ? 'callout-info' : 'callout-warning');
        fin.innerHTML = svgIcon(finKind) + '<div class="callout-body"><strong>Kvíz dokončený:</strong> ' + correctCount + ' / ' + cards.length + ' (' + pct + ' %).</div>';
        if (!isRestore) {
          onComplete({ best: correctCount, total: cards.length, pct: pct }, false);
        }
      }
    }

    if (qOpts.savedAnswers) {
      for (var c = 0; c < cards.length; c++) {
        var qId = cards[c].getAttribute('data-q-id');
        if (!Object.prototype.hasOwnProperty.call(qOpts.savedAnswers, qId)) continue;
        var savedOrig = qOpts.savedAnswers[qId];
        if (cards[c].getAttribute('data-multi') === '1' && Array.isArray(savedOrig)) {
          var displayIdxs = [];
          for (var si = 0; si < savedOrig.length; si++) {
            var sBtn = cards[c].querySelector('.quiz-opt[data-orig-idx="' + savedOrig[si] + '"]');
            if (sBtn && !sBtn.disabled) displayIdxs.push(Number(sBtn.getAttribute('data-opt-idx')));
          }
          if (displayIdxs.length > 0) applyMultiChoice(cards[c], displayIdxs);
        } else {
          var savedBtn = cards[c].querySelector('.quiz-opt[data-orig-idx="' + savedOrig + '"]');
          if (savedBtn && !savedBtn.disabled) applyChoice(cards[c], savedBtn);
        }
      }
      if (answered > 0) updateScoreUI(true);
    }

    box.addEventListener('click', function (e) {
      if (e.target.matches('[data-quiz-reset]')) {
        onComplete(null, true);
        return;
      }
      var multiSubmit = e.target.closest('[data-multi-submit]');
      if (multiSubmit && !multiSubmit.disabled) {
        var mCard = multiSubmit.closest('.quiz-card');
        var selectedBtns = mCard.querySelectorAll('.quiz-opt.opt-selected');
        if (!selectedBtns.length) return;
        var mDisplayIdxs = [];
        var mOrigIdxs = [];
        for (var k = 0; k < selectedBtns.length; k++) {
          mDisplayIdxs.push(Number(selectedBtns[k].getAttribute('data-opt-idx')));
          mOrigIdxs.push(Number(selectedBtns[k].getAttribute('data-orig-idx')));
        }
        applyMultiChoice(mCard, mDisplayIdxs);
        if (typeof qOpts.onAnswer === 'function') {
          qOpts.onAnswer(mCard.getAttribute('data-q-id'), mOrigIdxs);
        }
        updateScoreUI(false);
        return;
      }
      var btn = e.target.closest('.quiz-opt');
      if (!btn || btn.disabled) return;
      var card = btn.closest('.quiz-card');
      if (card.getAttribute('data-multi') === '1') {
        var isSel = btn.classList.toggle('opt-selected');
        btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        var submitBtn = card.querySelector('[data-multi-submit]');
        if (submitBtn) {
          submitBtn.disabled = card.querySelectorAll('.quiz-opt.opt-selected').length === 0;
        }
        return;
      }
      applyChoice(card, btn);
      if (typeof qOpts.onAnswer === 'function') {
        qOpts.onAnswer(card.getAttribute('data-q-id'), Number(btn.getAttribute('data-orig-idx')));
      }
      updateScoreUI(false);
    });
  }

  // ---------- Views ----------
  function renderDashboard(main) {
    var mods = getAllModulesMeta();
    var doneCount = state.completedModules.length;
    var totalQuizzes = (DATA.quizzes || []).length;
    var totalStudent = (DATA.studentQuizzes || []).length;
    var totalCards = (DATA.flashcards || []).length;
    var knownCount = state.knownCards.length;

    var rowsHtml = mods.map(function (m) {
      var done = state.completedModules.indexOf(m.id) !== -1;
      var qs = state.quizBestScores[m.id];
      var numLabel = m.id < 10 ? '0' + m.id : String(m.id);
      var cleanTitle = m.title.replace(/^\d+\.\s*/, '');
      var rowCls = 'module-row' + (done ? ' is-done' : '') + (m.id === 9 ? ' module-row--capstone' : '');
      var statusHtml = '';
      if (done) {
        statusHtml = '<span class="pill pill-ok">' + svgIcon('check') + ' Splnené</span>';
      } else if (qs) {
        statusHtml = '<span class="module-score mono">' + qs.best + '/' + qs.total + '</span>';
      } else if (m.id === 9) {
        statusHtml = '<span class="pill pill-primary">Súhrn</span>';
      }
      return (
        '<a href="#module-' + m.id + '" class="' + rowCls + '">' +
          '<span class="module-index mono">' + numLabel + '</span>' +
          '<span class="module-row-main">' +
            '<span class="module-row-title">' + esc(cleanTitle) + '</span>' +
            '<span class="module-row-desc">' + esc(m.subtitle) + '</span>' +
          '</span>' +
          '<span class="module-row-aside">' +
            statusHtml +
            '<span class="module-row-arrow" aria-hidden="true">' + svgIcon('arrow-right') + '</span>' +
          '</span>' +
        '</a>'
      );
    }).join('');

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<h2 class="page-title">Finančné účtovníctvo</h2>' +
          '<p class="page-subtitle">Podvojné účtovníctvo SK · 9 modulov, príklad AGROFARMA, trenažér a skúškové kvízy.</p>' +
        '</div>' +
        '<div class="exercise-actions">' +
          '<a href="#practice-test" class="btn">Súhrnný test príkladov</a>' +
          '<a href="#exam" class="btn btn-primary">Súhrnný skúškový test</a>' +
        '</div>' +
      '</div>' +

      '<div class="ledger-strip" aria-label="Prehľad postupu">' +
        '<div class="ledger-strip-item"><span class="ledger-strip-label">Moduly</span><strong class="mono">' + doneCount + ' / 9</strong></div>' +
        '<div class="ledger-strip-item"><span class="ledger-strip-label">Kartičky</span><strong class="mono">' + knownCount + ' / ' + totalCards + '</strong></div>' +
        '<div class="ledger-strip-item"><span class="ledger-strip-label">Banka otázok</span><strong class="mono">' + (totalQuizzes + totalStudent) + '</strong></div>' +
        '<div class="ledger-strip-item"><span class="ledger-strip-label">Skúškový test</span><strong class="mono">' + (state.examBestScore ? (state.examBestScore.best + '/' + state.examBestScore.total) : '—') + '</strong></div>' +
        '<div class="ledger-strip-item"><span class="ledger-strip-label">Test príkladov</span><strong class="mono">' + (state.practiceTestBest ? (state.practiceTestBest.best + '/' + state.practiceTestBest.total) : '—') + '</strong></div>' +
      '</div>' +

      '<div class="module-list">' + rowsHtml + '</div>'
    );
  }

  function renderStandardModule(main, mod) {
    var tab = activeTabs[mod.id] || 'summary';
    var isDone = state.completedModules.indexOf(mod.id) !== -1;
    var modQuestions = (DATA.quizzes || []).filter(function (q) { return q.moduleId === mod.id; });

    var bodyHtml = '';
    if (tab === 'summary') {
      var objHtml = mod.objectives && mod.objectives.length
        ? '<section class="objectives-block"><h3 class="section-title">Čo musíte ovládať na skúšku</h3><ul>' +
            mod.objectives.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') +
          '</ul></section>'
        : '';
      bodyHtml = objHtml + mod.sections.map(renderSection).join('');
    } else if (tab === 'training') {
      var modIntro = state.showTrainerAmounts
        ? 'Sumy sú zobrazené – zadajte len <strong>MD</strong> a <strong>D</strong>, potom kliknite na <em>Skontrolovať</em> alebo odkrývajte po riadkoch.'
        : 'Zadajte <strong>Sumu</strong>, <strong>MD</strong> a <strong>D</strong>, potom kliknite na <em>Skontrolovať</em> alebo odkrývajte po riadkoch.';
      bodyHtml =
        '<div class="trainer-toolbar">' +
          '<p class="trainer-intro">' + modIntro + '</p>' +
          '<label class="checkbox-control">' +
            '<input type="checkbox" id="trainer-show-amounts"' + (state.showTrainerAmounts ? ' checked' : '') + '> Zobraziť sumy (len MD/D)' +
          '</label>' +
        '</div>' +
        mod.exercises.map(function (ex) { return renderTrainerHTML(ex, false); }).join('');
    } else if (tab === 'quiz') {
      bodyHtml = renderQuizSection(modQuestions, { title: 'Kvíz k téme: ' + mod.shortTitle });
    }

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<h2 class="page-title">' + esc(mod.title) + '</h2>' +
          '<p class="page-subtitle">' + esc(mod.subtitle) + '</p>' +
        '</div>' +
        '<button type="button" id="toggle-complete-btn" class="btn ' + (isDone ? 'btn-ok' : '') + '">' +
          (isDone ? (svgIcon('check') + ' Splnené') : 'Označiť modul ako splnený') +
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
    if (tab === 'training') {
      bindTrainers(main);
      var modAmtToggle = document.getElementById('trainer-show-amounts');
      if (modAmtToggle) {
        modAmtToggle.addEventListener('change', function () {
          state.showTrainerAmounts = this.checked;
          saveState();
          renderStandardModule(main, mod);
        });
      }
    }
    if (tab === 'quiz') {
      var modQuizKey = 'module-' + mod.id;
      bindQuiz(main, function (res, isReset) {
        if (isReset) {
          clearQuizProgress(modQuizKey);
          renderStandardModule(main, mod);
          return;
        }
        var prev = state.quizBestScores[mod.id];
        if (!prev || res.best > prev.best) {
          state.quizBestScores[mod.id] = { best: res.best, total: res.total };
          saveState();
          renderSidebar('module-' + mod.id);
        }
      }, {
        savedAnswers: state.quizProgress[modQuizKey] ? state.quizProgress[modQuizKey].answers : null,
        onAnswer: function (qId, origIdx) {
          recordQuizAnswer(modQuizKey, qId, origIdx);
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
        '<div class="callout callout-info">' + svgIcon('info') + '<div class="callout-body">' + esc(af.assignment) + '</div></div>' +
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
        '<section class="opening-note"><h4 class="card-title">Otvárací zápis v denníku (prípad 0)</h4>' +
          '<p class="opening-entry-meta mono">' + esc(af.openingRow.doc) + ' · ' + esc(af.openingRow.text) + ' · <strong>Suma: ' + fmtRawAmount(af.openingRow.amount) + '</strong> · MD: ' + esc(af.openingRow.md) + ' · D: ' + esc(af.openingRow.d) + '</p>' +
        '</section>';
    } else if (tab === 'journal') {
      var trainerObj = {
        id: 'af-journal',
        title: 'Účtovný denník AGROFARMA, s. r. o. (22 prípadov)',
        description: state.showTrainerAmounts
          ? 'Účtovanie zásob spôsobom A, sadzba DPH 23 %. Sumy sú zobrazené – doplňte MD a D alebo si riadky postupne odkrývajte.'
          : 'Účtovanie zásob spôsobom A, sadzba DPH 23 %. Doplňte sumy, MD a D alebo si riadky postupne odkrývajte.',
        rows: af.journalEntries
      };
      bodyHtml =
        '<div class="trainer-toolbar">' +
          '<p class="trainer-intro">' + (state.showTrainerAmounts
            ? 'Sumy sú zobrazené – precvičujete len predkontácie <strong>MD</strong> a <strong>D</strong>.'
            : 'Zadajte <strong>Sumu</strong>, <strong>MD</strong> a <strong>D</strong> alebo prepnite zobrazenie súm.') + '</p>' +
          '<label class="checkbox-control">' +
            '<input type="checkbox" id="trainer-show-amounts"' + (state.showTrainerAmounts ? ' checked' : '') + '> Zobraziť sumy (len MD/D)' +
          '</label>' +
        '</div>' +
        renderTrainerHTML(trainerObj, true);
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
        '<div class="callout callout-warning">' + svgIcon('warning') + '<div class="callout-body">Výsledkom hospodárenia je <strong>strata ' + fmtEur(is.loss.amount) + '</strong>. Uzavretie na Konečný účet súvahový sa účtuje zápisom <strong>702 / 710</strong>.</div></div>';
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
        '<section class="section-block"><h3 class="section-title">Kontrola zostavenia Súvahy v netto ocenení</h3>' +
          '<div class="table-wrap"><table>' +
            '<thead><tr><th>Strana Aktív (netto)</th><th class="text-right">Suma</th><th>Strana Pasív</th><th class="text-right">Suma</th></tr></thead>' +
            '<tbody>' +
              '<tr><td>Aktíva brutto (bez straty)</td><td class="mono text-right">' + fmtEur(nb.assetsGross) + '</td><td>Vlastné imanie po strate (411, 417 − strata 8 854 €)</td><td class="mono text-right">' + fmtEur(nb.equityAfterLoss) + '</td></tr>' +
              '<tr><td>− Oprávky k samostatným hnuteľným veciam (082)</td><td class="mono text-right">−' + fmtEur(nb.opravky082) + '</td><td>Záväzky (321, 474)</td><td class="mono text-right">' + fmtEur(nb.liabilities321_474) + '</td></tr>' +
              '<tr><td>− Opravná položka k pohľadávkam (391)</td><td class="mono text-right">−' + fmtEur(nb.op391) + '</td><td>Výnosy budúcich období (384 – dotácia na traktor)</td><td class="mono text-right">' + fmtEur(nb.accruals384) + '</td></tr>' +
              '<tr class="row-total"><td>Súčet Aktíva NETTO</td><td class="mono text-right">' + fmtEur(nb.assetsNet) + '</td><td>Súčet Pasíva</td><td class="mono text-right">' + fmtEur(nb.liabilitiesNet) + '</td></tr>' +
            '</tbody>' +
          '</table></div>' +
        '</section>';
    } else if (tab === 'quiz') {
      bodyHtml = renderQuizSection(afQuestions, { title: 'Kvíz k príkladu AGROFARMA, s. r. o.' });
    }

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<h2 class="page-title">' + esc(af.title) + '</h2>' +
          '<p class="page-subtitle">' + esc(af.subtitle) + '</p>' +
        '</div>' +
        '<button type="button" id="toggle-complete-btn" class="btn ' + (isDone ? 'btn-ok' : '') + '">' +
          (isDone ? (svgIcon('check') + ' Splnené') : 'Označiť modul ako splnený') +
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
    if (tab === 'journal') {
      bindTrainers(main);
      var afAmtToggle = document.getElementById('trainer-show-amounts');
      if (afAmtToggle) {
        afAmtToggle.addEventListener('change', function () {
          state.showTrainerAmounts = this.checked;
          saveState();
          renderAgrofarmaModule(main);
        });
      }
    }
    if (tab === 'quiz') {
      bindQuiz(main, function (res, isReset) {
        if (isReset) {
          clearQuizProgress('module-9');
          renderAgrofarmaModule(main);
          return;
        }
        var prev = state.quizBestScores[9];
        if (!prev || res.best > prev.best) {
          state.quizBestScores[9] = { best: res.best, total: res.total };
          saveState();
          renderSidebar('module-9');
        }
      }, {
        savedAnswers: state.quizProgress['module-9'] ? state.quizProgress['module-9'].answers : null,
        onAnswer: function (qId, origIdx) {
          recordQuizAnswer('module-9', qId, origIdx);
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
        compBtn.innerHTML = nowDone ? (svgIcon('check') + ' Splnené') : 'Označiť modul ako splnený';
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
    var savedExam = state.quizProgress.exam;
    if (!examState.questions.length && savedExam && Array.isArray(savedExam.questionIds) && savedExam.questionIds.length) {
      if (savedExam.count != null) examState.count = savedExam.count;
      if (savedExam.moduleFilter != null) examState.moduleFilter = savedExam.moduleFilter;
      examState.questions = rebuildQuestionsByIds(DATA.quizzes || [], savedExam.questionIds);
    }
    if (!examState.questions.length) pickExamQuestions();
    var modOpts = '<option value="all">Všetky moduly (1–9)</option>' +
      getAllModulesMeta().map(function (m) {
        return '<option value="' + m.id + '"' + (String(examState.moduleFilter) === String(m.id) ? ' selected' : '') + '>Modul ' + m.id + ': ' + esc(m.shortTitle) + '</option>';
      }).join('');

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<h2 class="page-title">Súhrnný skúškový test</h2>' +
          '<p class="page-subtitle">Náhodne vybraný mix teoretických otázok, predkontácií (MD/D) a výpočtov zo všetkých modulov.</p>' +
        '</div>' +
      '</div>' +
      '<div class="toolbar">' +
        '<label class="toolbar-label">Počet otázok: <select id="exam-count" class="control-select">' +
          '<option value="25"' + (String(examState.count) === '25' ? ' selected' : '') + '>25 otázok</option>' +
          '<option value="45"' + (String(examState.count) === '45' ? ' selected' : '') + '>45 otázok</option>' +
          '<option value="all"' + (String(examState.count) === 'all' ? ' selected' : '') + '>Všetky (' + (DATA.quizzes || []).length + ')</option>' +
        '</select></label>' +
        '<label class="toolbar-label">Rozsah: <select id="exam-mod" class="control-select">' + modOpts + '</select></label>' +
        '<button type="button" id="exam-new-btn" class="btn btn-primary">Vygenerovať nový test</button>' +
      '</div>' +
      '<div id="exam-body">' +
        renderQuizSection(examState.questions, { title: 'Skúškový test (' + examState.questions.length + ' otázok)' }) +
      '</div>'
    );

    document.getElementById('exam-count').addEventListener('change', function () {
      examState.count = this.value;
      clearQuizProgress('exam');
      pickExamQuestions();
      renderExamView(main);
    });
    document.getElementById('exam-mod').addEventListener('change', function () {
      examState.moduleFilter = this.value;
      clearQuizProgress('exam');
      pickExamQuestions();
      renderExamView(main);
    });
    document.getElementById('exam-new-btn').addEventListener('click', function () {
      clearQuizProgress('exam');
      pickExamQuestions();
      renderExamView(main);
    });

    bindQuiz(main, function (res, isReset) {
      if (isReset) {
        clearQuizProgress('exam');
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
    }, {
      savedAnswers: state.quizProgress.exam ? state.quizProgress.exam.answers : null,
      onAnswer: function (qId, origIdx) {
        recordQuizAnswer('exam', qId, origIdx, {
          count: examState.count,
          moduleFilter: examState.moduleFilter,
          questionIds: examState.questions.map(function (q) { return q.id; })
        });
      }
    });
  }

  // ---------- Mixed Practical Examples Test (No Theory) ----------
  function getPracticeExercisePool() {
    var pool = [];
    var mods = DATA.modules || [];
    for (var i = 0; i < mods.length; i++) {
      var mod = mods[i];
      var exList = mod.exercises || [];
      for (var j = 0; j < exList.length; j++) {
        pool.push({
          id: exList[j].id,
          moduleId: mod.id,
          moduleShortTitle: mod.shortTitle,
          exercise: exList[j]
        });
      }
    }
    return pool;
  }

  function clearPracticeTestDrafts() {
    var keys = Object.keys(state.trainerDrafts);
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].indexOf('pt:') === 0) {
        delete state.trainerDrafts[keys[i]];
      }
    }
  }

  function pickPracticeExercises(mode, order, prevIds) {
    var pool = getPracticeExercisePool();
    var byMod = {};
    var modOrder = [];
    for (var i = 0; i < pool.length; i++) {
      var mId = pool[i].moduleId;
      if (!byMod[mId]) {
        byMod[mId] = [];
        modOrder.push(mId);
      }
      byMod[mId].push(pool[i]);
    }
    modOrder.sort(function (a, b) { return a - b; });

    var prevSet = {};
    if (Array.isArray(prevIds)) {
      for (var p = 0; p < prevIds.length; p++) prevSet[prevIds[p]] = true;
    }

    function pickFromModule(items, count) {
      var fresh = items.filter(function (it) { return !prevSet[it.id]; });
      var used = items.filter(function (it) { return Boolean(prevSet[it.id]); });
      var ordered = shuffleArray(fresh).concat(shuffleArray(used));
      return ordered.slice(0, Math.min(count, ordered.length));
    }

    var selected = [];
    if (mode === 'all') {
      selected = pool.slice();
    } else if (mode === 'quick-4') {
      var chosenMods = shuffleArray(modOrder).slice(0, Math.min(4, modOrder.length));
      if (order === 'by-module') chosenMods.sort(function (a, b) { return a - b; });
      for (var q = 0; q < chosenMods.length; q++) {
        selected = selected.concat(pickFromModule(byMod[chosenMods[q]], 1));
      }
    } else {
      var perMod = mode === 'mix-2' ? 2 : 1;
      for (var m = 0; m < modOrder.length; m++) {
        selected = selected.concat(pickFromModule(byMod[modOrder[m]], perMod));
      }
    }

    if (order === 'random') {
      selected = shuffleArray(selected);
    } else {
      selected.sort(function (a, b) {
        if (a.moduleId !== b.moduleId) return a.moduleId - b.moduleId;
        return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0);
      });
    }

    return selected;
  }

  function resolvePracticeItemsByIds(ids) {
    var pool = getPracticeExercisePool();
    var byId = {};
    for (var i = 0; i < pool.length; i++) byId[pool[i].id] = pool[i];
    var out = [];
    for (var j = 0; j < ids.length; j++) {
      if (byId[ids[j]]) out.push(byId[ids[j]]);
    }
    return out;
  }

  function savePracticeTestSession(silent) {
    state.practiceTestSession = {
      mode: practiceTestState.mode,
      order: practiceTestState.order,
      hideModule: Boolean(practiceTestState.hideModule),
      exerciseIds: practiceTestState.exerciseIds.slice()
    };
    saveState(silent);
  }

  function renderPracticeTestView(main) {
    var pool = getPracticeExercisePool();
    if (!practiceTestState.exerciseIds.length && state.practiceTestSession && Array.isArray(state.practiceTestSession.exerciseIds)) {
      practiceTestState.mode = state.practiceTestSession.mode || 'mix-1';
      practiceTestState.order = state.practiceTestSession.order || 'random';
      practiceTestState.hideModule = Boolean(state.practiceTestSession.hideModule);
      practiceTestState.exerciseIds = state.practiceTestSession.exerciseIds.slice();
    }

    var items = resolvePracticeItemsByIds(practiceTestState.exerciseIds);
    if (!items.length) {
      items = pickPracticeExercises(practiceTestState.mode, practiceTestState.order, null);
      practiceTestState.exerciseIds = items.map(function (it) { return it.id; });
      savePracticeTestSession(true);
    }

    var totalRows = 0;
    for (var i = 0; i < items.length; i++) {
      totalRows += (items[i].exercise.rows || []).length;
    }

    var trainersHtml = items.map(function (it, idx) {
      var badge = practiceTestState.hideModule
        ? ('Úloha ' + (idx + 1) + ' / ' + items.length)
        : ('Úloha ' + (idx + 1) + ' / ' + items.length + ' · Modul ' + it.moduleId + ' · ' + it.moduleShortTitle);
      return renderTrainerHTML(it.exercise, false, {
        trainerId: 'pt:' + it.id,
        badge: badge
      });
    }).join('');

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<h2 class="page-title">Súhrnný test príkladov</h2>' +
          '<p class="page-subtitle">Čisté praktické príklady bez teórie v rovnakom formáte ako Tréning príkladov – po troche z každej témy (moduly 1–8).</p>' +
        '</div>' +
      '</div>' +
      '<div class="toolbar">' +
        '<label class="toolbar-label">Rozsah: <select id="pt-mode" class="control-select">' +
          '<option value="mix-1"' + (practiceTestState.mode === 'mix-1' ? ' selected' : '') + '>1 príklad z každej témy (8 príkladov)</option>' +
          '<option value="quick-4"' + (practiceTestState.mode === 'quick-4' ? ' selected' : '') + '>Rýchly mix (4 rôzne témy)</option>' +
          '<option value="mix-2"' + (practiceTestState.mode === 'mix-2' ? ' selected' : '') + '>Rozšírený mix (2 z každej témy · 16)</option>' +
          '<option value="all"' + (practiceTestState.mode === 'all' ? ' selected' : '') + '>Všetky príklady z tém (' + pool.length + ')</option>' +
        '</select></label>' +
        '<label class="toolbar-label">Poradie: <select id="pt-order" class="control-select">' +
          '<option value="random"' + (practiceTestState.order === 'random' ? ' selected' : '') + '>Náhodné poradie tém</option>' +
          '<option value="by-module"' + (practiceTestState.order === 'by-module' ? ' selected' : '') + '>Podľa modulov (1–8)</option>' +
        '</select></label>' +
        '<label class="checkbox-control">' +
          '<input type="checkbox" id="pt-hide-module"' + (practiceTestState.hideModule ? ' checked' : '') + '> Skryť názvy tém' +
        '</label>' +
        '<label class="checkbox-control">' +
          '<input type="checkbox" id="pt-show-amounts"' + (state.showTrainerAmounts ? ' checked' : '') + '> Zobraziť sumy (len MD/D)' +
        '</label>' +
        '<button type="button" id="pt-new-btn" class="btn btn-primary">Vygenerovať nový test</button>' +
      '</div>' +
      '<div class="quiz-header practice-test-header">' +
        '<div class="quiz-header-row">' +
          '<div>' +
            '<h3 class="quiz-header-title">Mix príkladov (' + items.length + ' príkladov · ' + totalRows + ' riadkov)</h3>' +
            '<div class="quiz-score-meta" data-pt-score>Skontrolované: 0 / ' + totalRows + ' · Správne: 0</div>' +
          '</div>' +
          '<div class="exercise-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" id="pt-check-all">Skontrolovať celý test</button>' +
            '<button type="button" class="btn btn-sm" id="pt-reveal-all">Odkryť všetko</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" id="pt-reset-all">Zopakovať test</button>' +
          '</div>' +
        '</div>' +
        '<div class="quiz-progress-track" aria-hidden="true"><div class="quiz-progress-fill" data-pt-bar style="width: 0%;"></div></div>' +
      '</div>' +
      '<p class="trainer-intro">' + (state.showTrainerAmounts
        ? 'Sumy sú zobrazené – zadajte len <strong>MD</strong> a <strong>D</strong>. Kontrolovať môžete po jednotlivých riadkoch (kláves <kbd>Enter</kbd>), po príkladoch alebo celý test naraz.'
        : 'Zadajte <strong>Sumu</strong>, <strong>MD</strong> a <strong>D</strong>. Kontrolovať môžete po jednotlivých riadkoch (kláves <kbd>Enter</kbd>), po príkladoch alebo celý test naraz.') + '</p>' +
      '<div id="practice-test-body">' + trainersHtml + '</div>' +
      '<div class="hidden practice-test-final" data-pt-final></div>'
    );

    var bodyEl = document.getElementById('practice-test-body');
    var scoreEl = main.querySelector('[data-pt-score]');
    var barEl = main.querySelector('[data-pt-bar]');
    var finalEl = main.querySelector('[data-pt-final]');

    function collectStats() {
      var rows = bodyEl.querySelectorAll('.trainer-row');
      var checked = 0;
      var correct = 0;
      var revealed = 0;
      for (var r = 0; r < rows.length; r++) {
        var st = rows[r].getAttribute('data-row-status');
        if (st === 'checked') {
          checked++;
          if (rows[r].getAttribute('data-row-ok') === '1') correct++;
        } else if (st === 'revealed') {
          revealed++;
        }
      }
      return {
        total: rows.length,
        checked: checked,
        correct: correct,
        revealed: revealed,
        unfilled: rows.length - checked - revealed
      };
    }

    function maybeRecordBest(stats) {
      if (practiceTestState.mode === 'quick-4' || stats.total <= 0 || stats.checked <= 0) return;
      var pct = Math.round((stats.correct / stats.total) * 100);
      var res = { best: stats.correct, total: stats.total, pct: pct };
      if (isBetterScore(res, state.practiceTestBest)) {
        state.practiceTestBest = { best: res.best, total: res.total };
        saveState();
        renderSidebar('practice-test');
      }
    }

    function showFinalCallout(stats, kind, message) {
      if (!finalEl) return;
      finalEl.className = 'callout practice-test-final callout-' + kind;
      finalEl.innerHTML = svgIcon(kind) + '<div class="callout-body">' + message + '</div>';
    }

    function updateProgressUI(isRestore, forceFinal) {
      var stats = collectStats();
      var done = stats.checked + stats.revealed;
      if (scoreEl) {
        scoreEl.textContent = 'Skontrolované: ' + stats.checked + ' / ' + stats.total +
          ' · Správne: ' + stats.correct +
          (stats.revealed > 0 ? ' · Odkryté: ' + stats.revealed : '');
      }
      if (barEl && stats.total > 0) {
        barEl.style.width = Math.round((done / stats.total) * 100) + '%';
      }

      if (forceFinal) {
        if (stats.checked === 0 && stats.revealed === 0) {
          showFinalCallout(stats, 'warning', 'Najprv vyplňte aspoň jeden riadok alebo použite tlačidlo <strong>Odkryť</strong>.');
          return;
        }
        var pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
        var extra = [];
        if (stats.unfilled > 0) extra.push('nevyplnených: ' + stats.unfilled);
        if (stats.revealed > 0) extra.push('odkrytých: ' + stats.revealed);
        var kind = pct >= 70 ? 'info' : 'warning';
        showFinalCallout(
          stats,
          kind,
          '<strong>Test príkladov vyhodnotený:</strong> ' + stats.correct + ' / ' + stats.total + ' riadkov správne (' + pct + ' %)' +
          (extra.length ? ' · ' + extra.join(' · ') : '') + '.'
        );
        if (!isRestore) maybeRecordBest(stats);
        return;
      }

      if (stats.total > 0 && done === stats.total) {
        var fullPct = Math.round((stats.correct / stats.total) * 100);
        var fullKind = fullPct >= 70 ? 'info' : 'warning';
        showFinalCallout(
          stats,
          fullKind,
          '<strong>Test príkladov dokončený:</strong> ' + stats.correct + ' / ' + stats.total + ' riadkov správne (' + fullPct + ' %)' +
          (stats.revealed > 0 ? ' · odkrytých: ' + stats.revealed : '') + '.'
        );
        if (!isRestore) maybeRecordBest(stats);
      } else if (finalEl) {
        finalEl.className = 'hidden practice-test-final';
      }
    }

    bindTrainers(bodyEl, function () {
      updateProgressUI(false, false);
    });
    updateProgressUI(true, false);

    function regenerateTest(nextMode, nextOrder) {
      var prevIds = practiceTestState.exerciseIds.slice();
      if (nextMode) practiceTestState.mode = nextMode;
      if (nextOrder) practiceTestState.order = nextOrder;
      clearPracticeTestDrafts();
      var nextItems = pickPracticeExercises(practiceTestState.mode, practiceTestState.order, prevIds);
      practiceTestState.exerciseIds = nextItems.map(function (it) { return it.id; });
      savePracticeTestSession(false);
      renderPracticeTestView(main);
    }

    document.getElementById('pt-mode').addEventListener('change', function () {
      regenerateTest(this.value, practiceTestState.order);
    });

    document.getElementById('pt-order').addEventListener('change', function () {
      practiceTestState.order = this.value;
      var currentItems = resolvePracticeItemsByIds(practiceTestState.exerciseIds);
      if (practiceTestState.order === 'random') {
        currentItems = shuffleArray(currentItems);
      } else {
        currentItems.sort(function (a, b) {
          if (a.moduleId !== b.moduleId) return a.moduleId - b.moduleId;
          return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0);
        });
      }
      practiceTestState.exerciseIds = currentItems.map(function (it) { return it.id; });
      savePracticeTestSession(false);
      renderPracticeTestView(main);
    });

    document.getElementById('pt-hide-module').addEventListener('change', function () {
      practiceTestState.hideModule = this.checked;
      savePracticeTestSession(false);
      renderPracticeTestView(main);
    });

    document.getElementById('pt-show-amounts').addEventListener('change', function () {
      state.showTrainerAmounts = this.checked;
      saveState();
      renderPracticeTestView(main);
    });

    document.getElementById('pt-new-btn').addEventListener('click', function () {
      regenerateTest(practiceTestState.mode, practiceTestState.order);
    });

    document.getElementById('pt-check-all').addEventListener('click', function () {
      var boxes = bodyEl.querySelectorAll('.exercise-box');
      for (var b = 0; b < boxes.length; b++) {
        checkTrainerAll(boxes[b], { skipSave: true, quietEmpty: true });
      }
      saveState();
      updateProgressUI(false, true);
      if (finalEl && !finalEl.classList.contains('hidden')) {
        finalEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    document.getElementById('pt-reveal-all').addEventListener('click', function () {
      var boxes = bodyEl.querySelectorAll('.exercise-box');
      for (var b = 0; b < boxes.length; b++) {
        revealTrainerBox(boxes[b], true);
      }
      saveState();
      updateProgressUI(true, false);
      showFinalCallout(collectStats(), 'info', 'Všetky riešenia a postupy výpočtu v teste boli odkryté.');
    });

    document.getElementById('pt-reset-all').addEventListener('click', function () {
      var boxes = bodyEl.querySelectorAll('.exercise-box');
      for (var b = 0; b < boxes.length; b++) {
        resetTrainerBox(boxes[b], true);
      }
      saveState();
      updateProgressUI(true, false);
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
    var savedSq = state.quizProgress['student-quiz'];
    var hasSavedSq = Boolean(savedSq && Array.isArray(savedSq.questionIds) && savedSq.questionIds.length);
    if (hasSavedSq) {
      studentQuizState.topic = savedSq.topic || 'all';
      studentQuizState.mode = savedSq.mode || 'all-seq';
      studentQuizState.query = savedSq.query || '';
      studentQuizState.questions = rebuildQuestionsByIds(allSq, savedSq.questionIds);
      if (!studentQuizState.questions.length) hasSavedSq = false;
    }

    var topicCounts = {};
    allSq.forEach(function (q) { topicCounts[q.topic] = (topicCounts[q.topic] || 0) + 1; });

    var topicOrder = ['op', 'rezervy', 'cp', 'prenajom', 'druzstvo', 'uzavierka', 'zavierka', 'vseobecne'];
    var topicOpts = '<option value="all">Všetky okruhy (' + allSq.length + ')</option>' +
      topicOrder.map(function (t) {
        return '<option value="' + t + '"' + (studentQuizState.topic === t ? ' selected' : '') + '>' +
          esc(STUDENT_TOPIC_LABELS[t] || t) + ' (' + (topicCounts[t] || 0) + ')</option>';
      }).join('');

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<h2 class="page-title">Študentské otázky (' + allSq.length + ')</h2>' +
          '<p class="page-subtitle">Otázky vytvorené študentmi zo 7 okruhov: Opravné položky, Rezervy a ČR, Cenné papiere, Finančný prenájom, Družstvo, Účtovná uzávierka a Účtovná závierka.</p>' +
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
        '<input type="search" id="sq-search" class="control-input toolbar-search" placeholder="Hľadať otázku alebo autora (napr. Schneider)..." value="' + esc(studentQuizState.query) + '" aria-label="Hľadať v študentských otázkach">' +
        '<button type="button" id="sq-refresh" class="btn btn-primary">Obnoviť / Zamiešať</button>' +
      '</div>' +
      '<div id="sq-quiz-body"></div>'
    );

    function updateStudentQuizBody(useSaved) {
      if (!useSaved || !studentQuizState.questions.length) {
        clearQuizProgress('student-quiz');
        pickStudentQuestions();
      }
      var body = document.getElementById('sq-quiz-body');
      body.innerHTML = renderQuizSection(studentQuizState.questions, {
        title: 'Precvičovanie študentských otázok (' + studentQuizState.questions.length + ')'
      });
      bindQuiz(body, function (res, isReset) {
        if (isReset) {
          updateStudentQuizBody(false);
          return;
        }
        if (studentQuizState.topic === 'all' && studentQuizState.query.trim() === '') {
          if (isBetterScore(res, state.studentQuizBest)) {
            state.studentQuizBest = { best: res.best, total: res.total };
            saveState();
            renderSidebar('student-quiz');
          }
        }
      }, {
        savedAnswers: useSaved && state.quizProgress['student-quiz'] ? state.quizProgress['student-quiz'].answers : null,
        onAnswer: function (qId, origIdx) {
          recordQuizAnswer('student-quiz', qId, origIdx, {
            topic: studentQuizState.topic,
            mode: studentQuizState.mode,
            query: studentQuizState.query,
            questionIds: studentQuizState.questions.map(function (q) { return q.id; })
          });
        }
      });
    }

    updateStudentQuizBody(hasSavedSq);

    document.getElementById('sq-topic').addEventListener('change', function () {
      studentQuizState.topic = this.value;
      updateStudentQuizBody(false);
    });
    document.getElementById('sq-mode').addEventListener('change', function () {
      studentQuizState.mode = this.value;
      updateStudentQuizBody(false);
    });
    document.getElementById('sq-search').addEventListener('input', function () {
      studentQuizState.query = this.value;
      updateStudentQuizBody(false);
    });
    document.getElementById('sq-refresh').addEventListener('click', function () {
      updateStudentQuizBody(false);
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

    var fcPct = list.length ? Math.round(((flashState.index + 1) / list.length) * 100) : 0;
    var stageHtml = card ? (
      '<div class="fc-meta"><strong class="mono">' + (flashState.index + 1) + ' / ' + list.length + '</strong> · Modul ' + card.moduleId + ' · ' + (card.category === 'ucet' ? 'Účet' : 'Definícia') + (isKnown ? ' · <span class="fc-known-tag">Zvládnutá</span>' : '') + '</div>' +
      '<div class="fc-progress-wrap"><div class="fc-progress-track" aria-hidden="true"><div class="fc-progress-fill" style="width:' + fcPct + '%;"></div></div></div>' +
      '<div class="flashcard-stage">' +
        '<div id="flashcard-el" class="flashcard ' + (flashState.flipped ? 'is-flipped' : '') + '" role="button" tabindex="0" aria-label="Otočiť kartičku">' +
          '<div class="flashcard-face">' +
            '<div class="flashcard-front-text' + (card.category === 'ucet' ? ' mono' : '') + '">' + esc(card.front) + '</div>' +
          '</div>' +
          '<div class="flashcard-face flashcard-back">' +
            '<div class="flashcard-back-text">' + esc(card.back) + '</div>' +
            (card.hint ? '<div class="flashcard-hint">' + esc(card.hint) + '</div>' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="flashcard-controls">' +
        '<div class="exercise-actions">' +
          '<button type="button" id="fc-prev" class="btn">' + svgIcon('arrow-left') + ' Predchádzajúca</button>' +
          '<button type="button" id="fc-flip" class="btn">' + svgIcon('flip') + ' Otočiť</button>' +
          '<button type="button" id="fc-next" class="btn">Ďalšia ' + svgIcon('arrow-right') + '</button>' +
        '</div>' +
        '<div class="exercise-actions">' +
          '<button type="button" id="fc-know" class="btn btn-ok">' + (isKnown ? 'Zrušiť označenie Viem' : (svgIcon('check') + ' Viem')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="kbd-hints"><kbd>Medzerník</kbd> otočiť · <kbd>←</kbd> <kbd>→</kbd> prepínať kartičky</div>'
    ) : '<div class="callout callout-info">' + svgIcon('info') + '<div class="callout-body">Pre zvolený filter nezostali žiadne kartičky.</div></div>';

    main.innerHTML = (
      '<div class="page-header">' +
        '<div>' +
          '<h2 class="page-title">Kartičky (Flashcards)</h2>' +
          '<p class="page-subtitle">Čísla účtov, pravidlá účtovania a definície zo všetkých 9 modulov.</p>' +
        '</div>' +
      '</div>' +
      '<div class="toolbar">' +
        '<select id="fc-mod" class="control-select" aria-label="Filter podľa modulu">' + modOpts + '</select>' +
        '<select id="fc-cat" class="control-select" aria-label="Filter podľa typu">' +
          '<option value="all"' + (flashState.category === 'all' ? ' selected' : '') + '>Účty aj definície</option>' +
          '<option value="ucet"' + (flashState.category === 'ucet' ? ' selected' : '') + '>Iba čísla účtov</option>' +
          '<option value="definicia"' + (flashState.category === 'definicia' ? ' selected' : '') + '>Iba definície a limity</option>' +
        '</select>' +
        '<label class="checkbox-control">' +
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

    var legendText = '<strong>A</strong> Aktívny · <strong>K</strong> Korekčný k A · <strong>P</strong> Pasívny · <strong>A/P</strong> Aktívny/Pasívny · <strong>N</strong> Nákladový · <strong>V</strong> Výnosový · <strong>U</strong> Uzávierkový';
    var legendHtml = isDrawer
      ? '<details class="legend-disclosure"><summary>Legenda typov účtov</summary><div class="accounts-legend">' + legendText + '</div></details>'
      : '<div class="accounts-legend">' + legendText + '</div>';

    container.innerHTML = (
      '<div class="toolbar">' +
        '<input type="search" id="' + prefix + 'search" class="control-input toolbar-search" placeholder="Hľadať podľa čísla účtu, názvu alebo použitia..." value="' + esc(accountFilter.query) + '" aria-label="Hľadať účet">' +
        '<select id="' + prefix + 'class" class="control-select" aria-label="Filter triedy">' + classOpts + '</select>' +
        '<select id="' + prefix + 'mod" class="control-select" aria-label="Filter modulu">' + modOpts + '</select>' +
      '</div>' +
      legendHtml +
      '<div id="' + prefix + 'count" class="accounts-count"></div>' +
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

      if (!rows.length) {
        wrapEl.innerHTML = '<div class="callout callout-info">' + svgIcon('info') + '<div class="callout-body">Zadanému filtru nezodpovedá žiaden účet.</div></div>';
        return;
      }

      if (isDrawer) {
        wrapEl.innerHTML =
          '<div class="table-wrap"><table>' +
            '<thead><tr><th>Účet</th><th>Názov a použitie</th><th>Typ</th></tr></thead>' +
            '<tbody>' +
              rows.map(function (a) {
                var tCls = 'type-' + a.type.replace('/', '');
                var modBadges = a.modules.map(function (mId) {
                  return '<span class="pill">M' + mId + '</span>';
                }).join('');
                return (
                  '<tr>' +
                    '<td class="mono"><strong>' + esc(a.code) + '</strong></td>' +
                    '<td><div><strong>' + esc(a.name) + '</strong></div><div class="acc-desc">' + esc(a.desc) + '</div><div class="acc-mod-list">' + modBadges + '</div></td>' +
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
                  return '<a href="#module-' + mId + '" class="pill">M' + mId + '</a>';
                }).join('');
                return (
                  '<tr>' +
                    '<td class="mono"><strong>' + esc(a.code) + '</strong></td>' +
                    '<td>' + esc(a.name) + '</td>' +
                    '<td><span class="type-badge ' + tCls + '" title="' + esc(TYPE_LABELS[a.type] || a.type) + '">' + esc(a.type) + '</span></td>' +
                    '<td>' + esc(a.desc) + '</td>' +
                    '<td><div class="acc-mod-list">' + modLinks + '</div></td>' +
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
    } else if (route === 'practice-test') {
      renderPracticeTestView(main);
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
    if (typeof document !== 'undefined' && (
      !document.getElementById('export-progress-btn') ||
      !document.getElementById('import-progress-btn') ||
      !document.getElementById('import-progress-file') ||
      !document.getElementById('progress-status') ||
      !document.getElementById('badge-practice-test')
    )) {
      errors.push('Missing progress save/load controls');
    }

    var sampleProgress = buildExportPayload({
      completedModules: [1, 9, 9, 99],
      quizBestScores: { '1': { best: 7, total: 8 }, bad: { best: 10, total: 5 } },
      examBestScore: { best: 20, total: 25 },
      practiceTestBest: { best: 38, total: 45 },
      practiceTestSession: { mode: 'mix-1', order: 'random', hideModule: true, exerciseIds: ['m1-ex1', 'm2-ex1'] },
      studentQuizBest: null,
      knownCards: ['fc-1', 'fc-1'],
      theme: 'dark',
      showTrainerAmounts: true,
      trainerDrafts: { 'af-journal': { '0': { amount: '100', md: '221', status: 'checked' } }, 'pt:m1-ex1': { '0': { amount: '115000', md: '315', d: '641', status: 'checked' } } },
      quizProgress: { 'module-1': { answers: { q1: 2 } }, emptySess: { answers: {} } }
    });
    var rt = parseImportedProgress(JSON.stringify(sampleProgress));
    if (
      !rt.ok ||
      rt.state.completedModules.join(',') !== '1,9' ||
      !rt.state.quizBestScores['1'] || rt.state.quizBestScores.bad ||
      !rt.state.practiceTestBest || rt.state.practiceTestBest.best !== 38 ||
      !rt.state.practiceTestSession || rt.state.practiceTestSession.exerciseIds.length !== 2 || !rt.state.practiceTestSession.hideModule ||
      rt.state.showTrainerAmounts !== true ||
      rt.state.knownCards.length !== 1 ||
      !rt.state.trainerDrafts['af-journal'] || rt.state.trainerDrafts['af-journal']['0'].md !== '221' ||
      !rt.state.trainerDrafts['pt:m1-ex1'] || rt.state.trainerDrafts['pt:m1-ex1']['0'].d !== '641' ||
      !rt.state.quizProgress['module-1'] || rt.state.quizProgress['module-1'].answers.q1 !== 2 ||
      rt.state.quizProgress.emptySess
    ) {
      errors.push('Progress serialization round-trip check failed');
    }
    if (
      parseImportedProgress('').ok ||
      parseImportedProgress('{bad').ok ||
      parseImportedProgress('{}').ok ||
      parseImportedProgress('[]').ok
    ) {
      errors.push('Invalid progress import was not rejected');
    }
    var protoRes = parseImportedProgress('{"app":"fu_studium","state":{"quizBestScores":{"__proto__":{"best":1,"total":1}}}}');
    if (!protoRes.ok || ({}).best !== undefined) {
      errors.push('Prototype safety check failed on progress import');
    }
    if (modules.length !== 8) errors.push('Expected 8 standard modules, got ' + modules.length);
    for (var i = 0; i < 8; i++) {
      var expectedId = i + 1;
      if (!modules[i] || modules[i].id !== expectedId) errors.push('Missing module ' + expectedId);
      else if (!modules[i].exercises || !modules[i].exercises.length) errors.push('Module ' + expectedId + ' has no exercises');
    }
    var ptMix = pickPracticeExercises('mix-1', 'random', null);
    var ptModsSeen = {};
    ptMix.forEach(function (it) { ptModsSeen[it.moduleId] = true; });
    if (ptMix.length !== 8 || Object.keys(ptModsSeen).length !== 8) {
      errors.push('Practice test mix-1 did not cover all 8 modules: ' + ptMix.length);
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

    if (studentQuizzes.length !== 265) {
      errors.push('Expected 265 student quiz questions, got ' + studentQuizzes.length);
    } else {
      var seenSqIds = {};
      studentQuizzes.forEach(function (sq) {
        var validCorrect = false;
        if (sq && Array.isArray(sq.options) && sq.options.length >= 3) {
          if (Array.isArray(sq.correct)) {
            validCorrect = sq.correct.length > 0 && sq.correct.every(function (ci) {
              return typeof ci === 'number' && Math.floor(ci) === ci && ci >= 0 && ci < sq.options.length;
            });
          } else if (typeof sq.correct === 'number') {
            validCorrect = Math.floor(sq.correct) === sq.correct && sq.correct >= 0 && sq.correct < sq.options.length;
          }
        }
        if (!sq || !sq.id || seenSqIds[sq.id] || !sq.topic || !STUDENT_TOPIC_LABELS[sq.topic] || !sq.author || !sq.question || !validCorrect) {
          errors.push('Invalid student quiz question ' + (sq && sq.id));
        }
        if (sq && sq.id) seenSqIds[sq.id] = true;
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

    var exportBtn = document.getElementById('export-progress-btn');
    var importBtn = document.getElementById('import-progress-btn');
    var importFile = document.getElementById('import-progress-file');
    if (exportBtn) exportBtn.addEventListener('click', exportProgress);
    if (importBtn && importFile) {
      importBtn.addEventListener('click', function () { importFile.click(); });
      importFile.addEventListener('change', function () {
        if (this.files && this.files[0]) importProgressFile(this.files[0]);
        this.value = '';
      });
    }

    document.getElementById('reset-progress-btn').addEventListener('click', function () {
      if (window.confirm('Naozaj chcete vymazať uložený progres, rozpracované kvízy/príklady, skóre a označené kartičky?')) {
        var keepTheme = state.theme;
        state = cloneDefault();
        state.theme = keepTheme;
        resetInMemoryQuizSessions();
        saveState(true);
        renderRoute();
        setProgressStatus('Progres bol resetovaný', 'ok');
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
