(function () {
  const KEY = 'korean.v1';
  const DAY = 86400000;
  const STEPS = [0, 1, 2, 4, 8, 16, 32, 64];
  const VIEWS = [['home', 'Home'], ['hangul', 'Hangul'], ['builder', 'Builder'], ['cards', 'Flashcards'], ['quiz', 'Quiz'], ['words', 'Words'], ['settings', 'Settings']];
  const root = document.getElementById('app');
  const nav = document.getElementById('nav');
  const ALL = [];
  KR.decks.forEach(function (d) {
    d.cards.forEach(function (c) {
      ALL.push({ id: d.id + ':' + c[0], ko: c[0], rom: c[1], en: c[2], deck: d.id });
    });
  });

  let state = load();
  let view = 'home';
  let session = null;
  let quiz = null;
  let quizMode = 'ko-en';
  let quizDeck = 'all';
  let picked = null;
  let build = { i: 0, v: 0, f: 0 };
  let voice = null;
  let voicesLoaded = false;
  let resetArmed = false;
  let message = '';

  function load() {
    const base = { cards: {}, hangul: {}, days: {}, fresh: { date: '', count: 0 }, settings: { newPerDay: 10, rom: true, rate: 0.9, decks: {} } };
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && typeof raw === 'object') {
        const settings = Object.assign(base.settings, raw.settings || {});
        return Object.assign(base, raw, { settings: settings });
      }
    } catch (e) {}
    return base;
  }

  function save() {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function dateKey(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function today() {
    return dateKey(new Date());
  }

  function midnight() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function streak() {
    const d = new Date();
    if (!state.days[dateKey(d)]) d.setDate(d.getDate() - 1);
    let n = 0;
    while (state.days[dateKey(d)]) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function deckOn(id) {
    return state.settings.decks[id] !== false;
  }

  function dueCards() {
    const now = Date.now();
    return ALL.filter(function (c) {
      const s = state.cards[c.id];
      return s && s.due <= now && deckOn(c.deck);
    });
  }

  function newCards(ignoreLimit) {
    const fresh = ALL.filter(function (c) {
      return !state.cards[c.id] && deckOn(c.deck);
    });
    if (ignoreLimit) return fresh.slice(0, 10);
    const used = state.fresh.date === today() ? state.fresh.count : 0;
    return fresh.slice(0, Math.max(0, state.settings.newPerDay - used));
  }

  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const list = speechSynthesis.getVoices();
    if (list.length) voicesLoaded = true;
    const ko = list.filter(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf('ko') === 0;
    });
    voice = ko.find(function (v) { return /natural/i.test(v.name); }) || ko[0] || null;
  }

  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ko-KR';
    if (voice) u.voice = voice;
    u.rate = state.settings.rate;
    speechSynthesis.speak(u);
  }

  function syllable() {
    const code = 0xAC00 + (build.i * 21 + build.v) * 28 + KR.finals[build.f][2];
    return String.fromCharCode(code);
  }

  function go(v) {
    view = v;
    resetArmed = false;
    message = '';
    render();
    window.scrollTo(0, 0);
  }

  function render() {
    nav.innerHTML = VIEWS.map(function (v) {
      return '<button data-view="' + v[0] + '" class="' + (view === v[0] ? 'on' : '') + '">' + v[1] + '</button>';
    }).join('');
    const views = { home: homeView, hangul: hangulView, builder: builderView, cards: cardsView, quiz: quizView, words: wordsView, settings: settingsView };
    root.innerHTML = views[view]();
  }

  function homeView() {
    const due = dueCards().length;
    const fresh = newCards().length;
    const learned = ALL.filter(function (c) { return state.cards[c.id] && state.cards[c.id].box >= 1; }).length;
    const letters = KR.hangul.reduce(function (n, g) { return n + g.items.length; }, 0);
    const known = Object.keys(state.hangul).filter(function (k) { return state.hangul[k] >= 3; }).length;
    let next;
    if (known < 24) {
      next = '<p>Start with the alphabet. Hangul has 24 basic letters and most people can read it within a few days.</p>' +
        '<div class="row"><button class="btn primary" data-view="hangul">Learn Hangul</button>' +
        '<button class="btn" data-view="cards">Go to flashcards</button></div>';
    } else if (due + fresh > 0) {
      next = '<p>You have ' + due + ' cards to review and ' + fresh + ' new cards ready.</p>' +
        '<div class="row"><button class="btn primary" data-act="start">Start today\'s session</button></div>';
    } else {
      next = '<p>You are done for today. Try a quiz or come back tomorrow.</p>' +
        '<div class="row"><button class="btn primary" data-view="quiz">Take a quiz</button></div>';
    }
    let notice = '';
    if (voicesLoaded && !voice) {
      notice = '<div class="panel notice"><b>No Korean voice found.</b> Audio needs a Korean voice. ' +
        'Open this app with Start Korean.bat so it runs in Microsoft Edge, or add one in Windows Settings, Time and language, Speech, Add voices, Korean.</div>';
    }
    return '<h1>안녕하세요</h1><p class="dim">Welcome back. A little every day works better than a lot once a week.</p>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + streak() + '</b><span>day streak</span></div>' +
      '<div class="stat"><b>' + due + '</b><span>cards due</span></div>' +
      '<div class="stat"><b>' + learned + ' / ' + ALL.length + '</b><span>words learned</span></div>' +
      '<div class="stat"><b>' + known + ' / ' + letters + '</b><span>letters known</span></div>' +
      '</div>' + notice +
      '<div class="panel"><h2 style="margin-top:0">What to do next</h2>' + next + '</div>';
  }

  function hangulView() {
    let detail = '<div class="panel dim">Click any letter to hear it.</div>';
    if (picked) {
      const it = KR.hangul[picked.g].items[picked.i];
      detail = '<div class="panel detail"><div class="big">' + it[0] + '</div><div><div class="rom" style="font-size:22px;color:var(--accent)">' + esc(it[1]) + '</div>' +
        '<div>' + esc(it[3]) + '</div><div class="dim">Played as ' + it[2] + '</div>' +
        '<div class="row" style="margin-top:8px"><button class="btn small" data-act="say" data-say="' + it[2] + '">Play again</button></div></div></div>';
    }
    const groups = KR.hangul.map(function (g, gi) {
      const cells = g.items.map(function (it, ii) {
        const cls = 'cell' + ((state.hangul[it[0]] || 0) >= 3 ? ' known' : '') + (picked && picked.g === gi && picked.i === ii ? ' sel' : '');
        return '<button class="' + cls + '" data-act="letter" data-g="' + gi + '" data-i="' + ii + '"><span class="ko">' + it[0] + '</span><span class="rom">' + esc(it[1]) + '</span></button>';
      }).join('');
      return '<div class="deckhead"><h2>' + esc(g.name) + '</h2><button class="btn small" data-act="hquiz" data-g="' + gi + '">Quiz this group</button></div>' +
        '<p class="dim">' + esc(g.note) + '</p><div class="grid">' + cells + '</div>';
    }).join('');
    return '<h1>Hangul</h1><p class="dim">The Korean alphabet. A green underline means you have answered that letter correctly three times.</p>' +
      detail + groups +
      '<div class="row" style="margin-top:20px"><button class="btn primary" data-act="hquiz" data-g="all">Quiz all letters</button></div>';
  }

  function builderView() {
    const s = syllable();
    const rom = KR.initials[build.i][1] + KR.vowels[build.v][1] + KR.finals[build.f][1];
    function picks(list, key, cur) {
      return '<div class="pick">' + list.map(function (x, n) {
        return '<button data-act="build" data-k="' + key + '" data-n="' + n + '" class="' + (cur === n ? 'on' : '') + '">' + x[0] + '</button>';
      }).join('') + '</div>';
    }
    return '<h1>Syllable builder</h1>' +
      '<p class="dim">Korean letters are stacked into blocks, one block per syllable. Every block has a first consonant and a vowel, and may have a final consonant underneath. When a syllable starts with a vowel sound, the silent ㅇ fills the first spot.</p>' +
      '<div class="card"><div class="ko" style="font-size:96px">' + s + '</div><div class="rom">' + esc(rom) + '</div>' +
      '<div class="row center"><button class="btn primary" data-act="say" data-say="' + s + '">Play</button></div></div>' +
      '<h2>First consonant</h2>' + picks(KR.initials, 'i', build.i) +
      '<h2>Vowel</h2>' + picks(KR.vowels, 'v', build.v) +
      '<h2>Final consonant</h2>' + picks(KR.finals, 'f', build.f);
  }

  function startSession(extra) {
    const queue = shuffle(dueCards()).concat(newCards(extra));
    session = queue.length ? { queue: queue, shown: false, done: 0, total: queue.length } : null;
    view = 'cards';
    render();
  }

  function grade(g) {
    if (!session || !session.shown) return;
    const card = session.queue.shift();
    const isNew = !state.cards[card.id];
    const s = state.cards[card.id] || { box: 0, due: 0 };
    if (isNew) {
      if (state.fresh.date !== today()) state.fresh = { date: today(), count: 0 };
      state.fresh.count++;
    }
    if (g === 'again') {
      s.box = 0;
      s.due = Date.now();
      session.queue.push(card);
    } else {
      s.box = Math.min(7, s.box + (g === 'easy' ? 2 : 1));
      s.due = midnight() + STEPS[s.box] * DAY;
      session.done++;
    }
    state.cards[card.id] = s;
    state.days[today()] = (state.days[today()] || 0) + 1;
    save();
    session.shown = false;
    if (!session.queue.length) session.finished = true;
    render();
  }

  function cardsView() {
    if (session && session.finished) {
      const n = session.done;
      session = null;
      return '<h1>Flashcards</h1><div class="card"><div class="en">Session complete</div><div class="dim">' + n + ' cards reviewed.</div>' +
        '<div class="row center"><button class="btn" data-act="more">Study 10 more new cards</button><button class="btn primary" data-view="home">Back to home</button></div></div>';
    }
    if (!session) {
      const due = dueCards().length;
      const fresh = newCards().length;
      const body = due + fresh > 0
        ? '<div class="en">' + due + ' to review, ' + fresh + ' new</div><div class="row center"><button class="btn primary" data-act="start">Start</button></div>'
        : '<div class="en">Nothing due right now</div><div class="dim">Cards come back on a schedule that gets longer each time you remember them.</div>' +
          '<div class="row center"><button class="btn" data-act="more">Study 10 more new cards</button></div>';
      return '<h1>Flashcards</h1><p class="dim">Words you find hard come back sooner. Words you know come back later. Choose which decks are included on the Words page.</p>' +
        '<div class="card">' + body + '</div>';
    }
    const c = session.queue[0];
    const pct = Math.round(100 * session.done / session.total);
    let inner = '<div class="ko">' + esc(c.ko) + '</div>';
    let buttons;
    if (session.shown) {
      inner += (state.settings.rom ? '<div class="rom">' + esc(c.rom) + '</div>' : '') + '<div class="en">' + esc(c.en) + '</div>' +
        '<div class="row center"><button class="btn small" data-act="say" data-say="' + esc(c.ko) + '">Play again</button></div>';
      buttons = '<button class="btn bad" data-act="grade" data-g="again">Again <kbd>1</kbd></button>' +
        '<button class="btn" data-act="grade" data-g="good">Good <kbd>2</kbd></button>' +
        '<button class="btn good" data-act="grade" data-g="easy">Easy <kbd>3</kbd></button>';
    } else {
      buttons = '<button class="btn primary" data-act="reveal">Show answer <kbd>Space</kbd></button>';
    }
    return '<h1>Flashcards</h1><div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '<p class="dim">' + session.queue.length + ' left' + (state.cards[c.id] ? '' : ' · new word') + '</p>' +
      '<div class="card">' + inner + '</div><div class="row center">' + buttons + '</div>';
  }

  function startQuiz(title, pool, mode, back) {
    const items = shuffle(pool.slice()).slice(0, 10).map(function (it) {
      const opts = [it.a];
      shuffle(pool.filter(function (p) { return p.a !== it.a && p.q !== it.q; })).forEach(function (w) {
        if (opts.length < 4 && opts.indexOf(w.a) < 0) opts.push(w.a);
      });
      return { q: it.q, a: it.a, say: it.say, key: it.key, note: it.note, opts: shuffle(opts) };
    });
    quiz = { title: title, items: items, i: 0, score: 0, pick: null, mode: mode, back: back, done: false };
    view = 'quiz';
    render();
    if (mode === 'listen') speak(items[0].say);
  }

  function vocabQuiz() {
    let pool = ALL.filter(function (c) { return quizDeck === 'all' ? deckOn(c.deck) : c.deck === quizDeck; });
    if (pool.length < 4) pool = ALL.slice();
    const items = pool.map(function (c) {
      const note = c.ko + (state.settings.rom ? ' (' + c.rom + ')' : '') + ' = ' + c.en;
      if (quizMode === 'en-ko') return { q: c.en, a: c.ko, say: c.ko, note: note };
      return { q: c.ko, a: c.en, say: c.ko, note: note };
    });
    const titles = { 'ko-en': 'Korean to English', 'en-ko': 'English to Korean', listen: 'Listening' };
    startQuiz(titles[quizMode], items, quizMode, 'quiz');
  }

  function hangulQuiz(g) {
    const groups = g === 'all' ? KR.hangul : [KR.hangul[Number(g)]];
    const pool = [];
    groups.forEach(function (grp) {
      grp.items.forEach(function (it) {
        pool.push({ q: it[0], a: it[1], say: it[2], key: it[0], note: it[0] + ' = ' + it[1] + '. ' + it[3] });
      });
    });
    startQuiz(g === 'all' ? 'All letters' : groups[0].name, pool, 'ko-en', 'hangul');
    quiz.g = g;
  }

  function answer(opt) {
    if (!quiz || quiz.done || quiz.pick !== null) return;
    const it = quiz.items[quiz.i];
    quiz.pick = opt;
    const ok = opt === it.a;
    if (ok) quiz.score++;
    if (it.key) {
      state.hangul[it.key] = Math.max(0, (state.hangul[it.key] || 0) + (ok ? 1 : -1));
    }
    state.days[today()] = (state.days[today()] || 0) + 1;
    save();
    speak(it.say);
    render();
  }

  function nextQuestion() {
    if (!quiz || quiz.pick === null) return;
    quiz.i++;
    quiz.pick = null;
    if (quiz.i >= quiz.items.length) quiz.done = true;
    render();
    if (!quiz.done && quiz.mode === 'listen') speak(quiz.items[quiz.i].say);
  }

  function quizView() {
    if (!quiz) {
      const modes = [['ko-en', 'Korean to English'], ['en-ko', 'English to Korean'], ['listen', 'Listening']];
      return '<h1>Quiz</h1><p class="dim">Ten multiple choice questions.</p><div class="panel">' +
        '<div class="field"><span>Type</span><div class="row">' + modes.map(function (m) {
          return '<button class="btn small' + (quizMode === m[0] ? ' on' : '') + '" data-act="qmode" data-m="' + m[0] + '">' + m[1] + '</button>';
        }).join('') + '</div></div>' +
        '<div class="field"><span>Words</span><select data-set="qdeck"><option value="all">All my decks</option>' + KR.decks.map(function (d) {
          return '<option value="' + d.id + '"' + (quizDeck === d.id ? ' selected' : '') + '>' + esc(d.name) + '</option>';
        }).join('') + '</select></div></div>' +
        '<div class="row"><button class="btn primary" data-act="qstart">Start quiz</button></div>';
    }
    if (quiz.done) {
      const back = quiz.back;
      const html = '<h1>' + esc(quiz.title) + '</h1><div class="card"><div class="ko">' + quiz.score + ' / ' + quiz.items.length + '</div>' +
        '<div class="dim">' + (quiz.score === quiz.items.length ? 'Perfect score.' : 'Keep going, repetition is what makes it stick.') + '</div>' +
        '<div class="row center"><button class="btn primary" data-act="qagain">Again</button><button class="btn" data-act="qexit" data-back="' + back + '">Done</button></div></div>';
      return html;
    }
    const it = quiz.items[quiz.i];
    const answered = quiz.pick !== null;
    let prompt;
    if (quiz.mode === 'listen' && !answered) {
      prompt = '<div class="prompt">Listen and choose the meaning</div><div class="row center"><button class="btn primary" data-act="say" data-say="' + esc(it.say) + '">Play again</button></div>';
    } else {
      prompt = '<div class="' + (quiz.mode === 'en-ko' ? 'prompt' : 'ko') + '">' + esc(it.q) + '</div>';
    }
    if (answered) {
      prompt += '<div class="dim">' + esc(it.note) + '</div>';
    }
    const opts = it.opts.map(function (o, n) {
      let cls = 'opt';
      if (answered && o === it.a) cls += ' right';
      else if (answered && o === quiz.pick) cls += ' wrong';
      return '<button class="' + cls + '" data-act="answer" data-n="' + n + '"' + (answered ? ' disabled' : '') + '>' + esc(o) + '</button>';
    }).join('');
    return '<h1>' + esc(quiz.title) + '</h1><div class="bar"><i style="width:' + (100 * quiz.i / quiz.items.length) + '%"></i></div>' +
      '<p class="dim">Question ' + (quiz.i + 1) + ' of ' + quiz.items.length + ' · Score ' + quiz.score + '</p>' +
      '<div class="card" style="min-height:180px">' + prompt + '</div><div class="opts">' + opts + '</div>' +
      '<div class="row center">' + (answered ? '<button class="btn primary" data-act="qnext">Next <kbd>Enter</kbd></button>' : '') +
      '<button class="btn small" data-act="qexit" data-back="' + quiz.back + '">Quit</button></div>';
  }

  function wordsView() {
    return '<h1>Words</h1><p class="dim">Click a word to hear it. Untick a deck to leave it out of flashcards and quizzes.</p>' + KR.decks.map(function (d) {
      const rows = d.cards.map(function (c) {
        const s = state.cards[d.id + ':' + c[0]];
        const lv = !s ? 'New' : s.box === 0 ? 'Learning' : 'Level ' + s.box;
        return '<tr class="word" data-act="say" data-say="' + esc(c[0]) + '"><td class="ko">' + esc(c[0]) + '</td>' +
          (state.settings.rom ? '<td class="dim">' + esc(c[1]) + '</td>' : '') + '<td>' + esc(c[2]) + '</td><td class="lv">' + lv + '</td></tr>';
      }).join('');
      return '<div class="panel"><div class="deckhead"><h2 style="margin:0">' + esc(d.name) + '</h2>' +
        '<label class="check"><input type="checkbox" data-set="deck" data-id="' + d.id + '"' + (deckOn(d.id) ? ' checked' : '') + '> Study this deck</label></div>' +
        '<table>' + rows + '</table></div>';
    }).join('');
  }

  function settingsView() {
    const voiceText = !('speechSynthesis' in window) ? 'Speech is not supported in this browser' : voice ? voice.name : voicesLoaded ? 'No Korean voice found' : 'Checking';
    return '<h1>Settings</h1><div class="panel">' +
      '<div class="field"><span>New words per day</span><input type="number" min="0" max="50" data-set="newPerDay" value="' + state.settings.newPerDay + '"></div>' +
      '<div class="field"><span>Show romanization<br><span class="dim">Turn this off once you can read Hangul.</span></span><input type="checkbox" data-set="rom"' + (state.settings.rom ? ' checked' : '') + '></div>' +
      '<div class="field"><span>Speech speed</span><input type="range" min="0.5" max="1.2" step="0.1" data-set="rate" value="' + state.settings.rate + '"></div>' +
      '<div class="field"><span>Voice</span><span class="row"><span class="dim">' + esc(voiceText) + '</span><button class="btn small" data-act="say" data-say="안녕하세요">Test</button></span></div>' +
      '</div><div class="panel">' +
      '<div class="field"><span>Backup<br><span class="dim">Progress is stored in this browser. Save a backup file now and then.</span></span>' +
      '<span class="row"><button class="btn small" data-act="export">Save backup</button><button class="btn small" data-act="import">Load backup</button></span></div>' +
      '<div class="field"><span>Reset all progress</span><button class="btn small bad" data-act="reset">' + (resetArmed ? 'Click again to confirm' : 'Reset') + '</button></div>' +
      '</div>' + (message ? '<p class="dim">' + esc(message) + '</p>' : '') +
      '<input type="file" id="importFile" accept="application/json,.json" hidden>';
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'korean-backup-' + today() + '.json';
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const data = JSON.parse(reader.result);
        if (!data || typeof data.cards !== 'object' || typeof data.settings !== 'object') throw new Error('bad');
        localStorage.setItem(KEY, JSON.stringify(data));
        state = load();
        message = 'Backup loaded.';
      } catch (e) {
        message = 'That file is not a Korean backup.';
      }
      render();
    };
    reader.readAsText(file);
  }

  document.addEventListener('click', function (e) {
    const v = e.target.closest('[data-view]');
    if (v) {
      if (v.dataset.view === 'quiz' && quiz && quiz.back === 'hangul') quiz = null;
      go(v.dataset.view);
      return;
    }
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const d = el.dataset;
    switch (d.act) {
      case 'say': speak(d.say); break;
      case 'letter':
        picked = { g: Number(d.g), i: Number(d.i) };
        speak(KR.hangul[picked.g].items[picked.i][2]);
        render();
        break;
      case 'hquiz': hangulQuiz(d.g); break;
      case 'build':
        build[d.k] = Number(d.n);
        render();
        speak(syllable());
        break;
      case 'start': startSession(false); break;
      case 'more': startSession(true); break;
      case 'reveal':
        session.shown = true;
        speak(session.queue[0].ko);
        render();
        break;
      case 'grade': grade(d.g); break;
      case 'qmode': quizMode = d.m; render(); break;
      case 'qstart': vocabQuiz(); break;
      case 'answer': answer(quiz.items[quiz.i].opts[Number(d.n)]); break;
      case 'qnext': nextQuestion(); break;
      case 'qagain':
        if (quiz.back === 'hangul') hangulQuiz(quiz.g); else vocabQuiz();
        break;
      case 'qexit':
        quiz = null;
        go(d.back);
        break;
      case 'export': exportBackup(); break;
      case 'import': document.getElementById('importFile').click(); break;
      case 'reset':
        if (resetArmed) {
          localStorage.removeItem(KEY);
          state = load();
          session = null;
          quiz = null;
          resetArmed = false;
          message = 'Progress reset.';
        } else {
          resetArmed = true;
        }
        render();
        break;
    }
  });

  document.addEventListener('change', function (e) {
    const el = e.target;
    if (el.id === 'importFile') {
      if (el.files[0]) importBackup(el.files[0]);
      return;
    }
    const k = el.dataset.set;
    if (!k) return;
    if (k === 'qdeck') { quizDeck = el.value; return; }
    if (k === 'deck') state.settings.decks[el.dataset.id] = el.checked;
    if (k === 'rom') state.settings.rom = el.checked;
    if (k === 'rate') state.settings.rate = Number(el.value);
    if (k === 'newPerDay') state.settings.newPerDay = Math.max(0, Math.min(50, Math.floor(Number(el.value) || 0)));
    save();
  });

  document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (view === 'cards' && session && !session.finished) {
      if (!session.shown && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        session.shown = true;
        speak(session.queue[0].ko);
        render();
      } else if (session.shown && ['1', '2', '3'].indexOf(e.key) >= 0) {
        grade(['again', 'good', 'easy'][Number(e.key) - 1]);
      }
    } else if (view === 'quiz' && quiz && !quiz.done) {
      if (quiz.pick === null && ['1', '2', '3', '4'].indexOf(e.key) >= 0) {
        const opt = quiz.items[quiz.i].opts[Number(e.key) - 1];
        if (opt !== undefined) answer(opt);
      } else if (quiz.pick !== null && e.key === 'Enter') {
        e.preventDefault();
        nextQuestion();
      }
    }
  });

  if ('speechSynthesis' in window) {
    pickVoice();
    speechSynthesis.addEventListener('voiceschanged', function () {
      pickVoice();
      if (view === 'home' || view === 'settings') render();
    });
  }

  render();
})();
