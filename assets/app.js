(function () {
  const KEY = 'korean.v1';
  const DAY = 86400000;
  const STEPS = [0, 1, 2, 4, 8, 16, 32, 64];
  const VIEWS = [['home', 'Home', 'Learn'], ['course', 'Course', 'Learn'], ['reading', 'Reading', 'Learn'], ['speaking', 'Speaking', 'Learn'], ['listen', 'Listening', 'Learn'], ['cards', 'Flashcards', 'Practise'], ['quiz', 'Quiz', 'Practise'], ['games', 'Games', 'Practise'], ['workbook', 'Workbook', 'Practise'], ['print', 'Printouts', 'Practise'], ['homework', 'Homework', 'Practise'], ['guide', 'Guide', 'Reference'], ['hangul', 'Hangul', 'Reference'], ['builder', 'Builder', 'Reference'], ['words', 'Words', 'Reference'], ['settings', 'Settings', 'You']];
  const KINDS = {
    basics: 'A short read on how Korean is put together, with examples to listen to, then questions to check it has sunk in. About 10 minutes.',
    hangul: 'How the letters are designed, the new letters and how to shape each one, then reading, listening, dictation and speaking practice. About 20 minutes.',
    lesson: 'A new conversation, then reading, listening, writing and speaking practice. About 20 to 25 minutes.',
    recap: 'A look back at the week, then extra practice on the phrases you missed most.',
    test: 'Twenty questions on this week: reading, listening, writing and speaking. The pass mark is 80 percent.',
    mrecap: 'A look back at the whole month, then extra practice on the phrases you missed most.',
    mtest: 'Thirty questions on the whole month: reading, listening, writing and speaking. The pass mark is 80 percent.'
  };
  const CHO = KR.initials.map(function (x) { return x[0]; });
  const JUNG = KR.vowels.map(function (x) { return x[0]; });
  const JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const REP = {
    'ㄱ': 'ㄱ', 'ㄲ': 'ㄱ', 'ㅋ': 'ㄱ', 'ㄳ': 'ㄱ', 'ㄺ': 'ㄱ', 'ㄴ': 'ㄴ', 'ㄵ': 'ㄴ', 'ㄶ': 'ㄴ',
    'ㄷ': 'ㄷ', 'ㅅ': 'ㄷ', 'ㅆ': 'ㄷ', 'ㅈ': 'ㄷ', 'ㅊ': 'ㄷ', 'ㅌ': 'ㄷ', 'ㅎ': 'ㄷ',
    'ㄹ': 'ㄹ', 'ㄼ': 'ㄹ', 'ㄽ': 'ㄹ', 'ㄾ': 'ㄹ', 'ㅀ': 'ㄹ', 'ㅁ': 'ㅁ', 'ㄻ': 'ㅁ',
    'ㅂ': 'ㅂ', 'ㅍ': 'ㅂ', 'ㅄ': 'ㅂ', 'ㄿ': 'ㅂ', 'ㅇ': 'ㅇ'
  };
  const SPLIT = { 'ㄳ': 'ㄱㅅ', 'ㄵ': 'ㄴㅈ', 'ㄶ': 'ㄴㅎ', 'ㄺ': 'ㄹㄱ', 'ㄻ': 'ㄹㅁ', 'ㄼ': 'ㄹㅂ', 'ㄽ': 'ㄹㅅ', 'ㄾ': 'ㄹㅌ', 'ㄿ': 'ㄹㅍ', 'ㅀ': 'ㄹㅎ', 'ㅄ': 'ㅂㅅ' };
  const ASP = { 'ㄱ': 'ㅋ', 'ㄷ': 'ㅌ', 'ㅂ': 'ㅍ', 'ㅈ': 'ㅊ' };
  const TENSE = { 'ㄱ': 'ㄲ', 'ㄷ': 'ㄸ', 'ㅂ': 'ㅃ', 'ㅅ': 'ㅆ', 'ㅈ': 'ㅉ' };
  const NASAL = { 'ㄱ': 'ㅇ', 'ㄷ': 'ㄴ', 'ㅂ': 'ㅁ' };
  const ENDS = { 'ㄱ': 'k', 'ㄴ': 'n', 'ㄷ': 't', 'ㄹ': 'l', 'ㅁ': 'm', 'ㅂ': 'p', 'ㅇ': 'ng' };
  const DAYS = [];
  KR.primer.forEach(function (pr, i) {
    DAYS.push({ id: 'h' + (i + 1), type: 'hangul', week: -1, lesson: i, title: pr.title });
  });
  KR.basics.forEach(function (b, i) {
    DAYS.push({ id: 'b' + (i + 1), type: 'basics', week: -1, lesson: i, title: b.title });
  });
  KR.course.forEach(function (w, wi) {
    const wn = wi + 1;
    w.lessons.forEach(function (l, li) {
      DAYS.push({ id: 'w' + wn + 'd' + (li + 1), type: 'lesson', week: wi, lesson: li, title: l.title });
    });
    DAYS.push({ id: 'w' + wn + 'recap', type: 'recap', week: wi, title: 'Week ' + wn + ' recap' });
    DAYS.push({ id: 'w' + wn + 'test', type: 'test', week: wi, title: 'Week ' + wn + ' test' });
    if (wn % 4 === 0) {
      DAYS.push({ id: 'm' + wn / 4 + 'recap', type: 'mrecap', week: wi, title: 'Month ' + wn / 4 + ' recap' });
      DAYS.push({ id: 'm' + wn / 4 + 'test', type: 'mtest', week: wi, title: 'Month ' + wn / 4 + ' test' });
    }
  });
  const root = document.getElementById('app');
  const nav = document.getElementById('nav');
  const ALL = [];
  KR.decks.forEach(function (d) {
    d.cards.forEach(function (c) {
      ALL.push({ id: d.id + ':' + c[0], ko: c[0], rom: c[1], en: c[2], deck: d.id });
    });
  });
  const DECKS = KR.decks.concat([{ id: 'course', name: 'Course phrases' }]);
  const taken = {};
  ALL.forEach(function (c) { taken[norm(c.ko)] = true; });
  KR.course.forEach(function (w, wi) {
    w.lessons.forEach(function (l, li) {
      l.lines.map(function (x) { return x.slice(1); }).concat(l.words).forEach(function (c) {
        if (taken[norm(c[0])]) return;
        taken[norm(c[0])] = true;
        ALL.push({ id: 'course:' + c[0], ko: c[0], rom: c[1], en: c[2], deck: 'course', day: 'w' + (wi + 1) + 'd' + (li + 1) });
      });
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
  let course = null;
  let rec = null;
  let recUrl = '';
  let recState = '';
  let bd = null;
  let romPeek = false;
  let daily = null;
  let hearing = false;
  let heard = null;
  let lib = null;
  let guideTab = 0;
  let adsLoaded = false;
  let sheet = null;
  const trail = [];
  let hwUnit = null;
  let audio = null;
  let audioTimer = null;
  let audioRun = 0;
  let wake = null;
  let game = null;
  let gameAll = false;

  function load() {
    const base = { cards: {}, hangul: {}, days: {}, fresh: { date: '', count: 0 }, course: {}, settings: { theme: 'system', newPerDay: 10, romMode: 'auto', rate: 0.9, tiles: true, hear: false, dayLen: 'long', decks: {} } };
    let out = base;
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && typeof raw === 'object') {
        const settings = Object.assign(base.settings, raw.settings || {});
        if (raw.settings && raw.settings.rom === false && !raw.settings.romMode) settings.romMode = 'never';
        out = Object.assign(base, raw, { settings: settings });
      }
    } catch (e) {}
    if (!out.course || typeof out.course !== 'object') out.course = {};
    out.course.done = out.course.done || {};
    out.course.miss = out.course.miss || {};
    if (!out.lib || typeof out.lib !== 'object') out.lib = {};
    out.lib.read = out.lib.read || {};
    out.lib.spoke = out.lib.spoke || {};
    if (!out.hw || typeof out.hw !== 'object') out.hw = {};
    if (!out.games || typeof out.games !== 'object') out.games = {};
    return out;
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

  function unlockedCard(c) {
    return c.deck !== 'course' || !!state.course.done[c.day];
  }

  function doneToday() {
    return DAYS.some(function (d) {
      const r = state.course.done[d.id];
      return r && r.total && r.date === today();
    });
  }

  function romOn() {
    const m = state.settings.romMode;
    if (romPeek || (view === 'course' && course && course.day.type === 'hangul')) return true;
    return m === 'always' || (m === 'auto' && !state.course.done.w1test);
  }

  function sayOf(it) {
    return it.say || it.ko;
  }

  function minutes() {
    return Math.floor((Date.now() - daily.start) / 60000);
  }

  function newCards(ignoreLimit) {
    const fresh = ALL.filter(function (c) {
      return !state.cards[c.id] && deckOn(c.deck) && unlockedCard(c);
    }).sort(function (a, b) {
      return (b.deck === 'course') - (a.deck === 'course');
    });
    if (ignoreLimit) return fresh.slice(0, 10);
    if (DAYS.some(function (d) { return d.type === 'hangul' && !state.course.done[d.id]; })) return [];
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
    voice = ko.find(function (v) { return /natural/i.test(v.name); }) || ko.find(function (v) { return /google/i.test(v.name); }) || ko[0] || null;
  }

  function speak(text, keep, rate) {
    if (!('speechSynthesis' in window)) return;
    if (!keep) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ko-KR';
    if (voice) u.voice = voice;
    u.rate = rate || state.settings.rate;
    speechSynthesis.speak(u);
  }

  function soundOut(word) {
    Object.keys(KR.sounds).forEach(function (k) {
      word = word.split(k).join(KR.sounds[k]);
    });
    const s = [];
    for (let n = 0; n < word.length; n++) {
      const code = word.charCodeAt(n) - 0xAC00;
      if (code >= 0 && code <= 11171) s.push({ i: CHO[Math.floor(code / 588)], v: JUNG[Math.floor(code % 588 / 28)], f: JONG[code % 28] });
    }
    for (let n = 0; n < s.length; n++) {
      const a = s[n];
      const b = s[n + 1];
      if (!a.f) continue;
      const pair = SPLIT[a.f];
      const first = pair ? pair[0] : '';
      const last = pair ? pair[1] : a.f;
      if (b && b.i === 'ㅇ') {
        if (a.f === 'ㅇ') continue;
        let keep = first;
        let move = last;
        if (move === 'ㅎ') {
          move = keep;
          keep = '';
        }
        if (b.v === 'ㅣ' && move === 'ㄷ') move = 'ㅈ';
        if (b.v === 'ㅣ' && move === 'ㅌ') move = 'ㅊ';
        a.f = keep;
        if (move) b.i = move;
        if (NASAL[a.f] && TENSE[b.i]) b.t = TENSE[b.i];
        continue;
      }
      if (b && b.i === 'ㅎ' && last !== 'ㅎ') {
        const src = last === 'ㅈ' ? 'ㅈ' : REP[last];
        if (ASP[src]) {
          b.i = ASP[src];
          a.f = first;
          continue;
        }
      }
      if (b && last === 'ㅎ') {
        if (ASP[b.i] || b.i === 'ㅅ') {
          if (ASP[b.i]) b.i = ASP[b.i];
          else b.t = 'ㅆ';
          a.f = first;
          continue;
        }
        if (b.i === 'ㄴ') a.f = first || 'ㄴ';
      }
      a.f = REP[a.f];
      if (!b) continue;
      if (NASAL[a.f] && TENSE[b.i]) {
        b.t = TENSE[b.i];
      } else if (b.i === 'ㄴ' || b.i === 'ㅁ') {
        a.f = NASAL[a.f] || a.f;
        if (a.f === 'ㄹ' && b.i === 'ㄴ') b.i = 'ㄹ';
      } else if (b.i === 'ㄹ') {
        if (a.f === 'ㄴ') {
          a.f = 'ㄹ';
        } else if (a.f !== 'ㄹ') {
          b.i = 'ㄴ';
          a.f = NASAL[a.f] || a.f;
        }
      }
    }
    s.forEach(function (x, n) {
      const ci = CHO.indexOf(x.i);
      const vi = JUNG.indexOf(x.v);
      x.ch = String.fromCharCode(0xAC00 + (CHO.indexOf(x.t || x.i) * 21 + vi) * 28 + JONG.indexOf(x.f));
      x.ri = x.i === 'ㄹ' && n > 0 && s[n - 1].f === 'ㄹ' ? 'l' : KR.initials[ci][1];
      x.rom = x.ri + KR.vowels[vi][1] + (ENDS[x.f] || '');
    });
    return s;
  }

  const EASY = {
    'ㅏ': 'ah', 'ㅐ': 'eh', 'ㅑ': 'yah', 'ㅒ': 'yeh', 'ㅓ': 'uh', 'ㅔ': 'eh', 'ㅕ': 'yuh', 'ㅖ': 'yeh', 'ㅗ': 'oh', 'ㅘ': 'wah', 'ㅙ': 'weh',
    'ㅚ': 'weh', 'ㅛ': 'yoh', 'ㅜ': 'oo', 'ㅝ': 'wuh', 'ㅞ': 'weh', 'ㅟ': 'wee', 'ㅠ': 'yoo', 'ㅡ': 'eu', 'ㅢ': 'eui', 'ㅣ': 'ee'
  };

  function easyOf(ko) {
    return ko.replace(/[^가-힣 ]/g, ' ').split(' ').map(function (w) {
      return soundOut(w).map(function (x) {
        const c = x.t || x.i;
        let v = EASY[x.v];
        let ini = c === 'ㄹ' ? x.ri : KR.initials[CHO.indexOf(c)][1];
        if (c === 'ㅅ' && 'ㅣㅑㅕㅛㅠㅒㅖㅟ'.indexOf(x.v) >= 0) {
          ini = 'sh';
          if (v[0] === 'y') v = v.slice(1);
        }
        return ini + v + (ENDS[x.f] || '');
      }).join('-');
    }).filter(Boolean).join(' ');
  }

  function sayText(ko, rom) {
    const easy = easyOf(ko);
    return esc(rom) + (easy ? ' <span class="easy">- ' + esc(easy) + '</span>' : '');
  }

  function sayHtml(ko, rom) {
    return '<div class="rom"><span class="lab">say</span>' + sayText(ko, rom) + '</div>';
  }

  function meansHtml(en, cls) {
    return '<div class="' + cls + '"><span class="lab">means</span>' + esc(en) + '</div>';
  }

  function openBreakdown(text) {
    const words = text.split(' ').map(soundOut).filter(function (w) { return w.length; });
    if (!words.length) return;
    const flat = words.reduce(function (a, w) { return a.concat(w); }, []);
    const said = words.map(function (w) { return w.map(function (x) { return x.ch; }).join(''); }).join(' ');
    const written = text.replace(/[^가-힣 ]/g, '').replace(/ +/g, ' ').trim();
    bd = { text: text, words: words, flat: flat, said: said, shifted: said !== written, pick: 0 };
    render();
    speak(text);
  }

  function partHtml(ch, rom, tip) {
    return '<div class="part"><b class="ko">' + ch + '</b><div><span class="rom">' + esc(rom || 'silent') + '</span><div>' + esc(tip || '') + '</div></div></div>';
  }

  function breakdownHtml() {
    let n = 0;
    const chips = bd.words.map(function (w) {
      return '<span class="wordgrp">' + w.map(function (x) {
        const k = n++;
        return '<button class="syl' + (bd.pick === k ? ' on' : '') + '" data-act="bdpick" data-n="' + k + '"><span class="ko">' + x.ch + '</span><span class="rom">' + esc(x.rom) + '</span></button>';
      }).join('') + '</span>';
    }).join('');
    const x = bd.flat[bd.pick];
    return '<div class="shade" data-act="bdclose"></div><div class="sheet">' +
      '<div class="deckhead"><h2 style="margin:0">Pronunciation</h2><button class="btn small" data-act="bdclose">Close <kbd>Esc</kbd></button></div>' +
      '<div class="ko whole">' + esc(bd.text) + '</div>' +
      (bd.shifted ? '<p>Sounds like <b class="ko">' + esc(bd.said) + '</b><br><span class="dim">Sounds shift where syllables meet. A final consonant slides onto a following vowel, and some consonants soften, harden or merge with the one next to them. The romanization under each block follows the standard system, which does not mark hardened consonants.</span></p>' : '') +
      '<div class="row"><button class="btn small primary" data-act="say" data-say="' + esc(bd.text) + '">Play</button>' +
      '<button class="btn small" data-act="bdslow">Play slowly</button>' +
      '<button class="btn small" data-act="bdsyl">Play one syllable at a time</button></div>' +
      '<p class="dim">Each block is one beat. Click a block to hear it and see how to shape it.</p>' +
      '<div class="syls">' + chips + '</div>' +
      '<div class="panel parts">' +
      partHtml(x.t || x.i, x.ri, KR.mouth[x.t || x.i]) +
      partHtml(x.v, KR.vowels[JUNG.indexOf(x.v)][1], KR.mouth[x.v]) +
      (x.f ? partHtml(x.f, ENDS[x.f], KR.mouth['final:' + x.f]) : '') +
      '</div></div>';
  }

  function breakBtn(ko) {
    return '<button class="btn small" data-act="bd" data-say="' + esc(ko) + '">Break it down</button>';
  }

  function syllable() {
    const code = 0xAC00 + (build.i * 21 + build.v) * 28 + KR.finals[build.f][2];
    return String.fromCharCode(code);
  }

  function remember() {
    trail.push({ view: view, sheet: sheet, hwUnit: hwUnit, guideTab: guideTab, y: window.scrollY || 0 });
    if (trail.length > 30) trail.shift();
    try { history.pushState({ d: trail.length }, ''); } catch (e) {}
  }

  function goBack(depth) {
    if (!trail.length) return;
    const at = Math.max(0, Math.min(depth === undefined ? trail.length - 1 : depth, trail.length - 1));
    const p = trail[at];
    trail.length = at;
    view = p.view;
    sheet = p.sheet;
    hwUnit = p.hwUnit;
    guideTab = p.guideTab;
    bd = null;
    romPeek = false;
    if (lib && lib.mode !== view) closeLib();
    if (audio && view !== 'listen') audioPause();
    message = '';
    render();
    window.scrollTo(0, p.y);
  }

  function backBar() {
    if (!trail.length) return '';
    const p = trail[trail.length - 1];
    const name = VIEWS.filter(function (v) { return v[0] === p.view; })[0][1];
    return '<div class="backbar noprint"><button class="btn small" data-act="back">Back to ' + esc(name) + '</button></div>';
  }

  function go(v, k) {
    const next = k === undefined ? (v === 'print' ? null : sheet) : k;
    if (v !== view || (v === 'print' && next !== sheet)) remember();
    if (v === 'print') sheet = next;
    view = v;
    bd = null;
    romPeek = false;
    if (lib && lib.mode !== v) closeLib();
    if (audio && v !== 'listen') audioPause();
    if (v === 'home' && !session && !course) daily = null;
    resetArmed = false;
    message = '';
    render();
    window.scrollTo(0, 0);
  }

  function isDark() {
    const t = state.settings.theme;
    return t === 'dark' || (t !== 'light' && !!window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function applyTheme() {
    const el = document.documentElement;
    const t = state.settings.theme;
    if (t === 'light' || t === 'dark') el.dataset.theme = t;
    else delete el.dataset.theme;
    const b = document.getElementById('theme');
    if (b) b.textContent = isDark() ? 'Light mode' : 'Dark mode';
  }

  function adsMode() {
    return document.documentElement.dataset.ads || 'off';
  }

  function consent() {
    try {
      return localStorage.getItem('korean.consent');
    } catch (e) {
      return null;
    }
  }

  function applyConsent() {
    const box = document.getElementById('consent');
    if (!box) return;
    const c = consent();
    box.hidden = adsMode() === 'off' || !!c;
    document.documentElement.dataset.consent = c || 'none';
    const code = document.getElementById('ad-code');
    if (adsMode() !== 'on' || c !== 'yes' || adsLoaded || !code) return;
    adsLoaded = true;
    Array.prototype.forEach.call(code.content.querySelectorAll('script'), function (old) {
      const sc = document.createElement('script');
      Array.prototype.forEach.call(old.attributes, function (a) { sc.setAttribute(a.name, a.value); });
      sc.text = old.text;
      document.head.appendChild(sc);
    });
  }

  function setConsent(v) {
    const before = consent();
    try {
      if (v) localStorage.setItem('korean.consent', v);
      else localStorage.removeItem('korean.consent');
    } catch (e) {}
    if (before === 'yes' && adsLoaded) {
      location.reload();
      return;
    }
    render();
  }

  function render() {
    applyTheme();
    applyConsent();
    const here = view === 'course' && course && course.day.type === 'workbook' ? 'workbook' : view;
    nav.innerHTML = VIEWS.map(function (v, n) {
      return (n === 0 || VIEWS[n - 1][2] !== v[2] ? '<span class="navh">' + v[2] + '</span>' : '') +
        '<button data-view="' + v[0] + '" class="' + (here === v[0] ? 'on' : '') + '">' + v[1] + '</button>';
    }).join('') + (daily ? '<span class="timer">Today: ' + minutes() + ' min</span>' : '');
    const views = { home: homeView, course: courseView, reading: readingView, speaking: speakingView, listen: listenView, guide: guideView, workbook: workbookView, print: printView, homework: homeworkView, hangul: hangulView, builder: builderView, cards: cardsView, quiz: quizView, games: gamesView, words: wordsView, settings: settingsView };
    root.innerHTML = backBar() + views[view]() + (bd ? breakdownHtml() : '');
    const inp = document.getElementById('winput');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  }

  function homeView() {
    const due = dueCards().length;
    const fresh = newCards().length;
    const learned = ALL.filter(function (c) { return state.cards[c.id] && state.cards[c.id].box >= 1; }).length;
    const letters = KR.hangul.reduce(function (n, g) { return n + g.items.length; }, 0);
    const known = Object.keys(state.hangul).filter(function (k) { return state.hangul[k] >= 3; }).length;
    const cur = currentDay();
    const ready = cur >= 0 && !doneToday();
    let next;
    if (due + fresh > 0 || ready) {
      const parts = [];
      if (due + fresh > 0) parts.push(due + ' cards to review and ' + fresh + ' new');
      if (ready) parts.push('day ' + (cur + 1) + ' of the course, ' + esc(DAYS[cur].title));
      next = '<p>Today: ' + parts.join(', then ') + '.</p><p class="dim">About 30 minutes in one sitting. Flashcards come first, then the lesson.</p>' +
        '<div class="row"><button class="btn primary" data-act="today">Start today\'s session</button>' +
        '<button class="btn" data-view="course">See the course</button></div>';
    } else {
      next = '<p>You are done for today.' + (cur >= 0 ? ' Day ' + (cur + 1) + ' is ready if you want to get ahead.' : '') + '</p>' +
        '<div class="row">' + (cur >= 0 ? '<button class="btn" data-act="cday" data-n="' + cur + '">Start day ' + (cur + 1) + '</button>' : '') +
        '<button class="btn" data-view="quiz">Take a quiz</button></div>';
    }
    let notice = '';
    if (voicesLoaded && !voice) {
      notice = '<div class="panel notice"><b>No Korean voice found.</b> Audio needs a Korean voice. ' +
        'Chrome normally offers one called Google 한국의 when you are online. You can also add one in Windows Settings, Time and language, Speech, Add voices, Korean.</div>';
    }
    return '<h1>안녕하세요 <span class="gloss"><span class="lab">say</span><span class="rom">' + sayText('안녕하세요', 'annyeonghaseyo') + '</span> <span class="lab">means</span>Hello</span></h1><p class="dim">Welcome back. A little every day works better than a lot once a week.</p>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + streak() + '</b><span>day streak</span></div>' +
      '<div class="stat"><b>' + due + '</b><span>cards due</span></div>' +
      '<div class="stat"><b>' + learned + ' / ' + ALL.filter(unlockedCard).length + '</b><span>words learned</span></div>' +
      '<div class="stat"><b>' + known + ' / ' + letters + '</b><span>letters known</span></div>' +
      '</div>' + notice +
      '<div class="panel"><h2 style="margin-top:0">What to do next</h2>' + next + '</div>' +
      '<div class="panel"><div class="deckhead"><div><b>Two minute warm-up</b><br><span class="dim">Chant the letters with the voice, then answer eight quick questions on the ones you find hardest. Good before a lesson, or on a day when a lesson is too much.</span></div>' +
      '<button class="btn primary" data-act="warm">Warm up</button></div></div>' +
      '<div class="panel"><div class="deckhead"><div><b>Letter trainer and games</b><br><span class="dim">If the letters will not stick, use the letter trainer: it teaches them one at a time and only asks about letters it has shown you. The games drill them once you know a few.</span></div>' +
      '<button class="btn primary" data-view="games">Play</button></div></div>' +
      '<div class="panel"><h2 style="margin-top:0">Letters you know</h2><p class="dim">' + known + ' of ' + letters + ' filled in. A letter gets an outline the first time you answer it correctly and fills in after three correct answers. A wrong answer takes one away. Click a letter to hear it.</p>' +
      KR.hangul.map(function (g) {
        return '<div class="dim">' + esc(g.name) + '</div><div class="lts">' + g.items.map(function (it) {
          const n = state.hangul[it[0]] || 0;
          return '<button class="lt' + (n >= 3 ? ' known' : n >= 1 ? ' part' : '') + '" data-act="say" data-say="' + it[2] + '">' + it[0] + '</button>';
        }).join('') + '</div>';
      }).join('') + '</div>';
  }

  function hangulView() {
    let detail = '<div class="panel dim">Click any letter to hear it.</div>';
    if (picked) {
      const it = KR.hangul[picked.g].items[picked.i];
      detail = '<div class="panel detail"><div class="big">' + it[0] + '</div><div><div class="rom" style="font-size:22px;color:var(--accent)">' + esc(it[1]) + '</div>' +
        '<div>' + glossed(it[3]) + '</div>' + hookHtml(it[0]) + shapeHtml(it[0]) + '<div><b>Mouth:</b> ' + glossed(KR.mouth[it[0]] || '') + '</div><div class="dim">Played as ' + it[2] + '</div>' +
        '<div class="row" style="margin-top:8px"><button class="btn small" data-act="say" data-say="' + it[2] + '">Play again</button></div></div>' + mouthPic(it[0]) + '</div>';
    }
    const groups = KR.hangul.map(function (g, gi) {
      const cells = g.items.map(function (it, ii) {
        const cls = 'cell' + ((state.hangul[it[0]] || 0) >= 3 ? ' known' : '') + (picked && picked.g === gi && picked.i === ii ? ' sel' : '');
        return '<button class="' + cls + '" data-act="letter" data-g="' + gi + '" data-i="' + ii + '"><span class="ko">' + it[0] + '</span><span class="rom">' + esc(it[1]) + '</span></button>';
      }).join('');
      return '<div class="deckhead"><h2>' + esc(g.name) + '</h2><button class="btn small" data-act="hquiz" data-g="' + gi + '">Quiz this group</button></div>' +
        '<p class="dim">' + glossed(g.note) + '</p><div class="grid">' + cells + '</div>';
    }).join('');
    return '<h1>Hangul</h1><p class="dim">The Korean alphabet. Click a letter to hear it and see why it has that shape and how to move your mouth. A green underline means you have answered that letter correctly three times.</p>' +
      '<div class="panel"><div class="deckhead"><div><b>Struggling to remember the letters?</b><br><span class="dim">The shapes follow a system. Read how it works first and the letters stop looking random.</span></div>' +
      '<button class="btn primary" data-view="guide">How the alphabet works</button></div></div>' +
      '<div class="panel"><div class="deckhead"><div><b>Sound drill</b><br><span class="dim">Train your ear on the sounds English speakers mix up: soft, airy and tight consonants, and the vowel pairs ㅓ (eo) and ㅗ (o), ㅡ (eu) and ㅜ (u).</span></div>' +
      '<button class="btn primary" data-act="drill">Start</button></div></div>' +
      detail + groups +
      '<div class="row" style="margin-top:20px"><button class="btn primary" data-act="hquiz" data-g="all">Quiz all letters</button></div>';
  }

  function letterSounds() {
    const sounds = {};
    KR.hangul.forEach(function (g) { g.items.forEach(function (it) { sounds[it[0]] = it[1]; }); });
    return sounds;
  }

  function glossed(text) {
    const sounds = letterSounds();
    return esc(text).replace(/[ㄱ-ㅣ]/g, function (ch) {
      return sounds[ch] ? ch + ' <span class="rom snd">(' + esc(sounds[ch]) + ')</span>' : ch;
    });
  }

  function shapeHtml(ch) {
    return KR.why[ch] ? '<div><b>Shape:</b> ' + glossed(KR.why[ch]) + '</div>' : '';
  }

  const PLACES = {
    back: ['ㄱㅋㄲ', 'The back of the tongue lifts to the soft roof of the mouth.'],
    tip: ['ㄴㄷㅌㄸㄹ', 'The tip of the tongue lifts to the ridge behind the upper teeth.'],
    lips: ['ㅁㅂㅍㅃ', 'The lips close.'],
    teeth: ['ㅅㅆ', 'The tongue tip comes close to the ridge just behind the teeth, leaving a narrow gap.'],
    blade: ['ㅈㅊㅉ', 'The flat front of the tongue presses on the ridge behind the upper teeth.'],
    throat: ['ㅇㅎ', 'The mouth is open and the throat is clear.']
  };
  const AIRS = {
    nose: ['ㄴㅁ', 'The air goes out through the nose.'],
    light: ['ㄱㄷㅂㅈ', 'Let go gently, with a light puff of air.'],
    strong: ['ㅋㅌㅍㅊ', 'Let go with a strong puff of air.'],
    tight: ['ㄲㄸㅃㅉㅆ', 'Tighten the throat. No puff of air.'],
    hiss: ['ㅅ', 'Air hisses softly through the gap.'],
    breath: ['ㅎ', 'Breath flows out through the open throat.'],
    tap: ['ㄹ', 'One quick tap, then the tongue drops away.'],
    none: ['ㅇ', 'No sound of its own at the start of a block.']
  };
  const TONGUES = {
    rest: 'M150 172 C152 140 146 112 120 104 C100 98 76 100 64 106 C58 110 60 118 70 121 C92 126 112 134 118 172 Z',
    back: 'M150 172 C158 130 162 84 148 62 C138 54 124 70 104 88 C88 100 72 102 64 108 C58 112 60 119 70 121 C92 126 112 134 118 172 Z',
    tip: 'M150 172 C152 142 146 118 122 112 C102 108 84 110 74 102 C68 94 68 80 62 72 C56 76 54 96 58 108 C61 118 68 122 78 124 C96 128 112 136 118 172 Z',
    blade: 'M150 172 C152 142 146 116 124 106 C108 98 96 78 84 60 C76 60 66 66 60 76 C56 86 56 100 60 110 C63 119 70 123 80 125 C98 129 112 136 118 172 Z',
    teeth: 'M150 172 C152 142 146 116 122 110 C102 106 86 104 76 94 C72 88 70 84 66 82 C60 86 56 98 59 108 C62 118 68 122 78 124 C96 128 112 136 118 172 Z'
  };
  const MARKS = {
    back: 'M104 88 C124 70 138 54 148 62 C160 82 158 126 152 160',
    tip: 'M63 73 C68 82 68 96 76 103 C88 110 104 108 124 113',
    blade: 'M60 76 C66 66 76 60 84 60'
  };
  const LIPS = {
    'ㅏ': [44, 40, 0, 'Jaw dropped, mouth wide open.'],
    'ㅓ': [40, 24, 0, 'Half open, lips relaxed, not rounded.'],
    'ㅗ': [18, 18, 1, 'A small circle, lips pushed forward.'],
    'ㅜ': [11, 11, 1, 'A tighter circle, lips pushed further forward.'],
    'ㅡ': [52, 5, 0, 'Lips flat, teeth nearly closed.'],
    'ㅣ': [58, 10, 0, 'Lips spread wide, as in a smile.'],
    'ㅐ': [50, 22, 0, 'Half open, lips a little spread.'],
    'ㅔ': [50, 16, 0, 'A little less open than ㅐ, lips a little spread.']
  };
  const GLIDES = {
    'ㅑ': 'ㅣㅏ', 'ㅕ': 'ㅣㅓ', 'ㅛ': 'ㅣㅗ', 'ㅠ': 'ㅣㅜ', 'ㅒ': 'ㅣㅐ', 'ㅖ': 'ㅣㅔ', 'ㅘ': 'ㅗㅏ', 'ㅙ': 'ㅗㅐ',
    'ㅚ': 'ㅜㅔ', 'ㅝ': 'ㅜㅓ', 'ㅞ': 'ㅜㅔ', 'ㅟ': 'ㅜㅣ', 'ㅢ': 'ㅡㅣ'
  };

  function keyOf(map, ch) {
    return Object.keys(map).filter(function (k) { return map[k][0].indexOf(ch) >= 0; })[0];
  }

  function sideSvg(ch) {
    const place = keyOf(PLACES, ch);
    const air = keyOf(AIRS, ch);
    const shut = place === 'lips';
    const hi = 'fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
    const thin = 'fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
    function puff(y, x) {
      return '<path ' + thin + ' d="M18 ' + y + ' L' + x + ' ' + y + ' M' + (x + 6) + ' ' + (y - 4) + ' L' + x + ' ' + y + ' L' + (x + 6) + ' ' + (y + 4) + '"/>';
    }
    let marks = '';
    if (MARKS[place]) marks += '<path ' + hi + ' d="' + MARKS[place] + '"/>';
    if (place === 'throat') marks += '<circle ' + hi + ' cx="163" cy="132" r="11"/>';
    if (air === 'light') marks += puff(93, 2);
    if (air === 'strong') marks += puff(81, -16) + puff(93, -16) + puff(105, -16);
    if (air === 'tight') marks += '<path ' + hi + ' d="M153 134 L175 134"/>';
    if (air === 'hiss') marks += '<path ' + thin + ' d="M44 94 q-5 -6 -10 0 t-10 0 t-10 0 t-10 0 M10 90 L4 94 L10 98"/>';
    if (air === 'breath') marks += '<path ' + thin + ' stroke-dasharray="5 5" d="M163 156 C160 112 120 95 60 94 L6 94"/><path ' + thin + ' d="M12 90 L6 94 L12 98"/>';
    if (air === 'nose') marks += '<path ' + thin + ' stroke-dasharray="5 5" d="M166 100 C172 70 150 40 110 38 C80 37 54 44 30 58"/><path ' + thin + ' d="M33 51 L28 59 L37 60"/>';
    const lipFill = shut ? 'var(--accent)' : 'var(--soft)';
    const toothFill = place === 'teeth' ? 'var(--accent)' : 'var(--panel)';
    return '<svg class="mouth" viewBox="-24 0 208 192" role="img" aria-label="Side view of the mouth for ' + ch + '">' +
      '<g fill="none" stroke="var(--dim)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M50 14 C40 34 26 52 24 60 C23 66 30 68 38 70"/>' +
      '<path d="M36 114 C30 126 34 140 48 150 C70 162 100 166 126 168"/>' +
      '<path d="M54 76 C58 68 64 68 70 64 C84 50 112 46 136 54"/>' +
      '<path d="' + (air === 'nose' ? 'M136 54 C148 60 156 70 158 86' : 'M136 54 C150 56 164 60 175 68') + '" stroke-width="5"/>' +
      '<path d="M176 20 L176 172"/>' +
      '<path fill="var(--soft)" d="' + TONGUES[TONGUES[place] ? place : 'rest'] + '"/>' +
      '<path fill="' + toothFill + '" d="M48 76 L54 76 L53 92 L49 92 Z"/>' +
      '<path fill="var(--panel)" d="M49 100 L53 100 L54 114 L48 114 Z"/>' +
      '<ellipse fill="' + lipFill + '" cx="36" cy="' + (shut ? 86 : 81) + '" rx="9" ry="8"/>' +
      '<ellipse fill="' + lipFill + '" cx="36" cy="' + (shut ? 100 : 107) + '" rx="9" ry="8"/>' +
      '</g>' + marks +
      '<g font-size="10" fill="var(--dim)" text-anchor="middle"><text x="4" y="132">lips</text><text x="106" y="150">tongue</text><text x="163" y="187">throat</text><text x="4" y="50">nose</text></g>' +
      '<text x="-18" y="34" font-size="30" fill="var(--accent)">' + ch + '</text></svg>';
  }

  function lipSvg(ch) {
    const v = LIPS[ch];
    const pad = v[2] ? 13 : 9;
    return '<svg class="mouth lips" viewBox="0 0 120 84" role="img" aria-label="Front view of the lips for ' + ch + '">' +
      '<ellipse cx="60" cy="46" rx="' + (v[0] / 2 + pad) + '" ry="' + (v[1] / 2 + pad) + '" fill="var(--soft)" stroke="var(--dim)" stroke-width="2.5"/>' +
      '<ellipse cx="60" cy="46" rx="' + (v[0] / 2) + '" ry="' + (v[1] / 2) + '" fill="var(--hole)"/>' +
      '<text x="4" y="24" font-size="24" fill="var(--accent)">' + ch + '</text></svg>';
  }

  function mouthPic(ch) {
    let pic = '';
    let cap = '';
    if (keyOf(PLACES, ch)) {
      pic = sideSvg(ch);
      cap = PLACES[keyOf(PLACES, ch)][1] + ' ' + AIRS[keyOf(AIRS, ch)][1];
    } else if (LIPS[ch]) {
      pic = lipSvg(ch);
      cap = LIPS[ch][3];
    } else if (GLIDES[ch]) {
      pic = '<div class="glide">' + lipSvg(GLIDES[ch][0]) + '<span>then</span>' + lipSvg(GLIDES[ch][1]) + '</div>';
      cap = 'Start in the shape of ' + GLIDES[ch][0] + ' and slide quickly into ' + GLIDES[ch][1] + '.';
    } else {
      return '';
    }
    return '<div class="mouthfig' + (GLIDES[ch] ? ' two' : '') + '">' + pic + '<div class="cap">' + glossed(cap) + '</div></div>';
  }

  function mouthPics(text) {
    const figs = text.split(' ').map(function (ch) { return ch.length === 1 ? mouthPic(ch) : ''; }).join('');
    return figs ? '<div class="figs">' + figs + '</div>' : '';
  }

  function pbox(ch, cls) {
    return '<span class="pbox' + (cls ? ' ' + cls : '') + '">' + esc(ch) + '</span>';
  }

  function prow(chars, traces) {
    let out = '';
    let used = 0;
    chars.forEach(function (c) { out += pbox(c); used++; });
    for (let t = 0; t < traces && used + chars.length <= 10; t++) {
      chars.forEach(function (c) { out += pbox(c, 'trace'); used++; });
    }
    while (used++ < 10) out += pbox('');
    return '<div class="prow">' + out + '</div>';
  }

  function sheetData(key) {
    const k = key.split(':');
    if (k[0] === 'g') {
      const g = KR.hangul[Number(k[1])];
      return { title: g.name, letters: g.items.map(function (it) { return { ko: it[0], rom: it[1], say: it[2] }; }), items: [] };
    }
    if (k[0] === 'd') {
      const pr = KR.primer[Number(k[1])];
      return { title: pr.title, letters: pr.review ? [] : letterItems(pr.letters), items: pr.words.map(function (x) { return { ko: x[0], rom: x[1], en: x[2] }; }) };
    }
    const l = KR.course[Number(k[1])].lessons[Number(k[2])];
    return { title: l.title, letters: [], items: lessonItems(l) };
  }

  function copyBlock(it) {
    const plain = it.ko.replace(/[.,!?]/g, '');
    const head = '<div class="phead"><b>' + esc(it.ko) + '</b>' + esc(it.rom) + ' · ' + esc(it.en) + '</div>';
    if (plain.indexOf(' ') >= 0 || plain.length > 5) return '<div class="pitem">' + head + '<div class="pline"></div><div class="pline"></div></div>';
    return '<div class="pitem">' + head + prow(plain.split(''), 1) + prow([], 0) + '</div>';
  }

  function letterBlock(it) {
    return '<div class="pitem"><div class="phead"><b>' + it.ko + '</b>' + esc(it.rom) + '</div>' + prow([it.ko], 3) + (it.say !== it.ko ? prow([it.say], 3) : '') + '</div>';
  }

  function bookUnits() {
    const abc = 'abcdefgh'.split('');
    const units = [];
    let u;
    function rot(list, n) {
      const k = n % list.length;
      return list.slice(k).concat(list.slice(0, k));
    }
    function start(title, lead, body) {
      u = { title: title, lead: lead || '', body: body || '', ex: [] };
      units.push(u);
    }
    function ex(title, body, items, key, note) {
      u.ex.push({ title: title, body: body, items: items || null, key: key || (items ? items.map(function (i) { return i.show; }) : null), note: note || '' });
    }
    function list(items, f) {
      return '<ol>' + items.map(function (it, n) { return '<li>' + f(it, n) + '</li>'; }).join('') + '</ol>';
    }
    function gap(text) {
      return esc(text) + ' <span class="gap"></span>';
    }
    function circle(title, qs) {
      const items = qs.map(function (q, n) {
        const o = rot(q.opts, n + 1);
        const k = o.indexOf(q.a);
        return { type: 'choice', label: q.html || esc(q.q), opts: o, a: abc[k], show: abc[k] + ') ' + q.a + (q.tail ? '. ' + q.tail : ''), why: q.why || '' };
      });
      ex(title, list(items, function (it) {
        return it.label + '<div class="choices">' + it.opts.map(function (x, i) { return '<span>' + abc[i] + ') ' + esc(x) + '</span>'; }).join('') + '</div>';
      }), items);
    }
    function concept(parts) {
      const qs = [];
      parts.forEach(function (p) {
        (p.q || []).forEach(function (q) { qs.push({ q: q[0], opts: q[1], a: q[1][q[2]], why: 'Read the section "' + p.h + '" again.' }); });
      });
      if (qs.length) circle('Circle the right answer', qs);
    }
    function read(parts) {
      return parts.map(function (p) {
        return '<h3>' + esc(p.h) + '</h3>' + p.p.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
          (p.rows ? '<ul class="eg">' + p.rows.map(function (r) { return '<li><b>' + esc(r[0]) + '</b> ' + esc(r[1]) + '</li>'; }).join('') + '</ul>' : '') +
          (p.pic ? '<div class="figs">' + shownIn([p]).map(mouthPic).join('') + '</div>' : '');
      }).join('');
    }
    function shownIn(parts) {
      const out = [];
      parts.forEach(function (p) {
        if (p.pic) p.rows.forEach(function (r) { r[0].split(' ').forEach(function (ch) { if (ch.length === 1 && out.indexOf(ch) < 0) out.push(ch); }); });
      });
      return out;
    }
    function apart(ch) {
      const c = ch.charCodeAt(0) - 0xAC00;
      return [CHO[Math.floor(c / 588)], JUNG[Math.floor(c / 28) % 21], JONG[c % 28]].filter(Boolean).join(' + ');
    }
    function romKeys(rom) {
      const all = rom.toLowerCase().split('/').map(function (x) { return x.replace(/[^a-z]/g, ''); }).filter(Boolean);
      return all.concat([rom.toLowerCase().replace(/[^a-z]/g, '')]);
    }
    function lines(n) {
      let out = '';
      while (n-- > 0) out += '<div class="pline"></div>';
      return out;
    }

    KR.primer.forEach(function (pr) {
      const letters = pr.review ? [] : letterItems(pr.letters);
      const words = pr.words.map(function (x) { return { ko: x[0], rom: x[1], en: x[2] }; });
      const parts = (pr.guide || []).map(function (n) { return KR.guide[0].parts[n]; });
      const drawn = shownIn(parts);
      const fresh = letters.filter(function (it) { return drawn.indexOf(it.ko) < 0; });
      start(pr.title, pr.note, read(parts) + (fresh.length ? '<h3>Mouth pictures for the new letters</h3><p>Consonants are shown from the side with the face looking left. Vowels show the lips from the front.</p><div class="figs">' + fresh.map(function (it) { return mouthPic(it.ko); }).join('') + '</div>' : ''));
      concept(parts);
      if (letters.length) {
        ex('Trace and write the letters', '<p>Say the sound each time you write it. The second row of each letter shows it inside a block.</p>' + letters.map(letterBlock).join(''));
        const mixed = rot(letters, 3);
        ex('Write the sound of each letter in English letters', '<div class="cols">' + mixed.map(function (it) { return '<span>' + gap(it.ko) + '</span>'; }).join('') + '</div>',
          mixed.map(function (it) { return { type: 'rom', label: '<b>' + it.ko + '</b>', a: it.rom, accept: romKeys(it.rom), show: it.ko + ' = ' + it.rom, why: it.tip || '' }; }));
      }
      const syl = [];
      words.forEach(function (w) {
        w.ko.split('').forEach(function (ch) { if (/[가-힣]/.test(ch) && syl.indexOf(ch) < 0) syl.push(ch); });
      });
      ex('Break each block into its letters', '<p>For example, 한 = ㅎ + ㅏ + ㄴ.</p><div class="cols two">' + syl.slice(0, 10).map(function (ch) { return '<span>' + gap(ch + ' =') + '</span>'; }).join('') + '</div>',
        null, syl.slice(0, 10).map(function (ch) { return ch + ' = ' + apart(ch); }));
      ex('Write how each word sounds in English letters', '<div class="cols two">' + words.slice(0, 10).map(function (w) { return '<span>' + gap(w.ko) + '</span>'; }).join('') + '</div>',
        words.slice(0, 10).map(function (w) { return { type: 'rom', label: '<b>' + esc(w.ko) + '</b>', a: w.rom, accept: romKeys(w.rom), show: w.ko + ' = ' + w.rom, why: 'It means "' + w.en + '". Sound it out one block at a time.' }; }));
      if (pr.review) {
        const set = words.slice(0, 8);
        const right = rot(set, 3);
        const opts = right.map(function (w) { return w.en; });
        ex('Match each word to its meaning', '<p>Write the letter of the meaning next to each word.</p><div class="pair"><ol>' + set.map(function (w) { return '<li>' + gap(w.ko) + '</li>'; }).join('') + '</ol><ol type="a">' +
          right.map(function (w) { return '<li>' + esc(w.en) + '</li>'; }).join('') + '</ol></div>',
          set.map(function (w) { return { type: 'choice', label: '<b>' + esc(w.ko) + '</b>', opts: opts, a: abc[right.indexOf(w)], show: w.ko + ' = ' + abc[right.indexOf(w)] + ') ' + w.en, why: 'It is read ' + w.rom + '.' }; }));
      }
      ex('Read, copy and say', words.slice(0, 8).map(copyBlock).join(''));
    });

    KR.basics.forEach(function (b) {
      const parts = b.parts.map(function (n) { return KR.guide[1].parts[n]; });
      start(b.title, b.goal + ' You do not need to memorise the example words yet.', read(parts));
      concept(parts);
    });

    KR.course[0].lessons.forEach(function (l) {
      const ls = lineItems(l);
      const multi = ls.filter(function (it) { return it.ko.split(' ').length > 1; }).slice(0, 5);
      const words = l.words.map(function (x) { return { ko: x[0], rom: x[1], en: x[2] }; });
      start(l.title, l.goal + ' ' + l.note,
        '<h3>Conversation</h3><table class="conv">' + l.lines.map(function (x) {
          return '<tr><td>' + (x[0] === 'B' ? 'You' : 'A') + '</td><td><b>' + esc(x[1]) + '</b><br><span>' + esc(x[2]) + '</span></td><td>' + esc(x[3]) + '</td></tr>';
        }).join('') + '</table>' +
        '<h3>Words and phrases</h3><ul class="eg">' + words.map(function (w) { return '<li><b>' + esc(w.ko) + '</b> ' + esc(w.rom) + ' · ' + esc(w.en) + '</li>'; }).join('') + '</ul>');
      ex('Copy each line and say it aloud', list(ls, function (it) { return '<b>' + esc(it.ko) + '</b><div class="pline"></div>'; }));
      const gaps = multi.map(function (it, n) {
        const w = it.ko.split(' ');
        const k = n % w.length;
        const a = w[k].replace(/[.,!?]/g, '');
        const shown = w.map(function (x, m) { return m === k ? x.replace(a, '______') : x; }).join(' ');
        return { type: 'ko', label: '<b>' + esc(shown) + '</b><br>' + esc(it.en), a: a, show: a, why: 'The full sentence is ' + it.ko };
      });
      const bank = '<p>Choose from: ' + rot(gaps, 2).map(function (g) { return '<b>' + esc(g.a) + '</b>'; }).join(', ') + '</p>';
      ex('Fill in the missing word', bank + list(gaps, function (g) { return g.label; }), gaps, null, bank);
      const order = multi.map(function (it) {
        return { type: 'ko', label: esc(rot(it.ko.replace(/[.,!?]/g, '').split(' '), 1).join(' / ')) + '<br>' + esc(it.en), a: it.ko, show: it.ko, why: 'Remember that the verb comes last.' };
      });
      ex('Put the words in order', list(order, function (o) { return o.label + '<div class="pline"></div>'; }), order);
      const tr = ls.slice(0, 4).concat(words.slice(0, 3)).map(function (it) {
        return { type: 'ko', label: esc(it.en), a: it.ko, show: it.ko, why: 'It is read ' + it.rom };
      });
      ex('Write these in Korean', list(tr, function (o) { return o.label + '<div class="pline"></div>'; }), tr);
    });

    const ps = KR.particles.filter(function (p, n) { return n % 2 === 0; });
    start('Particles', 'Particles are the small tags after a noun that show its job in the sentence. Many come in pairs: one form after a consonant and one after a vowel.',
      '<ul class="eg"><li><b>은 / 는</b> the topic, what the sentence is about</li><li><b>이 / 가</b> the subject, who or what does or is something</li><li><b>을 / 를</b> the object, the thing the action is done to</li>' +
      '<li><b>에</b> a destination, a location with 있어요, or a time</li><li><b>에서</b> the place where an action happens, or a starting point</li><li><b>하고</b> with a person</li><li><b>도</b> too</li></ul>');
    circle('Circle the missing particle', ps.map(function (p) {
      const a = p[0].match(/\{(.+?)\}/)[1];
      return { html: '<b>' + esc(p[0].replace(/\{.+?\}/, '___')) + '</b><br>' + esc(p[1]), opts: [a].concat(p[2]), a: a, why: p[3], tail: p[3] };
    }));

    const vs = KR.verbs.slice(0, 13);
    const rules = KR.verbRules;
    const names = ['present', 'past', 'future'];
    const vitems = [];
    vs.forEach(function (v) {
      names.forEach(function (name, t) {
        vitems.push({ type: 'ko', label: '<b>' + v[0] + '</b> ' + esc(v[1]) + ' · ' + name, a: v[2 + t], show: v[0] + ' ' + name + ': ' + v[2 + t], why: t === 0 ? rules[v[5]] : t === 1 ? rules.past : rules.future });
      });
    });
    start('Verb endings', 'A dictionary form ends in 다. Take off 다 to get the stem, then add an ending. This unit uses the polite 요 style.',
      '<ul class="eg">' + ['bright', 'dark', 'merge', 'ha', 'past', 'future'].map(function (k) { return '<li>' + esc(rules[k]) + '</li>'; }).join('') + '</ul>' +
      '<p>Examples: 먹다 becomes 먹어요, 먹었어요, 먹을 거예요. 가다 becomes 가요, 갔어요, 갈 거예요.</p>');
    ex('Complete the table', '<table class="vtable"><tr><th>Dictionary form</th><th>Meaning</th><th>Present</th><th>Past</th><th>Future</th></tr>' +
      vs.map(function (v) { return '<tr><td><b>' + v[0] + '</b></td><td>' + esc(v[1]) + '</td><td></td><td></td><td></td></tr>'; }).join('') + '</table>',
      vitems, vs.map(function (v) { return v[0] + ': ' + v[2] + ', ' + v[3] + ', ' + v[4]; }));

    const ms = KR.mistakes.slice(0, 10).map(function (m) {
      return { type: 'ko', label: '<b>' + esc(m[0]) + '</b><br>' + esc(m[2]), a: m[1], show: m[1] + ' ' + m[3], why: m[3] };
    });
    start('Spot the mistake', 'Each sentence has one wrong word. Underline it, then write the whole sentence correctly.');
    ex('Correct each sentence', list(ms, function (m) { return m.label + '<div class="pline"></div>'; }), ms);

    KR.library[0].texts.forEach(function (x) {
      start('Reading: ' + x.title, x.note,
        '<h3 class="kotitle">' + esc(x.ko) + '</h3><div class="text">' + x.lines.map(function (ln) { return '<p>' + esc(ln[1]) + '</p>'; }).join('') + '</div>' +
        '<h3>Words</h3><ul class="eg">' + x.words.map(function (w) { return '<li><b>' + esc(w[0]) + '</b> ' + esc(w[1]) + ' · ' + esc(w[2]) + '</li>'; }).join('') + '</ul>');
      ex('Copy the text out by hand', lines(8));
      circle('Circle the right answer', x.quiz.map(function (q) { return { q: q[0], opts: q[1], a: q[1][q[2]], why: 'Look for the answer in the text again.' }; }));
      const ask = x.ask.map(function (q) { return { type: 'ko', loose: true, label: '<b>' + esc(q[0]) + '</b><br>' + esc(q[2]), a: q[1], show: q[1], why: '' }; });
      ex('Answer in Korean with a full sentence', list(ask, function (q) { return q.label + '<div class="pline"></div>'; }), ask);
      ex('Translate each sentence into English', list(x.lines, function (ln) { return '<b>' + esc(ln[1]) + '</b><div class="pline"></div>'; }), null, x.lines.map(function (ln) { return ln[2]; }));
      ex('Now write about yourself', '<p>' + esc(x.talk) + '</p>' + lines(5));
    });
    return units;
  }

  function bookWeek(n) {
    return n < 6 ? 1 : n < 13 ? 2 : 3;
  }

  function unitHtml(un, n) {
    return '<section class="unit"><h2>Unit ' + (n + 1) + ': ' + esc(un.title) + '</h2>' + (un.lead ? '<p>' + esc(un.lead) + '</p>' : '') + un.body +
      un.ex.map(function (e, k) { return '<div class="ex"><h3>Exercise ' + (k + 1) + ': ' + esc(e.title) + '</h3>' + e.body + '</div>'; }).join('') + '</section>';
  }

  function bookHtml(only) {
    const units = bookUnits();
    if (only !== null) {
      return '<div class="paper book single">' + unitHtml(units[only], only) +
        '<p class="pnote">When you have finished, open Homework in the app, type in your answers for Unit ' + (only + 1) + ' and have them marked.</p></div>';
    }
    let out = '<section class="cover"><h1>Korean Beginner Workbook</h1><p class="sub">From the alphabet to your first sentences</p>' +
      '<p>This workbook starts from nothing. The first units teach you to read and write Hangul, the Korean alphabet, and explain why each letter looks the way it does. The middle units show how a Korean sentence is put together. The last units put that to work in real conversations, grammar practice and two short reading texts.</p>' +
      '<h3>How to use it</h3><ul><li>Do one unit a day with a pen or pencil. Most take 20 to 30 minutes.</li><li>Say everything aloud as you write it. If you can, use the app at the same time to hear each word.</li>' +
      '<li>In the tracing boxes, write over the grey copies first, then fill the empty boxes. Strokes go from top to bottom and from left to right.</li>' +
      '<li>At the end of each week, open Homework in the app and type in your answers. The app marks them and explains anything that is wrong. Week 1 is units 1 to 6, week 2 is units 7 to 13 and week 3 is units 14 to 18.</li>' +
      '<li>There is also an answer key at the back. Use it only after you finish a unit.</li><li>Come back to a unit a few days later and redo the exercises on plain paper.</li></ul></section>';
    out += units.map(unitHtml).join('');
    out += '<section class="unit"><h2>Answer key</h2>' + units.map(function (un, n) {
      return un.ex.map(function (e, k) {
        return e.key ? '<p class="keyrow"><b>Unit ' + (n + 1) + ', exercise ' + (k + 1) + '</b><br>' + e.key.map(function (a, m) { return (m + 1) + '. ' + esc(a); }).join(' &nbsp; ') + '</p>' : '';
      }).join('');
    }).join('') + '</section>';
    return '<div class="paper book">' + out + '</div>';
  }

  function hwState(n) {
    if (!state.hw['u' + (n + 1)]) state.hw['u' + (n + 1)] = { ans: {}, marked: null };
    return state.hw['u' + (n + 1)];
  }

  function hwGrade(it, val) {
    const v = (val || '').trim();
    if (!v) return false;
    if (it.type === 'choice') return v === it.a;
    if (it.type === 'rom') return it.accept.indexOf(v.toLowerCase().replace(/[^a-z]/g, '')) >= 0;
    if (it.loose) return norm(v).indexOf(norm(it.a)) >= 0 ? true : null;
    return norm(v) === norm(it.a);
  }

  function hwHint(it, val) {
    const v = (val || '').trim();
    if (!v) return 'No answer was entered.';
    if (it.type !== 'ko' || it.loose) return '';
    const a = norm(it.a);
    const b = norm(v);
    if (a.length === b.length) {
      return 'Compare block by block. The ones that differ are marked: ' + a.split('').map(function (ch, n) { return ch === b[n] ? ch : '<mark>' + ch + '</mark>'; }).join('');
    }
    if (a.indexOf(b) >= 0) return 'Part of the answer is missing.';
    if (b.indexOf(a) >= 0) return 'You wrote more than was needed.';
    return '';
  }

  function hwMark() {
    const h = hwState(hwUnit);
    Array.prototype.forEach.call(document.querySelectorAll('[data-hw]'), function (el) { h.ans[el.dataset.hw] = el.value; });
    let right = 0;
    let total = 0;
    bookUnits()[hwUnit].ex.forEach(function (e, k) {
      (e.items || []).forEach(function (it, m) {
        const g = hwGrade(it, h.ans['e' + k + 'i' + m]);
        if (g === null) return;
        total++;
        if (g) right++;
      });
    });
    h.marked = { right: right, total: total, date: today() };
    state.days[today()] = (state.days[today()] || 0) + 1;
    save();
    render();
    window.scrollTo(0, 0);
  }

  function hwItem(it, id, val, marked) {
    const pick = it.type === 'choice' ? it.opts['abcdefgh'.indexOf(val)] : undefined;
    const said = pick ? val + ') ' + pick : val;
    if (!marked) {
      const input = it.type === 'choice'
        ? '<select data-hw="' + id + '"><option value="">Choose</option>' + it.opts.map(function (o, n) {
          const l = 'abcdefgh'[n];
          return '<option value="' + l + '"' + (val === l ? ' selected' : '') + '>' + l + ') ' + esc(o) + '</option>';
        }).join('') + '</select>'
        : '<input type="text" class="hwin" data-hw="' + id + '" value="' + esc(val || '') + '"' + (it.type === 'ko' ? ' lang="ko"' : '') + ' autocomplete="off" spellcheck="false">';
      return '<li class="hwi"><div>' + it.label + '</div>' + input + '</li>';
    }
    const g = hwGrade(it, val);
    const hint = hwHint(it, val);
    let fb;
    if (g === true) {
      fb = '<div class="verdict good">Correct' + (val ? ': ' + esc(said) : '') + '</div>';
    } else if (g === null) {
      fb = '<div class="verdict">You wrote: ' + esc(val) + '</div><div>A model answer is <b>' + esc(it.show) + '</b>. Different wording can still be right, so compare them yourself.</div>';
    } else {
      fb = '<div class="verdict bad">Not quite' + (val ? ': you wrote ' + esc(said) : '') + '</div><div>The answer is <b>' + esc(it.show) + '</b></div>' +
        (hint ? '<div class="dim">' + hint + '</div>' : '') + (it.why ? '<div class="dim">' + esc(it.why) + '</div>' : '');
    }
    return '<li class="hwi"><div>' + it.label + '</div>' + fb + '</li>';
  }

  function homeworkView() {
    const units = bookUnits();
    if (hwUnit === null) {
      let out = '';
      [1, 2, 3].forEach(function (w) {
        let right = 0;
        let total = 0;
        const rows = units.map(function (un, n) {
          if (bookWeek(n) !== w) return '';
          const h = state.hw['u' + (n + 1)];
          const m = h && h.marked;
          if (m) {
            right += m.right;
            total += m.total;
          }
          return '<button class="dayrow' + (m ? ' done' : '') + '" data-act="hwopen" data-n="' + n + '"><span class="n">Unit ' + (n + 1) + '</span><span class="t">' + esc(un.title) + '</span>' +
            '<span class="s">' + (m ? m.right + ' / ' + m.total : h && Object.keys(h.ans).length ? 'In progress' : 'Not handed in') + '</span></button>';
        }).join('');
        out += '<div class="panel"><div class="deckhead"><h2 style="margin:0">Week ' + w + '</h2><span class="dim">' + (total ? 'Marked so far: ' + right + ' / ' + total + ' (' + Math.round(100 * right / total) + '%)' : 'Nothing marked yet') + '</span></div><div class="days" style="margin-top:12px">' + rows + '</div></div>';
      });
      return '<h1>Homework</h1><p class="dim">Print a unit of the Beginner Workbook, do it on paper during the week, then hand it in here. Type in what you wrote and the app marks it, and anything that is wrong comes back with the right answer and an explanation. ' +
        'Tracing, copying and free writing are not typed in. Your answers are saved as you go, so you can enter a unit in more than one sitting.</p>' +
        '<div class="row"><button class="btn" data-view="print">Go to the printouts</button></div>' + out;
    }
    const un = units[hwUnit];
    const h = hwState(hwUnit);
    const m = h.marked;
    const body = un.ex.map(function (e, k) {
      let inner;
      if (e.items) {
        inner = (m ? '' : e.note) + '<ol class="hw">' + e.items.map(function (it, n) { return hwItem(it, 'e' + k + 'i' + n, h.ans['e' + k + 'i' + n], !!m); }).join('') + '</ol>';
      } else if (m && e.key) {
        inner = '<p class="dim">This one is not typed in. Check your paper against these answers.</p><ol class="hw">' + e.key.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ol>';
      } else {
        inner = '<p class="dim">' + (e.key ? 'Done on paper. The answers appear here when you mark the unit.' : 'Done on paper. There is nothing to type in for this exercise.') + '</p>';
      }
      return '<div class="panel"><h2 style="margin-top:0">Exercise ' + (k + 1) + ': ' + esc(e.title) + '</h2>' + inner + '</div>';
    }).join('');
    const top = m
      ? '<div class="card" style="min-height:0"><div class="ko">' + m.right + ' / ' + m.total + '</div><div class="en">' + (m.total ? Math.round(100 * m.right / m.total) : 0) + '%</div>' +
        '<div class="dim">' + (m.right === m.total ? 'Everything correct. Well done.' : 'Read the feedback under each answer marked "Not quite", then try those again on paper.') + '</div></div>'
      : '<p class="dim">Type in the answers from your paper. For Korean answers use a Korean keyboard. Leave a box empty if you did not answer it.</p>';
    const buttons = '<div class="row">' + (m
      ? '<button class="btn primary" data-act="hwback">Back to homework</button><button class="btn" data-act="hwedit">Change my answers</button>'
      : '<button class="btn primary" data-act="hwmark">Mark my homework</button><button class="btn" data-act="psheet" data-k="book:' + hwUnit + '">Print this unit</button><button class="btn" data-act="hwback">Back</button>') + '</div>';
    return '<h1>Unit ' + (hwUnit + 1) + ': ' + esc(un.title) + '</h1>' + top + body + buttons;
  }

  function sheetHtml(key) {
    if (key.indexOf('book') === 0) return bookHtml(key === 'book' ? null : Number(key.split(':')[1]));
    const d = sheetData(key);
    const letters = d.letters.map(function (it) {
      return '<div class="pitem"><div class="phead"><b>' + it.ko + '</b>' + esc(it.rom) + '</div>' + prow([it.ko], 3) + (it.say !== it.ko ? prow([it.say], 3) : '') + '</div>';
    }).join('');
    const items = d.items.map(copyBlock).join('');
    return '<div class="paper"><h1>' + esc(d.title) + '</h1>' +
      '<p class="pnote">Say each one aloud as you write it. Trace the grey copies first, then fill the empty boxes. Strokes go from top to bottom and from left to right, and each block should fill its box.</p>' +
      letters + items + '</div>';
  }

  function paperTip(key, text) {
    return '<div class="panel noprint"><div class="deckhead"><div><b>Pen and paper</b><br><span class="dim">' + esc(text) + '</span></div>' +
      '<button class="btn" data-act="psheet" data-k="' + key + '">Open the practice sheet</button></div></div>';
  }

  function printView() {
    if (sheet) {
      return '<div class="row noprint"><button class="btn primary" data-act="print">Print this sheet</button><button class="btn" data-act="psheet" data-k="">All printouts</button></div>' +
        '<p class="dim noprint">In the print window choose A4 or Letter. Turning off "Headers and footers" gives a cleaner page. No printer? Copy the sheet onto any lined or squared paper.</p>' +
        sheetHtml(sheet);
    }
    function link(key, label, title) {
      return '<button class="dayrow" data-act="psheet" data-k="' + key + '"><span class="n wide">' + esc(label) + '</span><span class="t">' + esc(title) + '</span><span class="s">Open</span></button>';
    }
    const days = KR.primer.map(function (pr, i) { return link('d:' + i, 'Day ' + (i + 1), pr.title); }).join('');
    const groups = KR.hangul.map(function (g, i) { return link('g:' + i, 'Letters', g.name); }).join('');
    const weeks = KR.course.map(function (w, wi) {
      return '<div class="panel"><h2 style="margin-top:0">Week ' + (wi + 1) + ': ' + esc(w.title) + '</h2><div class="days">' +
        w.lessons.map(function (l, li) { return link('l:' + wi + ':' + li, 'Lesson ' + (li + 1), l.title); }).join('') + '</div></div>';
    }).join('');
    return '<h1>Printouts</h1>' +
      '<div class="panel"><div class="deckhead"><div><b>Korean Beginner Workbook</b><br><span class="dim">A complete printable workbook that starts from nothing: the alphabet and why it looks the way it does, how sentences work, the first week of conversations, particles, verb endings and two reading texts, with an answer key at the back.</span></div>' +
      '<span class="row"><button class="btn" data-act="psheet" data-k="book">Whole workbook</button><a class="btn" href="Korean-Beginner-Workbook.pdf">Download the PDF</a></span></div>' +
      '<p class="dim">Print one unit at a time, do it on paper, then hand it in on the Homework page to have it marked.</p><div class="days">' +
      bookUnits().map(function (un, n) { return '<button class="dayrow" data-act="psheet" data-k="book:' + n + '"><span class="n wide">Week ' + bookWeek(n) + ' · Unit ' + (n + 1) + '</span><span class="t">' + esc(un.title) + '</span><span class="s">Print</span></button>'; }).join('') + '</div></div>' +
      '<p class="dim">Handwriting practice sheets to print. Writing by hand makes the letters and words stick far better than tapping a screen, so do a sheet alongside each day of the course. ' +
      'You do not need a printer: any notebook works if you copy the words from the screen.</p>' +
      '<div class="panel"><h2 style="margin-top:0">Hangul week</h2><p class="dim">The new letters and the words to read for each of the first six days.</p><div class="days">' + days + '</div></div>' +
      '<div class="panel"><h2 style="margin-top:0">All letters by group</h2><div class="days">' + groups + '</div></div>' + weeks;
  }

  function rowHead(ko) {
    const sounds = letterSounds();
    const toks = ko.split(' ');
    if (toks.every(function (t) { return sounds[t]; })) {
      return '<div class="ko toks">' + toks.map(function (t) { return '<span class="tok">' + t + '<span class="rom">' + esc(sounds[t]) + '</span></span>'; }).join('') + '</div>';
    }
    const rom = /[가-힣]/.test(ko) ? romOf(ko.replace(/[^가-힣 ]/g, ' ').replace(/ +/g, ' ').trim()) : '';
    return '<div class="ko">' + esc(ko) + '</div>' + (rom ? '<div class="rom">' + sayText(ko, rom) + '</div>' : '');
  }

  function guidePart(part) {
    return '<div class="panel"><h2 style="margin-top:0">' + esc(part.h) + '</h2>' +
      part.p.map(function (t) { return '<p>' + glossed(t) + '</p>'; }).join('') +
      (part.rows ? part.rows.map(function (r) {
        return '<div class="line" data-act="say" data-say="' + esc(r[2] || r[0]) + '"><div>' + rowHead(r[0]) + '<div class="dim">' + glossed(r[1]) + '</div>' + (part.pic ? mouthPics(r[0]) : '') + '</div></div>';
      }).join('') : '') + '</div>';
  }

  function conceptSteps(parts) {
    const steps = [];
    parts.forEach(function (part) {
      (part.q || []).forEach(function (q) {
        steps.push(customStep({ item: { ko: '', rom: '', en: q[0] }, a: q[1][q[2]], opts: q[1], top: part.h, big: '', sub: q[0], free: true, again: true, label: 'Check your understanding' }));
      });
    });
    return steps;
  }

  function basicsHtml(b) {
    return '<div class="panel"><h2 style="margin-top:0">' + esc(b.goal) + '</h2><p class="dim">Read each section and click the Korean examples to hear them. You do not need to memorise the words yet. The aim is to know what to expect.</p></div>' +
      '<div class="guide">' + b.parts.map(function (n) { return guidePart(KR.guide[1].parts[n]); }).join('') + '</div>';
  }

  function guideView() {
    const g = KR.guide[guideTab];
    const tabs = KR.guide.map(function (x, n) {
      return '<button class="btn' + (n === guideTab ? ' on' : '') + '" data-act="gtab" data-n="' + n + '">' + esc(x.title) + '</button>';
    }).join('');
    const parts = g.parts.map(guidePart).join('');
    return '<h1>Guide</h1><p class="dim">Why the letters look the way they do, and how Korean is put together compared with English. Click any Korean example to hear it.</p>' +
      '<div class="row">' + tabs + '</div><div class="guide">' + parts + '</div>' +
      '<div class="row"><button class="btn" data-view="hangul">Go to the letters</button></div>';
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
    romPeek = false;
    if (!session.queue.length) session.finished = true;
    render();
  }

  function cardsView() {
    if (session && session.finished) {
      const n = session.done;
      const cur = currentDay();
      const onward = daily && cur >= 0 && !doneToday();
      session = null;
      if (!onward) daily = null;
      return '<h1>Flashcards</h1><div class="card"><div class="en">' + (onward ? 'Flashcards done' : 'Session complete') + '</div><div class="dim">' + n + ' cards reviewed.</div>' +
        '<div class="row center">' + (onward
          ? '<button class="btn primary" data-act="cday" data-n="' + cur + '">Continue to day ' + (cur + 1) + '</button>'
          : '<button class="btn" data-act="more">Study 10 more new cards</button><button class="btn primary" data-view="home">Back to home</button>') + '</div></div>';
    }
    if (!session) {
      const due = dueCards().length;
      const fresh = newCards().length;
      const body = due + fresh > 0
        ? '<div class="en">' + due + ' to review, ' + fresh + ' new</div><div class="row center"><button class="btn primary" data-act="start">Start</button></div>'
        : '<div class="en">Nothing due right now</div><div class="dim">Cards come back on a schedule that gets longer each time you remember them.</div>' +
          '<div class="row center"><button class="btn" data-act="more">Study 10 more new cards</button></div>';
      return '<h1>Flashcards</h1><p class="dim">Words you find hard come back sooner. Words you know come back later. Choose which decks are included on the Words page. New words start arriving once the Hangul week is done, and each course lesson you finish adds its phrases.</p>' +
        '<div class="card">' + body + '</div>';
    }
    const c = session.queue[0];
    const pct = Math.round(100 * session.done / session.total);
    let inner = '<div class="ko">' + esc(c.ko) + '</div>';
    let buttons;
    if (session.shown) {
      inner += romHtml(c) + meansHtml(c.en, 'en') +
        '<div class="row center"><button class="btn small" data-act="say" data-say="' + esc(c.ko) + '">Play again</button>' + breakBtn(c.ko) + '</div>';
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
    let pool = ALL.filter(function (c) { return unlockedCard(c) && (quizDeck === 'all' ? deckOn(c.deck) : c.deck === quizDeck); });
    if (pool.length < 4) pool = ALL.filter(unlockedCard);
    const items = pool.map(function (c) {
      const note = c.ko + (romOn() ? ' (' + c.rom + ')' : '') + ' = ' + c.en;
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
        '<div class="field"><span>Words</span><select data-set="qdeck"><option value="all">All my decks</option>' + DECKS.map(function (d) {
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
      prompt = '<div class="prompt">' + (quiz.drill ? 'Listen and choose what you heard' : 'Listen and choose the meaning') + '</div><div class="row center"><button class="btn primary" data-act="say" data-say="' + esc(it.say) + '">Play again</button><button class="btn small" data-act="say" data-r="0.6" data-say="' + esc(it.say) + '">Slowly</button></div>';
    } else {
      prompt = '<div class="' + (quiz.mode === 'en-ko' ? 'prompt' : 'ko') + '">' + esc(it.q) + '</div>';
    }
    if (answered) {
      prompt += '<div class="dim">' + esc(it.note) + '</div>';
      if (quiz.drill && quiz.pick !== it.a) prompt += compareHtml({ ko: it.a, say: it.a }, { ko: quiz.pick, say: quiz.pick }, true);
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

  function uniq(list) {
    const seen = {};
    return list.filter(function (x) {
      if (seen[x.ko]) return false;
      seen[x.ko] = true;
      return true;
    });
  }

  function lineItems(l) {
    return uniq(l.lines.map(function (x) { return { ko: x[1], rom: x[2], en: x[3] }; }));
  }

  function lessonItems(l) {
    return uniq(lineItems(l).concat(l.words.map(function (x) { return { ko: x[0], rom: x[1], en: x[2] }; })));
  }

  function weekItems(w) {
    return uniq(KR.course[w].lessons.reduce(function (a, l) { return a.concat(lessonItems(l)); }, []));
  }

  function dayPool(day) {
    if (day.type === 'basics') return [];
    if (day.type === 'hangul') return KR.primer[day.lesson].words.map(function (x) { return { ko: x[0], rom: x[1], en: x[2] }; });
    if (day.type === 'lesson') return lessonItems(KR.course[day.week].lessons[day.lesson]);
    if (day.type === 'recap' || day.type === 'test') return weekItems(day.week);
    let all = [];
    for (let w = day.week - 3; w <= day.week; w++) all = all.concat(weekItems(w));
    return uniq(all);
  }

  function byMiss(list) {
    return shuffle(list.slice()).sort(function (a, b) {
      return (state.course.miss[b.ko] || 0) - (state.course.miss[a.ko] || 0);
    });
  }

  function currentDay() {
    for (let i = 0; i < DAYS.length; i++) {
      if (!state.course.done[DAYS[i].id]) return i;
    }
    return -1;
  }

  function daysStudied(span) {
    const d = new Date();
    let n = 0;
    for (let i = 0; i < span; i++) {
      if (state.days[dateKey(d)]) n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }

  function norm(s) {
    return s.replace(/[^가-힣a-zA-Z0-9]/g, '').toLowerCase();
  }

  function mcStep(mode, it, pool) {
    const f = mode === 'en-ko' || mode === 'hear-ko' ? 'ko' : mode === 'ko-rom' ? 'rom' : 'en';
    const opts = [it[f]];
    shuffle(pool.slice()).forEach(function (p) {
      if (opts.length < 4 && p.ko !== it.ko && opts.indexOf(p[f]) < 0) opts.push(p[f]);
    });
    return { type: 'mc', mode: mode, item: it, a: it[f], opts: shuffle(opts) };
  }

  function writeStep(it, dictate) {
    const clean = it.ko.replace(/[.,!?]/g, '');
    const words = clean.split(' ').filter(Boolean);
    const parts = words.length > 1 ? words : clean.split('');
    return {
      type: 'write',
      dictate: !!dictate,
      item: it,
      join: words.length > 1 ? ' ' : '',
      tiles: shuffle(parts.map(function (t) { return { t: t, used: false }; }))
    };
  }

  function blankStep(it, pool) {
    const words = it.ko.split(' ');
    const k = Math.floor(Math.random() * words.length);
    const a = words[k].replace(/[.,!?]/g, '');
    const opts = [a];
    const all = [];
    pool.forEach(function (p) {
      p.ko.split(' ').forEach(function (w) { all.push(w.replace(/[.,!?]/g, '')); });
    });
    shuffle(all).forEach(function (w) {
      if (opts.length < 4 && w && opts.indexOf(w) < 0 && it.ko.indexOf(w) < 0) opts.push(w);
    });
    const shown = words.map(function (w, n) { return n === k ? w.replace(a, '____') : w; }).join(' ');
    return { type: 'mc', mode: 'blank', item: it, a: a, shown: shown, opts: shuffle(opts) };
  }

  function matchStep(set) {
    return { type: 'match', item: set[0], left: set, right: shuffle(set.slice()), got: {}, errs: 0, bad: null };
  }

  function romOf(ko) {
    return ko.split(' ').map(function (w) {
      return soundOut(w).map(function (x) { return x.rom; }).join('');
    }).filter(Boolean).join(' ');
  }

  function drillItem(ko, en) {
    return { ko: ko, rom: romOf(ko), en: en };
  }

  function customStep(o) {
    return Object.assign({ type: 'mc', mode: 'custom' }, o, { opts: shuffle(uniqText(o.opts)) });
  }

  function uniqText(list) {
    return list.filter(function (x, n) { return list.indexOf(x) === n; });
  }

  function weekSheet(w) {
    const pool = weekItems(w);
    const seen = {};
    const short = shuffle(pool.filter(function (it) {
      if (it.ko.length > 9 || seen[it.en]) return false;
      seen[it.en] = true;
      return true;
    }));
    const long = shuffle(pool.filter(function (it) { return it.ko.indexOf(' ') > 0; }));
    const steps = [];
    [0, 5].forEach(function (from) {
      const set = short.slice(from, from + 5);
      if (set.length === 5) steps.push(matchStep(set));
    });
    long.slice(0, 6).forEach(function (it) { steps.push(blankStep(it, pool)); });
    long.slice(6, 10).forEach(function (it) { steps.push(Object.assign(writeStep(it), { order: true })); });
    long.slice(10, 13).forEach(function (it) { steps.push(writeStep(it)); });
    long.slice(13, 16).forEach(function (it) { steps.push(writeStep(it, true)); });
    return steps;
  }

  function verbSheet() {
    const names = ['present', 'past', 'future'];
    const rules = KR.verbRules;
    return shuffle(KR.verbs.slice()).slice(0, 12).map(function (v, n) {
      const t = Math.floor(Math.random() * 3);
      const a = v[2 + t];
      const it = drillItem(a, v[1] + ' (' + names[t] + ')');
      const why = [t === 1 ? rules.past : '', t === 2 ? rules.future : '', t < 2 || ['d', 'b', 'l'].indexOf(v[5]) >= 0 ? rules[v[5]] : ''].filter(Boolean).join(' ');
      const o = { item: it, top: (n < 6 ? 'Choose' : 'Write') + ' the polite ' + names[t] + ' form', big: v[0], sub: v[1], why: why, label: 'Verb endings' };
      if (n >= 6) return Object.assign(writeStep(it), o);
      const other = KR.verbs[(KR.verbs.indexOf(v) + 1 + Math.floor(Math.random() * (KR.verbs.length - 1))) % KR.verbs.length];
      return customStep(Object.assign(o, { a: a, opts: [a, v[2 + (t + 1) % 3], v[2 + (t + 2) % 3], other[2 + t]] }));
    });
  }

  function particleSheet() {
    return shuffle(KR.particles.slice()).slice(0, 10).map(function (p) {
      const a = p[0].match(/\{(.+?)\}/)[1];
      return customStep({
        item: drillItem(p[0].replace(/[{}]/g, ''), p[1]),
        a: a,
        opts: [a].concat(p[2]),
        top: 'Choose the missing particle',
        big: p[0].replace(/\{.+?\}/, '___'),
        full: p[0].replace(/[{}]/g, ''),
        sub: p[1],
        why: p[3],
        label: 'Particles'
      });
    });
  }

  function mistakeSheet() {
    return shuffle(KR.mistakes.slice()).slice(0, 8).map(function (m) {
      const words = m[0].split(' ');
      const good = m[1].split(' ');
      let bad = 0;
      words.forEach(function (w, n) { if (w !== good[n]) bad = n; });
      return { type: 'spot', item: drillItem(m[1], m[2]), words: words, bad: bad, why: m[3], label: 'Spot the mistake' };
    });
  }

  function listenSheet(x) {
    const steps = [{ type: 'hear', text: x, label: 'Listening' }];
    x.quiz.forEach(function (q) {
      steps.push(customStep({ item: { ko: '', rom: '', en: q[0] }, a: q[1][q[2]], opts: q[1], top: 'From what you heard', big: '', sub: q[0], free: true, label: 'Listening' }));
    });
    x.ask.forEach(function (q) {
      steps.push(Object.assign(writeStep(drillItem(q[1], q[2])), { type: 'short', q: q[0], free: true, label: 'Short answer' }));
    });
    return steps;
  }

  function libTexts() {
    return KR.library.reduce(function (a, lv) { return a.concat(lv.texts); }, []);
  }

  function startWorkbook(key) {
    const k = key.split(':');
    let steps;
    let title;
    let id;
    if (k[0] === 'w') {
      steps = weekSheet(Number(k[1]));
      title = KR.course[Number(k[1])].title;
      id = 'wb' + (Number(k[1]) + 1);
    } else if (k[0] === 'l') {
      const x = libTexts().filter(function (t) { return t.id === k[1]; })[0];
      steps = listenSheet(x);
      title = x.title;
      id = 'ls-' + x.id;
    } else {
      steps = k[1] === 'verbs' ? verbSheet() : k[1] === 'particles' ? particleSheet() : mistakeSheet();
      title = { verbs: 'Verb endings', particles: 'Particles', mistakes: 'Spot the mistake' }[k[1]];
      id = 'g-' + k[1];
    }
    course = { n: -1, wb: key, day: { id: id, type: 'workbook', title: title }, steps: steps, i: 0, right: 0, total: 0, missed: [], wrong: [], test: false, finished: false };
    view = 'course';
    enter();
    window.scrollTo(0, 0);
  }

  function spotPick(n) {
    const s = course.steps[course.i];
    if (s.type !== 'spot' || course.result !== null) return;
    course.pick = n;
    mark(n === s.bad);
    render();
    speak(s.item.ko);
  }

  function spotHtml(s, done) {
    let body = '<div class="dim">One word is wrong. Pick it.</div><div class="en">' + esc(s.item.en) + '</div>' +
      '<div class="pick center spot">' + s.words.map(function (w, n) {
        const cls = done && n === s.bad ? 'hit' : done && n === course.pick ? 'miss' : '';
        return '<button class="' + cls + '" data-act="spot" data-n="' + n + '"' + (done ? ' disabled' : '') + '>' + esc(w) + '</button>';
      }).join('') + '</div>';
    if (done) {
      body += '<div class="verdict ' + (course.result ? 'good' : 'bad') + '">' + (course.result ? 'Correct' : 'Not quite') + '</div>' +
        '<div class="dim">It should be</div><div class="ko long">' + esc(s.item.ko) + '</div>' + romHtml(s.item) + '<div class="dim">' + esc(s.why) + '</div>' +
        '<div class="row center"><button class="btn small" data-act="say" data-say="' + esc(s.item.ko) + '">Listen</button>' + breakBtn(s.item.ko) + '</div>';
    }
    return '<div class="card">' + body + '</div>';
  }

  function hearStepHtml(s) {
    return '<div class="card"><div class="dim">Listen without reading. Play it as often as you need, then answer from memory.</div>' +
      '<div class="ko long">' + esc(s.text.ko) + '</div><div class="en">' + esc(s.text.title) + '</div>' +
      '<div class="row center"><button class="btn primary" data-act="hplay" data-r="">Play</button><button class="btn" data-act="hplay" data-r="0.6">Play slowly</button></div></div>';
  }

  function shortHtml(s, done) {
    let body = '<div class="dim">Answer in Korean with a full sentence</div><div class="ko long">' + esc(s.q) + '</div><div class="en">' + esc(s.item.en) + '</div>' +
      '<div class="row center"><button class="btn small" data-act="say" data-say="' + esc(s.q) + '">Play the question</button></div>';
    if (done || course.pending) {
      body += (done ? '<div class="verdict ' + (course.result ? 'good' : 'bad') + '">' + (course.result ? 'Correct' : 'Not quite') + '</div>'
        : '<div class="dim">Compare your answer with this one. Different wording can still be right, so you decide.</div>') +
        '<div class="dim">You wrote: ' + esc(course.input || 'nothing') + '</div><div class="ko long">' + esc(s.item.ko) + '</div>' +
        '<div class="row center"><button class="btn small" data-act="say" data-say="' + esc(s.item.ko) + '">Listen</button>' + breakBtn(s.item.ko) + '</div>';
    } else {
      body += '<input type="text" id="winput" class="text" lang="ko" autocomplete="off" spellcheck="false" value="' + esc(course.input) + '">';
      if (state.settings.tiles) {
        body += '<div class="pick center">' + s.tiles.map(function (t, n) {
          return '<button data-act="tile" data-n="' + n + '"' + (t.used ? ' disabled' : '') + '>' + esc(t.t) + '</button>';
        }).join('') + '</div>';
      }
    }
    return '<div class="card">' + body + '</div>';
  }

  function matchPick(side, n) {
    const s = course.steps[course.i];
    if (s.type !== 'match' || course.result !== null) return;
    if (side === 'l') {
      if (s.got[s.left[n].ko]) return;
      course.sel = n;
      s.bad = null;
      speak(s.left[n].ko);
      render();
      return;
    }
    if (course.sel === null || s.got[s.right[n].ko]) return;
    if (s.right[n] === s.left[course.sel]) {
      s.got[s.right[n].ko] = true;
      s.bad = null;
      course.sel = null;
      if (Object.keys(s.got).length === s.left.length) {
        course.result = s.errs === 0;
        if (!s.retry) {
          course.total++;
          if (!s.errs) course.right++;
          else course.wrong.push(s);
        } else if (s.errs) {
          course.steps.push(again(s));
        }
        state.days[today()] = (state.days[today()] || 0) + 1;
        save();
      }
    } else {
      s.errs++;
      s.bad = n;
    }
    render();
  }

  function matchHtml(s) {
    function col(list, side) {
      return list.map(function (it, n) {
        let cls = 'opt';
        if (s.got[it.ko]) cls += ' right';
        else if (side === 'l' && course.sel === n) cls += ' sel';
        else if (side === 'r' && s.bad === n) cls += ' wrong';
        return '<button class="' + cls + (side === 'l' ? ' ko' : '') + '" data-act="m' + side + '" data-n="' + n + '"' + (s.got[it.ko] ? ' disabled' : '') + '>' + esc(side === 'l' ? it.ko : it.en) + '</button>';
      }).join('');
    }
    return '<p>Pick a Korean word, then its meaning.' + (s.errs ? ' <span class="dim">Mistakes: ' + s.errs + '</span>' : '') + '</p>' +
      '<div class="match"><div>' + col(s.left, 'l') + '</div><div>' + col(s.right, 'r') + '</div></div>';
  }

  function sheetRow(key, id, label, title, open, lock) {
    const r = state.course.done[id];
    return '<button class="dayrow' + (r ? ' done' : '') + '" data-act="wbook" data-k="' + key + '"' + (open ? '' : ' disabled') + '>' +
      '<span class="n wide">' + esc(label) + '</span><span class="t">' + title + '</span>' +
      '<span class="s">' + (r ? r.score + ' / ' + r.total : open ? 'Start' : lock) + '</span></button>';
  }

  function workbookView() {
    const weeks = KR.course.map(function (w, i) {
      const open = w.lessons.every(function (l, k) { return state.course.done['w' + (i + 1) + 'd' + (k + 1)]; });
      return sheetRow('w:' + i, 'wb' + (i + 1), 'Week ' + (i + 1), esc(w.title), open, 'Finish the lessons first');
    }).join('');
    const drills = [['verbs', 'Verb endings', 'Turn a dictionary form into the polite present, past or future'], ['particles', 'Particles', 'Choose 은/는, 이/가, 을/를, 에 or 에서'], ['mistakes', 'Spot the mistake', 'Find the one wrong word in a sentence']].map(function (g) {
      return sheetRow('g:' + g[0], 'g-' + g[0], g[1], esc(g[2]), true, '');
    }).join('');
    const listens = KR.library.map(function (lv) {
      return lv.texts.map(function (x) {
        return sheetRow('l:' + x.id, 'ls-' + x.id, lv.title.split(':')[0], '<span class="ko">' + esc(x.ko) + '</span> <span class="dim">' + esc(x.title) + '</span>', true, '');
      }).join('');
    }).join('');
    return '<h1>Workbook</h1><p class="dim">Written practice of the kind you find in a workbook. Every sheet is different each time you open it, and the score shown is your best.</p>' +
      '<div class="panel"><h2 style="margin-top:0">Grammar drills</h2><p class="dim">Short drills on the patterns everything else is built from. Each answer comes with the rule behind it.</p><div class="days">' + drills + '</div></div>' +
      '<div class="panel"><h2 style="margin-top:0">Weekly worksheets</h2><p class="dim">Matching, fill in the blank, word order, translation and dictation, using the sentences from that week. A sheet opens once you have finished the week\'s five lessons.</p><div class="days">' + weeks + '</div></div>' +
      '<div class="panel"><h2 style="margin-top:0">Listening and short answers</h2><p class="dim">Hear a text from the Reading page without seeing it, answer questions about it, then answer three questions in written Korean. Easier if you have read the text first.</p><div class="days">' + listens + '</div></div>';
  }

  function sayStep(it, lines, k) {
    return { type: 'speak', hidden: true, item: it, lines: lines, k: k };
  }

  function letterItems(chars) {
    const out = [];
    KR.hangul.forEach(function (g) {
      g.items.forEach(function (it) {
        if (chars === null || chars.indexOf(it[0]) >= 0) out.push({ ko: it[0], rom: it[1], en: it[1], say: it[2], key: it[0], tip: it[3] });
      });
    });
    return out;
  }

  function hangulSteps(day, steps) {
    const pr = KR.primer[day.lesson];
    const all = letterItems(null);
    const letters = pr.review ? shuffle(all.slice()).slice(0, 10) : letterItems(pr.letters);
    const clear = letters.filter(function (it) { return 'ㅇㅐㅔㅒㅖㅙㅚㅞ'.indexOf(it.ko) < 0; });
    const words = dayPool(day);
    steps.push({ type: 'intro', primer: pr, letters: pr.review ? [] : letters, words: words });
    const ideas = conceptSteps(pr.review ? KR.guide[0].parts : (pr.guide || []).map(function (n) { return KR.guide[0].parts[n]; }));
    (pr.review ? shuffle(ideas).slice(0, 6) : ideas).forEach(function (x) { steps.push(x); });
    const sets = pr.sets && !pr.review ? pr.sets : [null];
    let heardSoFar = [];
    sets.forEach(function (set, k) {
      const group = set === null ? letters : letters.filter(function (it) { return set.indexOf(it.ko) >= 0; });
      if (set !== null) steps.push({ type: 'page', label: 'New letters', go: 'Practise these', body: function () { return groupHtml(group, k, sets.length); } });
      heardSoFar = heardSoFar.concat(group.filter(function (it) { return clear.indexOf(it) >= 0; }));
      const ears = heardSoFar.length >= 3 ? heardSoFar.slice() : clear;
      shuffle(group.slice()).forEach(function (it) { steps.push(mcStep('ko-en', it, all)); });
      const hear = shuffle(group.filter(function (it) { return clear.indexOf(it) >= 0; }));
      hear.slice(0, cut(hear.length)).forEach(function (it) { steps.push(mcStep('hear-ko', it, ears)); });
    });
    if (sets.length > 1 && state.settings.dayLen !== 'short') {
      shuffle(letters.slice()).slice(0, 6).forEach(function (it) {
        const q = mcStep('ko-en', it, all);
        q.label = 'All of today\'s letters, mixed';
        steps.push(q);
      });
    }
    shuffle(words.slice()).slice(0, cut(10)).forEach(function (it) { steps.push(mcStep('ko-rom', it, words)); });
    shuffle(words.slice()).slice(0, cut(8)).forEach(function (it) { steps.push(mcStep('hear-ko', it, words)); });
    shuffle(words.slice()).slice(0, cut(5)).forEach(function (it) { steps.push(writeStep(it, true)); });
    shuffle(words.slice()).slice(0, cut(5)).forEach(function (it) { steps.push({ type: 'speak', item: it }); });
  }

  function primerHtml(s) {
    const rows = s.letters.map(function (it) {
      return '<button class="cell" data-act="say" data-say="' + it.say + '"><span class="ko">' + it.ko + '</span><span class="rom">' + esc(it.rom) + '</span></button>';
    }).join('');
    return '<div class="panel"><h2 style="margin-top:0">' + glossed(s.primer.goal) + '</h2><p>' + glossed(s.primer.note) + '</p></div>' +
      '<div class="guide">' + (s.primer.guide || []).map(function (n) { return guidePart(KR.guide[0].parts[n]); }).join('') + '</div>' +
      (rows ? '<div class="panel"><h2 style="margin-top:0">Today\'s letters</h2><p class="dim">This is everything for today. Click one to hear it. You will not get them all at once: they come a few at a time, each small group with its own practice.</p><div class="grid">' + rows + '</div>' +
        '<p class="dim">Finding these hard? Learn them one at a time in the letter trainer first, then come back. This day stays open.</p><div class="row"><button class="btn" data-act="tstart" data-n="' + course.day.lesson + '">Open the letter trainer</button></div></div>' : '') +
      '<div class="panel"><h2 style="margin-top:0">Words to read</h2><p class="dim">Click a word to hear it.</p>' + itemTable(s.words) + '</div>' +
      paperTip('d:' + course.day.lesson, 'Writing by hand makes the shapes stick far better than tapping. Write each new letter and word five times on paper, saying it aloud as you go. Any paper works, or print the practice sheet.');
  }

  function soundDrill() {
    const items = [];
    for (let n = 0; n < 12; n++) {
      const pair = KR.pairs[Math.floor(Math.random() * KR.pairs.length)];
      const a = pair.set[Math.floor(Math.random() * pair.set.length)];
      items.push({ q: a, a: a, say: a, note: pair.tip, opts: pair.set.slice() });
    }
    quiz = { title: 'Sound drill', items: items, i: 0, score: 0, pick: null, mode: 'listen', back: 'hangul', done: false, drill: true };
    view = 'quiz';
    render();
    speak(items[0].say);
  }

  function startToday() {
    daily = { start: Date.now() };
    if (dueCards().length + newCards().length) startSession(false);
    else startDay(currentDay());
  }

  function hearTarget() {
    if (view === 'speaking' && lib && lib.phase === 'steps') return lib.steps[lib.i];
    return course ? course.steps[course.i] : null;
  }

  function hearMe() {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Rec || hearing) return;
    const step = hearTarget();
    const want = norm(step.item ? step.item.ko : step.ko);
    const r = new Rec();
    function live() {
      return hearTarget() === step;
    }
    r.lang = 'ko-KR';
    r.maxAlternatives = 5;
    heard = null;
    hearing = true;
    r.onresult = function (e) {
      const alts = [];
      for (let n = 0; n < e.results[0].length; n++) alts.push(e.results[0][n].transcript);
      const hit = alts.filter(function (a) { return norm(a) === want; })[0];
      if (live()) heard = { text: hit || alts[0], ok: !!hit };
    };
    r.onerror = function (e) {
      if (live()) heard = { err: e.error };
    };
    r.onend = function () {
      hearing = false;
      if (live() && !heard) heard = { err: 'no speech' };
      render();
    };
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    r.start();
    render();
  }

  function hearHtml() {
    if (!state.settings.hear || !(window.SpeechRecognition || window.webkitSpeechRecognition)) return '';
    let out = '<div class="row center"><button class="btn small" data-act="hear"' + (hearing ? ' disabled' : '') + '>' + (hearing ? 'Listening' : 'Check my speech') + '</button></div>';
    if (heard && heard.err) {
      out += '<div class="dim">Nothing was recognised (' + esc(heard.err) + '). Check your microphone and internet connection, then try again.</div>';
    } else if (heard) {
      out += '<div class="verdict ' + (heard.ok ? 'good' : 'bad') + '">Heard: ' + esc(heard.text) + '</div>' +
        '<div class="dim">' + (heard.ok ? 'That matches.' : 'That is not an exact match. Recognition is not perfect, so treat it as a hint.') + '</div>';
    }
    return out;
  }

  function cut(n) {
    return state.settings.dayLen === 'short' ? Math.ceil(n / 2) : n;
  }

  function weakFirst(list) {
    return shuffle(list.slice()).sort(function (a, b) {
      return (state.hangul[a.key] || 0) - (state.hangul[b.key] || 0);
    });
  }

  function hookHtml(ch) {
    return (KR.hooks[ch] ? '<div class="dim"><b>Memory hook:</b> ' + glossed(KR.hooks[ch]) + '</div>' : '') + sameHtml(ch);
  }

  function sameHtml(ch) {
    if (ch === 'ㅇ') return '<div class="dim"><b>Same sound:</b> ㅇ is silent at the start of a syllable, so it is played as 아, exactly like ㅏ. That is correct, not a fault.</div>';
    return KR.same[ch] ? '<div class="dim"><b>Same sound:</b> ' + ch + ' sounds the same as ' + KR.same[ch] + ' in everyday speech today. That is correct, not a fault. You tell them apart by spelling, not by ear.</div>' : '';
  }

  function compareHtml(a, b, bare) {
    const tip = bare ? null : KR.pairs.filter(function (p) { return p.set.indexOf(a.say) >= 0 && p.set.indexOf(b.say) >= 0; })[0];
    return '<div class="row center"><span class="dim">Hear them side by side:</span>' + [a, b].map(function (x) {
      return '<button class="btn small" data-act="say" data-r="0.7" data-say="' + esc(x.say) + '">' + esc(x.ko) + '</button>';
    }).join('') + '</div>' + (tip ? '<div class="dim">' + esc(tip.tip) + '</div>' : '');
  }

  function letterRow(it) {
    return '<div class="line" data-act="say" data-say="' + it.say + '"><span class="who big">' + it.ko + '</span><div>' +
      '<div class="rom">' + esc(it.rom) + '</div><div>' + glossed(it.tip) + '</div>' + hookHtml(it.ko) + shapeHtml(it.ko) +
      '<div class="dim"><b>Mouth:</b> ' + glossed(KR.mouth[it.ko] || '') + '</div>' + mouthPics(it.ko) + '</div></div>';
  }

  function groupHtml(group, k, n) {
    return '<div class="panel"><h2 style="margin-top:0">New letters, group ' + (k + 1) + ' of ' + n + '</h2>' +
      '<p class="dim">Only these for now. Click each one, say it aloud, and read its memory hook. Questions on just these letters come next.</p>' +
      group.map(letterRow).join('') + '</div>';
  }

  function warmHtml() {
    return '<div class="panel"><h2 style="margin-top:0">Chant first</h2><p>Play each row and say it aloud with the voice. Then answer a few questions on the letters you find hardest. The whole thing takes about two minutes.</p></div>' +
      '<div class="guide">' + guidePart(KR.guide[2].parts[0]) + guidePart(KR.guide[2].parts[1]) + '</div>';
  }

  function startWarm() {
    const pool = letterItems(seenLetters());
    const clear = pool.filter(function (it) { return 'ㅇㅐㅔㅒㅖㅙㅚㅞ'.indexOf(it.ko) < 0; });
    const steps = [{ type: 'page', label: 'Chant', go: 'Start the letters', body: warmHtml }];
    weakFirst(pool).slice(0, 5).forEach(function (it) { steps.push(mcStep('ko-en', it, letterItems(null))); });
    weakFirst(clear).slice(0, 3).forEach(function (it) { steps.push(mcStep('hear-ko', it, clear)); });
    course = { n: -1, home: true, day: { id: 'warmup', type: 'workbook', title: 'Two minute warm-up' }, steps: steps, i: 0, right: 0, total: 0, missed: [], wrong: [], test: false, finished: false };
    view = 'course';
    enter();
    window.scrollTo(0, 0);
  }

  const GAMES = [
    ['hear', 'Sound catch', 'The voice says a letter. Tap the letter you heard. Three lives, and the letters on offer grow as you go.'],
    ['see', 'Name the letter', 'A letter appears. Tap the sound it makes. Three lives. Works without sound.'],
    ['pl', 'Letter pairs', 'Twelve cards lie face down. Turn over two at a time and pair each letter with its sound, in as few turns as you can.'],
    ['pw', 'Word pairs', 'The same with words from the days you have finished: pair each Korean word with its meaning.']
  ];

  function seenLetters() {
    let seen = '';
    KR.primer.forEach(function (pr, k) {
      if (!k || state.course.done['h' + (k + 1)]) seen += pr.letters || '';
    });
    return seen;
  }

  function seenWords() {
    let out = [];
    DAYS.forEach(function (d, n) {
      if ((!n || state.course.done[d.id]) && (d.type === 'hangul' || d.type === 'lesson')) out = out.concat(dayPool(d));
    });
    return uniq(out).filter(function (it) { return it.ko.length <= 4 && it.en.length <= 22; });
  }

  function gameName(kind) {
    return GAMES.filter(function (g) { return g[0] === kind; })[0][1];
  }

  function gameMult(streak) {
    return Math.min(5, 1 + Math.floor((streak - 1) / 3));
  }

  function pairSet(kind) {
    const used = {};
    const f = kind === 'pl' ? 'rom' : 'en';
    return shuffle(kind === 'pl' ? letterItems(gameAll ? null : seenLetters()) : seenWords()).filter(function (it) {
      if (used[it[f]]) return false;
      used[it[f]] = true;
      return true;
    }).slice(0, 6);
  }

  function startGame(kind) {
    if (kind[0] === 'p') {
      const cards = [];
      pairSet(kind).forEach(function (it, n) {
        cards.push({ p: n, t: it.ko, ko: true, say: sayOf(it) });
        cards.push({ p: n, t: kind === 'pl' ? it.rom : it.en, say: sayOf(it) });
      });
      if (cards.length < 12) return;
      game = { kind: kind, cards: shuffle(cards), open: [], turns: 0, found: 0, over: false };
      render();
      window.scrollTo(0, 0);
      return;
    }
    const all = letterItems(gameAll ? null : seenLetters());
    game = {
      kind: kind, lives: 3, score: 0, streak: 0, right: 0, gain: 0, item: null, opts: [], pick: null, missed: [], over: false,
      pool: kind === 'hear' ? all.filter(function (it) { return 'ㅇㅐㅔㅒㅖㅙㅚㅞ'.indexOf(it.ko) < 0; }) : all
    };
    gameNext();
    window.scrollTo(0, 0);
  }

  function gameNext() {
    const g = game;
    const f = g.kind === 'hear' ? 'ko' : 'rom';
    const rest = weakFirst(g.pool.filter(function (it) { return it !== g.item; }));
    const span = Math.random() < 0.5 ? Math.min(4, rest.length) : rest.length;
    g.item = rest[Math.floor(Math.random() * span)];
    const opts = [g.item];
    const size = Math.min(8, 4 + 2 * Math.floor(g.right / 6));
    shuffle(g.pool.slice()).forEach(function (p) {
      if (opts.length < size && !opts.some(function (o) { return o[f] === p[f]; })) opts.push(p);
    });
    g.opts = shuffle(opts);
    g.pick = null;
    render();
    if (g.kind === 'hear') speak(g.item.say);
  }

  function gamePick(n) {
    const g = game;
    if (!g || g.cards || g.over || g.pick !== null || !g.opts[n]) return;
    const o = g.opts[n];
    const ok = o === g.item;
    g.pick = o;
    state.hangul[g.item.key] = Math.max(0, (state.hangul[g.item.key] || 0) + (ok ? 1 : -1));
    state.days[today()] = (state.days[today()] || 0) + 1;
    if (ok) {
      g.streak++;
      g.right++;
      g.gain = 10 * gameMult(g.streak);
      g.score += g.gain;
    } else {
      g.streak = 0;
      g.lives--;
      if (g.missed.indexOf(g.item) < 0) g.missed.push(g.item);
    }
    save();
    if (g.kind === 'see' || !ok) speak(g.item.say);
    render();
    if (ok) setTimeout(function () {
      if (game === g && view === 'games' && g.pick === o && !g.over) gameNext();
    }, 700);
  }

  function gameOver() {
    const g = game;
    const old = state.games[g.kind];
    g.over = true;
    g.newBest = g.score > 0 && (!old || g.score > old.best);
    if (g.newBest) state.games[g.kind] = { best: g.score };
    save();
    render();
    window.scrollTo(0, 0);
  }

  function gameStep() {
    if (!game || game.cards || game.pick === null || game.over) return;
    if (game.lives <= 0) gameOver();
    else gameNext();
  }

  function gameQuit() {
    if (game && !game.cards && !game.over && game.score > 0) {
      gameOver();
      return;
    }
    game = null;
    render();
    window.scrollTo(0, 0);
  }

  function pairPick(n) {
    const g = game;
    if (!g || !g.cards || g.over) return;
    const c = g.cards[n];
    if (!c || c.done || (g.open.length < 2 && g.open.indexOf(n) >= 0)) return;
    if (g.open.length === 2) g.open = [];
    g.open.push(n);
    if (g.open.length === 2) {
      const a = g.cards[g.open[0]];
      g.turns++;
      state.days[today()] = (state.days[today()] || 0) + 1;
      if (a.p === c.p) {
        a.done = true;
        c.done = true;
        g.open = [];
        g.found++;
        speak(c.say);
        if (g.found === g.cards.length / 2) {
          const old = state.games[g.kind];
          g.over = true;
          g.newBest = !old || g.turns < old.best;
          if (g.newBest) state.games[g.kind] = { best: g.turns };
        }
      } else {
        const open = g.open;
        if (c.ko) speak(c.say);
        setTimeout(function () {
          if (game !== g || g.open !== open) return;
          g.open = [];
          if (view === 'games') render();
        }, 1500);
      }
      save();
    } else if (c.ko) {
      speak(c.say);
    }
    render();
  }

  function startTrain(k) {
    game = { kind: 'train', train: true, day: k, letters: letterItems(KR.primer[k].letters), n: 0, streak: {}, item: null, opts: [], pick: null, intro: null, hear: false, asked: 0, over: false };
    if (view !== 'games') {
      const g = game;
      game = null;
      go('games');
      game = g;
    }
    trainAdd();
    window.scrollTo(0, 0);
  }

  function trainAdd() {
    const g = game;
    g.intro = g.letters[g.n];
    g.streak[g.intro.ko] = 0;
    g.n++;
    g.pick = null;
    render();
    speak(g.intro.say);
  }

  function trainNext() {
    const g = game;
    if (!g || !g.train || g.over) return;
    if (g.intro) {
      g.intro = null;
      if (g.n < 2) {
        trainAdd();
        return;
      }
    }
    const active = g.letters.slice(0, g.n);
    const weak = active.filter(function (it) { return g.streak[it.ko] < 2; });
    if (!weak.length) {
      if (g.n < g.letters.length) {
        trainAdd();
      } else {
        g.over = true;
        render();
        window.scrollTo(0, 0);
      }
      return;
    }
    let pool = weak.filter(function (it) { return it !== g.item; });
    if (!pool.length || (active.length > weak.length && Math.random() < 0.35)) pool = active.filter(function (it) { return it !== g.item; });
    if (!pool.length) pool = weak;
    g.item = pool[Math.floor(Math.random() * pool.length)];
    const clear = active.filter(function (it) { return 'ㅇㅐㅔㅒㅖㅙㅚㅞ'.indexOf(it.ko) < 0; });
    g.hear = clear.indexOf(g.item) >= 0 && clear.length >= 2 && !(voicesLoaded && !voice) && Math.random() < 0.4;
    const f = g.hear ? 'ko' : 'rom';
    const opts = [g.item];
    shuffle((g.hear ? clear : active).slice()).forEach(function (p) {
      if (opts.length < 4 && !opts.some(function (o) { return o[f] === p[f]; })) opts.push(p);
    });
    g.opts = shuffle(opts);
    g.pick = null;
    g.asked++;
    render();
    if (g.hear) speak(g.item.say);
  }

  function trainPick(n) {
    const g = game;
    if (!g || !g.train || g.over || g.intro || g.pick !== null || !g.opts[n]) return;
    const o = g.opts[n];
    const ok = o === g.item;
    g.pick = o;
    state.hangul[g.item.key] = Math.max(0, (state.hangul[g.item.key] || 0) + (ok ? 1 : -1));
    state.days[today()] = (state.days[today()] || 0) + 1;
    if (ok) {
      g.streak[g.item.ko]++;
    } else {
      g.streak[g.item.ko] = 0;
      g.streak[o.ko] = Math.min(g.streak[o.ko], 1);
    }
    save();
    if (!g.hear || !ok) speak(g.item.say);
    render();
    if (ok) setTimeout(function () {
      if (game === g && view === 'games' && g.pick === o) trainNext();
    }, 800);
  }

  function trainHtml() {
    const g = game;
    const known = g.letters.filter(function (it) { return g.streak[it.ko] >= 2; }).length;
    const head = '<h1>Letter trainer</h1><div class="bar"><i style="width:' + (100 * known / g.letters.length) + '%"></i></div>' +
      '<p class="dim">' + known + ' of ' + g.letters.length + ' letters learned · ' + esc(KR.primer[g.day].title) + '</p>';
    const quit = '<button class="btn small" data-act="gmenu">Stop</button>';
    if (g.over) {
      return head + '<div class="card" style="min-height:180px"><div class="prompt">All ' + g.letters.length + ' letters learned</div>' +
        '<div class="dim">You answered ' + g.asked + ' questions and got every letter right twice in a row. Come back tomorrow and do it again: the second day is when it sticks.</div>' +
        '<div class="row center"><button class="btn primary" data-act="cday" data-n="' + g.day + '">Do day ' + (g.day + 1) + ' of the course</button>' +
        '<button class="btn" data-act="tstart" data-n="' + g.day + '">Train again</button><button class="btn" data-act="gmenu">Games</button></div></div>';
    }
    if (g.intro) {
      const it = g.intro;
      return head + '<div class="card" style="min-height:190px"><div class="dim">New letter ' + g.n + ' of ' + g.letters.length + '</div><div class="ko">' + it.ko + '</div><div class="rom">' + esc(it.rom) + '</div>' +
        '<div>' + glossed(it.tip) + '</div>' + hookHtml(it.ko) +
        '<div class="row center"><button class="btn" data-act="say" data-say="' + it.say + '">Hear it</button><button class="btn" data-act="say" data-r="0.6" data-say="' + it.say + '">Slowly</button></div></div>' +
        '<p class="dim">Say it aloud three times, then carry on.</p>' +
        '<div class="row center"><button class="btn primary" data-act="tnext">Got it <kbd>Enter</kbd></button>' + quit + '</div>';
    }
    const done = g.pick !== null;
    const ok = g.pick === g.item;
    let prompt;
    if (g.hear && !done) {
      prompt = '<div class="prompt">Tap the letter you heard</div><div class="row center"><button class="btn primary" data-act="say" data-say="' + g.item.say + '">Play again</button><button class="btn small" data-act="say" data-r="0.6" data-say="' + g.item.say + '">Slowly</button></div>';
    } else {
      prompt = '<div class="ko">' + g.item.ko + '</div>' + (done ? '<div class="rom">' + esc(g.item.rom) + '</div>' : '<div class="dim">What sound does it make?</div>');
    }
    if (done && ok) prompt += '<div class="verdict good">Correct.</div>';
    if (done && !ok) {
      prompt += '<div class="verdict bad">Not yet. ' + g.item.ko + ' is ' + esc(g.item.rom) + '. You picked ' + g.pick.ko + ', which is ' + esc(g.pick.rom) + '.</div>' +
        hookHtml(g.item.ko) + compareHtml(g.item, g.pick) + '<div class="dim">It will come back in a moment.</div>';
    }
    const opts = g.opts.map(function (o, n) {
      let cls = 'opt';
      if (done && o === g.item) cls += ' right';
      else if (done && o === g.pick) cls += ' wrong';
      return '<button class="' + cls + '" data-act="tpick" data-n="' + n + '"' + (done ? ' disabled' : '') + '>' + esc(g.hear ? o.ko : o.rom) + '</button>';
    }).join('');
    return head + '<div class="card" style="min-height:190px">' + prompt + '</div><div class="gopts' + (g.hear ? '' : ' snd') + '">' + opts + '</div>' +
      '<div class="row center">' + (done ? '<button class="btn primary" data-act="tnext">Next <kbd>Enter</kbd></button>' : '') + quit + '</div>';
  }

  function trainPanel() {
    return '<div class="panel"><b>Letter trainer</b><br><span class="dim">The place to start if the letters will not stick. It shows you two letters, then asks only about letters it has shown you. The next letter arrives when you have the current ones right twice in a row, and a letter you miss comes straight back. No score and nothing to fail.</span>' +
      '<div class="row" style="margin-top:10px">' + KR.primer.map(function (pr, k) {
        return pr.letters ? '<button class="btn small" data-act="tstart" data-n="' + k + '">Day ' + (k + 1) + ': ' + pr.letters + '</button>' : '';
      }).join('') + '</div></div>';
  }

  function gameStats(cells) {
    return '<div class="stats g">' + cells.map(function (c) {
      return '<div class="stat"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>';
    }).join('') + '</div>';
  }

  function gameMenu() {
    const mine = letterItems(seenLetters()).length;
    const words = seenWords().length;
    return '<h1>Games</h1><p class="dim">Short games with the letters and words you have met. Play for one minute or for ten. Answers on letters count towards the letters you know on the Home page.</p>' +
      '<div class="panel"><div class="field"><span>Letters in the games</span><div class="row">' +
      '<button class="btn small' + (gameAll ? '' : ' on') + '" data-act="gscope" data-v="0">The ' + mine + ' I have met</button>' +
      '<button class="btn small' + (gameAll ? ' on' : '') + '" data-act="gscope" data-v="1">All ' + letterItems(null).length + '</button></div></div></div>' +
      trainPanel() +
      (voicesLoaded && !voice ? '<div class="panel notice"><b>No Korean voice found.</b> Sound catch needs a Korean voice. The other games work without one.</div>' : '') +
      GAMES.map(function (g) {
        const b = state.games[g[0]];
        const off = g[0] === 'pw' && words < 6;
        return '<div class="panel"><div class="deckhead"><div><b>' + g[1] + '</b><br><span class="dim">' + g[2] + '</span><br>' +
          '<span class="dim">' + (b ? 'Best so far: ' + b.best + (g[0][0] === 'p' ? ' turns' : ' points') : 'Not played yet') + '</span></div>' +
          '<button class="btn primary" data-act="gstart" data-k="' + g[0] + '"' + (off ? ' disabled' : '') + '>Play</button></div></div>';
      }).join('');
  }

  function tapHtml() {
    const g = game;
    const hear = g.kind === 'hear';
    const best = state.games[g.kind] ? state.games[g.kind].best : 0;
    const head = '<h1>' + gameName(g.kind) + '</h1>' + gameStats([[g.score, 'points'], [g.streak, 'in a row'], [g.lives, 'lives left'], [best, 'best so far']]);
    if (g.over) {
      return head + '<div class="card" style="min-height:180px"><div class="ko">' + g.score + '</div>' +
        '<div class="dim">' + g.right + ' right. ' + (g.newBest ? 'That is a new best.' : 'Your best is ' + best + '.') + '</div>' +
        '<div class="row center"><button class="btn primary" data-act="gstart" data-k="' + g.kind + '">Play again</button><button class="btn" data-act="gmenu">Other games</button></div></div>' +
        (g.missed.length ? '<div class="panel"><h2 style="margin-top:0">Letters that caught you out</h2><p class="dim">Click one to hear it, and read its memory hook.</p>' + g.missed.map(function (it) {
          return '<div class="line" data-act="say" data-say="' + it.say + '"><span class="who big">' + it.ko + '</span><div><div class="rom">' + esc(it.rom) + '</div>' + hookHtml(it.ko) + '</div></div>';
        }).join('') + '</div>' : '');
    }
    const done = g.pick !== null;
    const ok = g.pick === g.item;
    let prompt;
    if (hear && !done) {
      prompt = '<div class="prompt">Tap the letter you heard</div><div class="row center"><button class="btn primary" data-act="say" data-say="' + g.item.say + '">Play again</button><button class="btn small" data-act="say" data-r="0.6" data-say="' + g.item.say + '">Slowly</button></div>';
    } else {
      prompt = '<div class="ko">' + g.item.ko + '</div>' + (done ? '<div class="rom">' + esc(g.item.rom) + '</div>' : '<div class="dim">What sound does it make?</div>');
    }
    if (done && ok) prompt += '<div class="verdict good">Correct. ' + g.gain + ' points.</div>';
    if (done && !ok) prompt += '<div class="verdict bad">Not that one. ' + (g.lives > 0 ? 'One life gone.' : 'That was your last life.') + '</div>' + hookHtml(g.item.ko) + (hear ? compareHtml(g.item, g.pick) : '');
    const opts = g.opts.map(function (o, n) {
      let cls = 'opt';
      if (done && o === g.item) cls += ' right';
      else if (done && o === g.pick) cls += ' wrong';
      return '<button class="' + cls + '" data-act="gpick" data-n="' + n + '"' + (done ? ' disabled' : '') + '>' + esc(hear ? o.ko : o.rom) + '</button>';
    }).join('');
    return head + '<div class="card" style="min-height:190px">' + prompt + '</div><div class="gopts' + (hear ? '' : ' snd') + '">' + opts + '</div>' +
      '<p class="dim">Three right in a row doubles the points, six triples them, up to five times.</p>' +
      '<div class="row center">' + (done ? '<button class="btn primary" data-act="gnext">' + (g.lives > 0 ? 'Next' : 'See your score') + ' <kbd>Enter</kbd></button>' : '') +
      '<button class="btn small" data-act="gquit">' + (g.score > 0 ? 'Stop here' : 'Quit') + '</button></div>';
  }

  function pairsHtml() {
    const g = game;
    const b = state.games[g.kind];
    const cards = g.cards.map(function (c, n) {
      const up = c.done || g.open.indexOf(n) >= 0;
      return '<button class="pcard' + (c.done ? ' done' : up ? ' up' : '') + (up && c.ko ? ' ko' : '') + '" data-act="pcard" data-n="' + n + '"' + (c.done ? ' disabled' : '') + '>' + (up ? esc(c.t) : '') + '</button>';
    }).join('');
    return '<h1>' + gameName(g.kind) + '</h1>' + gameStats([[g.turns, 'turns'], [g.found + ' / ' + g.cards.length / 2, 'pairs found'], [b ? b.best : '-', 'fewest turns so far']]) +
      '<div class="pairs">' + cards + '</div>' +
      (g.over ? '<div class="verdict good">All pairs found in ' + g.turns + ' turns.' + (g.newBest ? ' That is a new best.' : '') + '</div>' : '<p class="dim">Turn over two cards. A Korean card is read aloud when you turn it.</p>') +
      '<div class="row" style="margin-top:12px">' + (g.over ? '<button class="btn primary" data-act="gstart" data-k="' + g.kind + '">Play again</button>' : '') +
      '<button class="btn' + (g.over ? '' : ' small') + '" data-act="gmenu">' + (g.over ? 'Other games' : 'Quit') + '</button></div>';
  }

  function gamesView() {
    if (!game) return gameMenu();
    return game.train ? trainHtml() : game.cards ? pairsHtml() : tapHtml();
  }

  function tonightHtml() {
    const t = KR.tonight[course.n % KR.tonight.length];
    return '<div class="panel"><h2 style="margin-top:0">Say this tonight</h2><p class="dim">One real phrase to say to a real person today. Click it to hear it, say it three times, then use it.</p>' +
      '<div class="line" data-act="say" data-say="' + esc(t[0]) + '"><div><div class="ko">' + esc(t[0]) + '</div>' + sayHtml(t[0], romOf(t[0])) + meansHtml(t[1], '') +
      '<div class="dim">' + esc(t[2]) + '</div></div><span class="end">' + breakBtn(t[0]) + '</span></div></div>';
  }

  function refreshSteps(n, steps) {
    let p = n - 1;
    while (p >= 0 && !dayPool(DAYS[p]).length) p--;
    if (p < 0) return;
    const prev = DAYS[p];
    const pool = dayPool(prev);
    const qs = [];
    let letters = [];
    let words = pool;
    if (prev.type === 'hangul') {
      let seen = '';
      for (let k = 0; k <= prev.lesson; k++) seen += KR.primer[k].letters;
      letters = letterItems(KR.primer[prev.lesson].letters);
      weakFirst(letterItems(seen)).slice(0, cut(6)).forEach(function (it) { qs.push(mcStep('ko-en', it, letterItems(null))); });
      shuffle(pool.slice()).slice(0, cut(3)).forEach(function (it) { qs.push(mcStep('ko-rom', it, pool)); });
    } else {
      const pick = byMiss(pool).slice(0, cut(6));
      if (prev.type !== 'lesson') words = pick;
      pick.forEach(function (it, k) { qs.push(mcStep(k < pick.length / 2 ? 'ko-en' : 'listen', it, pool)); });
    }
    steps.push({ type: 'refresh', prev: prev, at: p, letters: letters, words: words });
    qs.forEach(function (q) {
      q.label = 'Refresher';
      steps.push(q);
    });
  }

  function refreshHtml(s) {
    const rows = s.letters.map(function (it) {
      return '<div class="line" data-act="say" data-say="' + it.say + '"><span class="who big">' + it.ko + '</span><div>' +
        '<div class="rom">' + esc(it.rom) + '</div><div>' + glossed(it.tip) + '</div></div></div>';
    }).join('');
    return '<div class="panel"><h2 style="margin-top:0">Refresher: ' + esc(s.prev.title) + '</h2>' +
      '<p>Before anything new, a quick look back at day ' + (s.at + 1) + '. Click each one and say it aloud, then answer a few questions from memory. Forgetting some of it overnight is normal. Pulling it back out the next day is what makes it stay.</p></div>' +
      (rows ? '<div class="panel"><h2 style="margin-top:0">Letters from last time</h2>' + rows + '</div>' : '') +
      '<div class="panel"><h2 style="margin-top:0">' + (s.prev.type === 'hangul' ? 'Words from last time' : 'Phrases from last time') + '</h2>' + itemTable(s.words) + '</div>';
  }

  function again(s) {
    const c = Object.assign({}, s, { retry: true });
    if (c.opts) c.opts = shuffle(c.opts.slice());
    if (c.type === 'match') {
      c.got = {};
      c.errs = 0;
      c.bad = null;
    }
    return c;
  }

  function fixMistakes() {
    course.steps = course.wrong.map(again);
    course.wrong = [];
    course.fix = true;
    course.finished = false;
    course.i = 0;
    enter();
    window.scrollTo(0, 0);
  }

  function startDay(n) {
    const day = DAYS[n];
    const pool = dayPool(day);
    const steps = [];
    const test = day.type === 'test' || day.type === 'mtest';
    if (n > 0 && (day.type === 'hangul' || day.type === 'basics' || day.type === 'lesson')) refreshSteps(n, steps);
    if (day.type === 'basics') {
      const b = KR.basics[day.lesson];
      steps.push({ type: 'intro', basics: b });
      conceptSteps(b.parts.map(function (n) { return KR.guide[1].parts[n]; })).forEach(function (x) { steps.push(x); });
    } else if (day.type === 'hangul') {
      hangulSteps(day, steps);
    } else if (day.type === 'lesson') {
      const l = KR.course[day.week].lessons[day.lesson];
      const wide = weekItems(day.week);
      steps.push({ type: 'intro', lesson: l });
      shuffle(pool.slice()).slice(0, cut(pool.length)).forEach(function (it) { steps.push(mcStep('ko-en', it, wide)); });
      shuffle(pool.slice()).slice(0, cut(6)).forEach(function (it) { steps.push(mcStep('listen', it, wide)); });
      shuffle(pool.slice()).slice(0, cut(7)).forEach(function (it, k) { steps.push(writeStep(it, k >= cut(4))); });
      lineItems(l).slice(0, cut(lineItems(l).length)).forEach(function (it) { steps.push({ type: 'speak', item: it }); });
      l.lines.forEach(function (x, k) {
        if (x[0] === 'B') steps.push(sayStep({ ko: x[1], rom: x[2], en: x[3] }, l.lines, k));
      });
    } else if (test) {
      const s = shuffle(pool.slice());
      const plan = day.type === 'test' ? [5, 4, 4, 3, 2, 2] : [8, 7, 5, 4, 3, 3];
      let at = 0;
      ['ko-en', 'listen', 'en-ko', 'write', 'dictate', 'say'].forEach(function (kind, p) {
        s.slice(at, at + plan[p]).forEach(function (it) {
          steps.push(kind === 'write' || kind === 'dictate' ? writeStep(it, kind === 'dictate') : kind === 'say' ? sayStep(it) : mcStep(kind, it, pool));
        });
        at += plan[p];
      });
    } else {
      const s = byMiss(pool);
      const k = day.type === 'recap' ? 4 : 5;
      steps.push({ type: 'recap' });
      s.slice(0, k * 2).forEach(function (it) { steps.push(mcStep('listen', it, pool)); });
      s.slice(0, k).forEach(function (it, m) { steps.push(writeStep(it, m >= k / 2)); });
      s.slice(k, k * 2).forEach(function (it) { steps.push(sayStep(it)); });
    }
    course = { n: n, day: day, steps: steps, i: 0, right: 0, total: 0, missed: [], wrong: [], test: test, finished: false };
    view = 'course';
    enter();
    window.scrollTo(0, 0);
  }

  function enter() {
    const s = course.steps[course.i];
    course.pick = null;
    course.sel = null;
    course.pending = false;
    course.input = '';
    course.result = null;
    course.shown = false;
    romPeek = false;
    heard = null;
    clearRec();
    if (s.tiles) s.tiles.forEach(function (t) { t.used = false; });
    render();
    if (s.type === 'hear') {
      s.text.lines.forEach(function (x, i) { speak(x[1], i > 0); });
      return;
    }
    if (s.type === 'short') {
      speak(s.q);
      return;
    }
    if ((s.type === 'mc' && (s.mode === 'listen' || s.mode === 'hear-ko')) || (s.type === 'write' && s.dictate) || (s.type === 'speak' && !s.hidden)) {
      speak(sayOf(s.item));
    } else if (s.type === 'speak' && s.lines) {
      let from = s.k;
      while (from > 0 && s.lines[from - 1][0] !== 'B') from--;
      s.lines.slice(from, s.k).forEach(function (x, i) { speak(x[1], i > 0); });
    }
  }

  function mark(ok) {
    const s = course.steps[course.i];
    const miss = state.course.miss;
    course.result = ok;
    if (s.free) {
      if (!s.retry) {
        course.total++;
        if (ok) course.right++;
      }
      if (!ok) {
        if (!s.retry) course.wrong.push(s);
        else course.steps.push(again(s));
      }
      state.days[today()] = (state.days[today()] || 0) + 1;
      save();
      return;
    }
    if (s.item.key) state.hangul[s.item.key] = Math.max(0, (state.hangul[s.item.key] || 0) + (ok ? 1 : -1));
    if (!s.retry) {
      course.total++;
      if (ok) course.right++;
    }
    if (ok) {
      if (miss[s.item.ko] > 1) miss[s.item.ko]--;
      else delete miss[s.item.ko];
    } else {
      miss[s.item.ko] = (miss[s.item.ko] || 0) + 1;
      if (!s.retry) {
        course.missed.push(s.item);
        course.wrong.push(s);
      } else {
        course.steps.push(again(s));
      }
    }
    state.days[today()] = (state.days[today()] || 0) + 1;
    save();
  }

  function advance() {
    course.i++;
    if (course.i < course.steps.length) {
      enter();
      window.scrollTo(0, 0);
      return;
    }
    if (!course.fix && !course.home) {
      const prev = state.course.done[course.day.id];
      const now = { score: course.right, total: course.total, date: today() };
      if (!prev || !prev.total || now.score * prev.total >= prev.score * now.total) state.course.done[course.day.id] = now;
    }
    course.finished = true;
    clearRec();
    save();
    render();
    window.scrollTo(0, 0);
  }

  function pickOpt(o) {
    const s = course.steps[course.i];
    if (o === undefined || course.result !== null) return;
    course.pick = o;
    mark(o === s.a);
    render();
    if (sayOf(s.item)) speak(sayOf(s.item));
  }

  function checkWrite() {
    const s = course.steps[course.i];
    if (course.result !== null) return;
    const inp = document.getElementById('winput');
    if (inp) course.input = inp.value;
    if (s.type === 'short') {
      if (norm(course.input).indexOf(norm(s.item.ko)) >= 0) mark(true);
      else course.pending = true;
      render();
      if (course.result) speak(s.item.ko);
      return;
    }
    mark(norm(course.input) === norm(s.item.ko));
    render();
    speak(sayOf(s.item));
  }

  function reveal() {
    course.shown = true;
    render();
    speak(sayOf(course.steps[course.i].item));
  }

  function rate(ok) {
    mark(ok);
    advance();
  }

  function clearRec() {
    if (rec && rec.state === 'recording') {
      const r = rec;
      r.onstop = null;
      r.stop();
      r.stream.getTracks().forEach(function (t) { t.stop(); });
    }
    rec = null;
    if (recUrl) URL.revokeObjectURL(recUrl);
    recUrl = '';
    recState = '';
  }

  function toggleRec() {
    if (rec && rec.state === 'recording') {
      rec.stop();
      return;
    }
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      const chunks = [];
      const r = new MediaRecorder(stream);
      rec = r;
      r.ondataavailable = function (e) { chunks.push(e.data); };
      r.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        if (recUrl) URL.revokeObjectURL(recUrl);
        recUrl = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
        recState = '';
        render();
      };
      r.start();
      recState = 'rec';
      render();
    }).catch(function () {
      recState = 'err';
      render();
    });
  }

  function recHtml() {
    if (!navigator.mediaDevices || !window.MediaRecorder) return '';
    return '<div class="row center"><button class="btn small' + (recState === 'rec' ? ' bad' : '') + '" data-act="rec">' + (recState === 'rec' ? 'Stop recording' : 'Record myself') + '</button>' +
      (recUrl ? '<button class="btn small" data-act="recplay">Play my recording</button>' : '') + '</div>' +
      (recState === 'err' ? '<div class="dim">No microphone available. Say it aloud and rate yourself.</div>' : '');
  }

  function romHtml(it) {
    if (romOn()) return sayHtml(it.ko, it.rom);
    return '<div><button class="btn small" data-act="peek">Show romanization</button></div>';
  }

  function koClass(ko) {
    return 'ko' + (ko.length > 7 ? ' long' : '');
  }

  function noteHtml(it) {
    return '<div class="dim">' + esc(it.ko + (romOn() && !it.key ? ' (' + it.rom + ')' : '') + ' = ' + it.en) + '</div>';
  }

  function lineHtml(x) {
    return '<div class="line" data-act="say" data-say="' + esc(x[1]) + '"><span class="who">' + (x[0] === 'B' ? 'You' : 'A') + '</span><div>' +
      '<div class="ko">' + esc(x[1]) + '</div>' + (romOn() ? sayHtml(x[1], x[2]) : '') + meansHtml(x[3], 'dim') + '</div>' +
      '<span class="end">' + breakBtn(x[1]) + '</span></div>';
  }

  function tableHead(rom, extra) {
    let cells = '<th>Korean</th>' + (rom ? '<th>Say</th>' : '') + '<th>Means</th>';
    while (extra-- > 0) cells += '<th></th>';
    return '<tr class="head">' + cells + '</tr>';
  }

  function itemTable(items) {
    return '<table>' + tableHead(romOn(), 1) + items.map(function (it) {
      return '<tr class="word" data-act="say" data-say="' + esc(it.ko) + '"><td class="ko">' + esc(it.ko) + '</td>' +
        (romOn() ? '<td class="dim">' + sayText(it.ko, it.rom) + '</td>' : '') + '<td>' + esc(it.en) + '</td><td class="lv">' + breakBtn(it.ko) + '</td></tr>';
    }).join('') + '</table>';
  }

  function stepLabel(s) {
    if (s.label) return s.label;
    if (s.type === 'refresh') return 'Refresher';
    if (s.type === 'page') return s.label;
    if (s.type === 'intro') return s.basics ? 'How Korean works' : s.primer ? 'New letters' : 'Conversation';
    if (s.type === 'recap') return 'Recap';
    if (s.type === 'match') return 'Matching';
    if (s.type === 'write') return s.dictate ? 'Dictation' : s.order ? 'Word order' : 'Writing';
    if (s.type === 'speak') return s.lines ? 'Role play' : 'Speaking';
    return { 'ko-en': 'Reading', 'ko-rom': 'Reading', listen: 'Listening', 'hear-ko': 'Listening', 'en-ko': 'Recall', blank: 'Fill in the blank' }[s.mode];
  }

  function introHtml(l) {
    const words = l.words.map(function (x) { return { ko: x[0], rom: x[1], en: x[2] }; });
    return '<div class="panel"><h2 style="margin-top:0">' + esc(l.goal) + '</h2><p class="dim">' + esc(l.note) + '</p></div>' +
      '<div class="panel"><div class="deckhead"><h2 style="margin:0">Conversation</h2><button class="btn small" data-act="cplay">Play conversation</button></div>' +
      '<p class="dim">Click a line to hear it. You will play the second speaker later.</p>' + l.lines.map(lineHtml).join('') + '</div>' +
      '<div class="panel"><h2 style="margin-top:0">Words and phrases</h2>' + itemTable(words) + '</div>' +
      paperTip('l:' + course.day.week + ':' + course.day.lesson, 'Copy the conversation out by hand once, then cover it and write the lines you remember. Any notebook works, or print the practice sheet.');
  }

  function recapHtml(day) {
    const month = day.type === 'mrecap';
    const span = month ? 30 : 7;
    let lessons = 0;
    let right = 0;
    let total = 0;
    let body = '';
    for (let w = month ? day.week - 3 : day.week; w <= day.week; w++) {
      if (month) body += '<div class="panel"><h2 style="margin-top:0">Week ' + (w + 1) + ': ' + esc(KR.course[w].title) + '</h2>';
      KR.course[w].lessons.forEach(function (l, li) {
        const r = state.course.done['w' + (w + 1) + 'd' + (li + 1)];
        if (r) {
          lessons++;
          right += r.score;
          total += r.total;
        }
        const score = r ? r.score + ' / ' + r.total : 'Not done';
        if (month) {
          body += '<p><b>' + esc(l.title) + '</b> <span class="dim">' + score + '</span><br><span class="dim">' + esc(l.note) + '</span></p>';
        } else {
          body += '<div class="panel"><div class="deckhead"><h2 style="margin:0">' + esc(l.title) + '</h2><span class="dim">' + score + '</span></div>' +
            '<p class="dim">' + esc(l.note) + '</p>' + itemTable(lessonItems(l)) + '</div>';
        }
      });
      if (month) {
        const t = state.course.done['w' + (w + 1) + 'test'];
        body += '<p><b>Week ' + (w + 1) + ' test</b> <span class="dim">' + (t ? t.score + ' / ' + t.total : 'Not done') + '</span></p></div>';
      }
    }
    const hard = byMiss(dayPool(day)).filter(function (it) { return state.course.miss[it.ko]; }).slice(0, month ? 10 : 8);
    return '<div class="stats">' +
      '<div class="stat"><b>' + daysStudied(span) + ' / ' + span + '</b><span>days studied</span></div>' +
      '<div class="stat"><b>' + lessons + ' / ' + (month ? 20 : 5) + '</b><span>lessons done</span></div>' +
      '<div class="stat"><b>' + (total ? Math.round(100 * right / total) + '%' : '-') + '</b><span>lesson average</span></div>' +
      '</div>' +
      '<div class="panel"><h2 style="margin-top:0">Phrases to work on</h2>' +
      (hard.length ? '<p class="dim">These are the ones you missed most. Click to hear them.</p>' + itemTable(hard) : '<p class="dim">Nothing outstanding. You have been getting these right.</p>') +
      '</div>' + body;
  }

  function mcHtml(s, done) {
    let prompt;
    if ((s.mode === 'listen' || s.mode === 'hear-ko') && !done) {
      prompt = '<div class="prompt">' + (s.mode === 'listen' ? 'Listen and choose the meaning' : 'Listen and choose what you heard') + '</div><div class="row center"><button class="btn primary" data-act="say" data-say="' + esc(sayOf(s.item)) + '">Play again</button><button class="btn small" data-act="say" data-r="0.6" data-say="' + esc(sayOf(s.item)) + '">Slowly</button></div>';
    } else if (s.mode === 'custom') {
      prompt = '<div class="dim">' + esc(s.top) + '</div>' + (s.big ? '<div class="ko long">' + esc(done && s.full ? s.full : s.big) + '</div>' : '') +
        '<div class="' + (s.big ? 'en' : 'prompt') + '">' + esc(s.sub) + '</div>';
    } else if (s.mode === 'blank') {
      prompt = '<div class="dim">Choose the missing word</div><div class="ko long">' + esc(done ? s.item.ko : s.shown) + '</div><div class="en">' + esc(s.item.en) + '</div>';
    } else if (s.mode === 'en-ko') {
      prompt = '<div class="prompt">' + esc(s.item.en) + '</div>';
    } else {
      prompt = '<div class="' + koClass(s.item.ko) + '">' + esc(s.item.ko) + '</div>';
    }
    if (done && !s.free) prompt += noteHtml(s.item);
    if (done && course.result === false && s.item.key) prompt += hookHtml(s.item.key);
    if (done && course.result === false && s.mode === 'hear-ko') {
      const other = s.item.key ? letterItems(course.pick)[0] : { ko: course.pick, say: course.pick };
      if (other) prompt += compareHtml({ ko: s.item.ko, say: sayOf(s.item) }, other);
    }
    if (done && s.why) prompt += '<div class="dim">' + esc(s.why) + '</div>';
    const opts = s.opts.map(function (o, n) {
      let cls = 'opt';
      if (done && o === s.a) cls += ' right';
      else if (done && o === course.pick) cls += ' wrong';
      return '<button class="' + cls + '" data-act="cpick" data-n="' + n + '"' + (done ? ' disabled' : '') + '>' + esc(o) + '</button>';
    }).join('');
    return '<div class="card" style="min-height:180px">' + prompt + '</div><div class="opts">' + opts + '</div>';
  }

  function writeHtml(s, done) {
    let body = '<div class="dim">' + (s.order ? 'Put the words in order' : 'Write this in Korean') + '</div><div class="prompt">' + esc(s.item.en) + '</div>';
    if (s.big) body = '<div class="dim">' + esc(s.top) + '</div><div class="ko long">' + esc(s.big) + '</div><div class="en">' + esc(s.sub) + '</div>';
    if (s.dictate) {
      body = '<div class="prompt">Listen and write what you hear</div>' + (done
        ? '<div class="en">' + esc(s.item.en) + '</div>'
        : '<div class="row center"><button class="btn primary" data-act="say" data-say="' + esc(sayOf(s.item)) + '">Play again</button></div>');
    }
    if (done) {
      body += '<div class="verdict ' + (course.result ? 'good' : 'bad') + '">' + (course.result ? 'Correct' : 'Not quite') + '</div>' +
        '<div class="ko long">' + esc(s.item.ko) + '</div>' + romHtml(s.item) +
        (course.result ? '' : '<div class="dim">You wrote: ' + esc(course.input || 'nothing') + '</div>') +
        (s.why ? '<div class="dim">' + esc(s.why) + '</div>' : '') +
        '<div class="row center"><button class="btn small" data-act="say" data-say="' + esc(sayOf(s.item)) + '">Play again</button>' + breakBtn(sayOf(s.item)) + '</div>';
    } else {
      body += '<input type="text" id="winput" class="text" lang="ko" autocomplete="off" spellcheck="false" value="' + esc(course.input) + '">';
      if (state.settings.tiles || s.order) {
        body += '<div class="pick center">' + s.tiles.map(function (t, n) {
          return '<button data-act="tile" data-n="' + n + '"' + (t.used ? ' disabled' : '') + '>' + esc(t.t) + '</button>';
        }).join('') + '</div>';
      }
    }
    return '<div class="card">' + body + '</div>';
  }

  function speakHtml(s) {
    const open = !s.hidden || course.shown;
    let html = '';
    if (s.lines) {
      html += '<div class="panel">' + s.lines.slice(0, s.k).map(lineHtml).join('') +
        '<div class="line"><span class="who">You</span><div class="dim">Your turn</div></div></div>';
    }
    let body;
    if (open) {
      body = (s.hidden ? '' : '<div class="dim">Listen, then say it aloud</div>') +
        '<div class="ko long">' + esc(s.item.ko) + '</div>' + romHtml(s.item) + meansHtml(s.item.en, 'en') +
        '<div class="row center"><button class="btn small" data-act="say" data-say="' + esc(sayOf(s.item)) + '">Listen</button>' + breakBtn(sayOf(s.item)) + '</div>';
    } else {
      body = '<div class="dim">Say this in Korean</div><div class="prompt">' + esc(s.item.en) + '</div>';
    }
    return html + '<div class="card">' + body + recHtml() + hearHtml() + '</div>';
  }

  function resultHtml() {
    const pct = Math.round(100 * course.right / course.total);
    const missed = uniq(course.missed);
    const wb = course.day.type === 'workbook';
    const left = course.wrong.length;
    let text = course.home ? 'Warm-up complete.' : wb ? 'Worksheet complete.' : 'Day complete.';
    if (course.test) text = pct >= 80 ? 'Passed. Well done.' : 'Below the 80 percent pass mark. Look over the phrases below and take it again when you are ready.';
    let fix = '';
    if (left) {
      fix = '<div class="verdict bad">' + left + (left === 1 ? ' question' : ' questions') + ' to put right</div>' +
        '<div>Go back and answer ' + (left === 1 ? 'the one' : 'the ones') + ' you got wrong, now, while the right answers are fresh. Each one comes back until you get it right. Your score above stays as it is.</div>' +
        '<div class="row center"><button class="btn primary" data-act="cfix">Answer ' + (left === 1 ? 'it' : 'them') + ' again</button></div>';
    } else if (course.fix) {
      fix = '<div class="verdict good">Every missed question is now answered correctly.</div>';
    } else if (!wb) {
      fix = '<div class="verdict good">Nothing to put right.</div>';
    }
    return '<div class="card"><div class="ko">' + course.right + ' / ' + course.total + '</div><div class="en">' + pct + '%</div><div class="dim">' + text + '</div>' +
      (daily ? '<div class="dim">Today\'s session: ' + minutes() + ' minutes.</div>' : '') + fix +
      '<div class="row center"><button class="btn' + (left ? '' : ' primary') + '" data-act="cback">' + (course.home ? 'Back to home' : wb ? 'Back to the workbook' : 'Back to course') + '</button>' +
      (course.home ? '<button class="btn" data-act="warm">Again</button>' : wb ? '<button class="btn" data-act="wbook" data-k="' + course.wb + '">Another sheet</button>' : '<button class="btn" data-act="cday" data-n="' + course.n + '">Do it again</button>') + '</div></div>' +
      (course.day.type === 'hangul' && KR.primer[course.day.lesson].letters && course.total && course.right / course.total < 0.8 ? '<div class="panel"><div class="deckhead"><div><b>Lots of guessing?</b><br><span class="dim">Do not repeat the whole day. Learn these letters one at a time in the letter trainer, then move on to the next day: every day starts with a refresher of the last one.</span></div><button class="btn primary" data-act="tstart" data-n="' + course.day.lesson + '">Letter trainer</button></div></div>' : '') +
      (course.day.type === 'hangul' ? paperTip('d:' + course.day.lesson, 'Finish by writing today\'s letters and words by hand, saying each one aloud.') : '') +
      (course.day.type === 'lesson' ? paperTip('l:' + course.day.week + ':' + course.day.lesson, 'Finish by writing today\'s phrases by hand, saying each one aloud.') : '') +
      (course.n >= 0 ? tonightHtml() : '') +
      (missed.length ? '<div class="panel"><h2 style="margin-top:0">Missed this time</h2>' + itemTable(missed) + '</div>' : '');
  }

  function courseHome() {
    const cur = currentDay();
    const done = DAYS.length - (cur < 0 ? 0 : DAYS.filter(function (d) { return !state.course.done[d.id]; }).length);
    let next;
    if (cur < 0) {
      next = '<h2 style="margin-top:0">Course complete</h2><p>You have finished every day. Repeat any day below to keep it fresh.</p>';
    } else {
      next = '<h2 style="margin-top:0">Day ' + (cur + 1) + ': ' + esc(DAYS[cur].title) + '</h2><p>' + KINDS[DAYS[cur].type] + '</p>' +
        '<div class="row"><button class="btn primary" data-act="cday" data-n="' + cur + '">Start day ' + (cur + 1) + '</button>' +
        (DAYS[cur].type === 'hangul' ? '<button class="btn" data-act="hskip">I can already read Hangul, skip this week</button>' : '') + '</div>' +
        '<div class="row" style="margin-top:12px"><span class="dim">Day length</span>' +
        [['long', 'Long'], ['short', 'Short']].map(function (m) {
          return '<button class="btn small' + (state.settings.dayLen === m[0] ? ' on' : '') + '" data-act="dlen" data-v="' + m[0] + '">' + m[1] + '</button>';
        }).join('') + '<span class="dim">' + (state.settings.dayLen === 'short' ? 'Everything new, with fewer practice questions. Good for a tired day.' : 'The full day.') + '</span></div>';
    }
    let list = '';
    DAYS.forEach(function (d, i) {
      if (d.type === 'hangul' && d.lesson === 0) {
        list += '<div class="panel"><h2 style="margin-top:0">First week: reading Hangul</h2><div class="days">';
      } else if (d.type === 'basics' && d.lesson === 0) {
        list += '</div></div><div class="panel"><h2 style="margin-top:0">Before you speak: how Korean works</h2><div class="days">';
      } else if (d.type === 'lesson' && d.lesson === 0) {
        list += (i ? '</div></div>' : '') + '<div class="panel"><h2 style="margin-top:0">Week ' + (d.week + 1) + ': ' + esc(KR.course[d.week].title) + '</h2><div class="days">';
      } else if (d.type === 'mrecap') {
        list += '</div></div><div class="panel"><h2 style="margin-top:0">Month ' + (d.week + 1) / 4 + '</h2><div class="days">';
      }
      const r = state.course.done[d.id];
      const open = r || i === cur;
      list += '<button class="dayrow' + (r ? ' done' : i === cur ? ' now' : '') + '" data-act="cday" data-n="' + i + '"' + (open ? '' : ' disabled') + '>' +
        '<span class="n">Day ' + (i + 1) + '</span><span class="t">' + esc(d.title) + '</span>' +
        '<span class="s">' + (r ? (r.total ? r.score + ' / ' + r.total : 'Skipped') : i === cur ? 'Start' : 'Locked') + '</span></button>';
    });
    list += '</div></div>';
    return '<h1>Conversation course</h1>' +
      '<p class="dim">' + DAYS.length + ' days: a first week learning to read Hangul and why the letters look the way they do, two short days on how Korean sentences work, then two months of basic conversation. Each conversation week has five lessons, a recap day and a test day, and each month ends with a recap and a test. ' +
      'A day takes about 20 to 25 minutes. Add your flashcard reviews and you have your 30 minutes.</p>' +
      '<div class="bar"><i style="width:' + (100 * done / DAYS.length) + '%"></i></div><p class="dim">' + done + ' of ' + DAYS.length + ' days done</p>' +
      '<div class="panel">' + next + '</div>' + list;
  }

  function courseView() {
    if (!course) return courseHome();
    const head = '<h1>' + (course.home ? '' : (course.day.type === 'workbook' ? 'Workbook' : 'Day ' + (course.n + 1)) + ': ') + esc(course.day.title) + '</h1>';
    if (course.finished) return head + resultHtml();
    const s = course.steps[course.i];
    const done = course.result !== null;
    const quit = '<button class="btn small" data-act="cquit">Quit</button>';
    const next = '<button class="btn primary" data-act="cnext">Next <kbd>Enter</kbd></button>';
    let body;
    let buttons;
    if (s.type === 'page') {
      body = s.body();
      buttons = '<button class="btn primary" data-act="cnext">' + s.go + ' <kbd>Enter</kbd></button>';
    } else if (s.type === 'refresh') {
      body = refreshHtml(s);
      buttons = '<button class="btn primary" data-act="cnext">Start the refresher <kbd>Enter</kbd></button>';
    } else if (s.type === 'intro') {
      body = s.basics ? basicsHtml(s.basics) : s.primer ? primerHtml(s) : introHtml(s.lesson);
      buttons = '<button class="btn primary" data-act="cnext">Start practice <kbd>Enter</kbd></button>';
    } else if (s.type === 'recap') {
      body = recapHtml(course.day);
      buttons = '<button class="btn primary" data-act="cnext">Start review practice <kbd>Enter</kbd></button>';
    } else if (s.type === 'mc') {
      body = mcHtml(s, done);
      buttons = done ? next : '';
    } else if (s.type === 'hear') {
      body = hearStepHtml(s);
      buttons = '<button class="btn primary" data-act="cnext">Answer the questions <kbd>Enter</kbd></button>';
    } else if (s.type === 'spot') {
      body = spotHtml(s, done);
      buttons = done ? next : '';
    } else if (s.type === 'short') {
      body = shortHtml(s, done);
      buttons = done ? next : course.pending
        ? '<button class="btn bad" data-act="rate" data-ok="0">Mine was wrong</button><button class="btn good" data-act="rate" data-ok="1">Mine was right</button>'
        : '<button class="btn primary" data-act="wcheck">Check <kbd>Enter</kbd></button><button class="btn" data-act="wclear">Clear</button>';
    } else if (s.type === 'match') {
      body = matchHtml(s);
      buttons = done ? next : '';
    } else if (s.type === 'write') {
      body = writeHtml(s, done);
      buttons = done ? next : '<button class="btn primary" data-act="wcheck">Check <kbd>Enter</kbd></button><button class="btn" data-act="wclear">Clear</button>';
    } else {
      body = speakHtml(s);
      buttons = !s.hidden || course.shown
        ? '<button class="btn bad" data-act="rate" data-ok="0">Needs practice <kbd>1</kbd></button><button class="btn good" data-act="rate" data-ok="1">Sounded right <kbd>2</kbd></button>'
        : '<button class="btn primary" data-act="creveal">Show answer <kbd>Space</kbd></button>';
    }
    return head + '<div class="bar"><i style="width:' + (100 * course.i / course.steps.length) + '%"></i></div>' +
      '<p class="dim">Step ' + (course.i + 1) + ' of ' + course.steps.length + ' · ' + stepLabel(s) + (s.retry ? ' · putting it right' : '') + '</p>' +
      body + '<div class="row center">' + buttons + quit + '</div>';
  }

  function closeLib() {
    clearRec();
    heard = null;
    lib = null;
  }

  function openLib(mode, l, t) {
    const x = KR.library[l].texts[t];
    closeLib();
    lib = { mode: mode, l: l, t: t, text: x, en: false, phase: 'text', i: 0, pick: null, right: 0, shown: false, steps: [] };
    if (mode === 'speaking') {
      x.lines.forEach(function (s) { lib.steps.push({ type: 'shadow', who: s[0], ko: s[1], en: s[2] }); });
      x.ask.forEach(function (q) { lib.steps.push({ type: 'ask', ko: q[0], a: q[1], en: q[2] }); });
      lib.steps.push({ type: 'talk' });
      lib.phase = 'steps';
    }
    view = mode;
    bd = null;
    render();
    window.scrollTo(0, 0);
    libEnter();
  }

  function libEnter() {
    if (lib.phase !== 'steps') return;
    const s = lib.steps[lib.i];
    if (s.type !== 'talk') speak(s.ko);
  }

  function libNext() {
    if (lib.phase === 'done' || (lib.phase === 'quiz' && lib.pick === null)) return;
    clearRec();
    heard = null;
    let finished = false;
    if (lib.phase === 'text') {
      lib.phase = 'quiz';
    } else if (lib.phase === 'quiz') {
      if (lib.i + 1 < lib.text.quiz.length) {
        lib.i++;
        lib.pick = null;
      } else {
        finished = true;
        state.lib.read[lib.text.id] = { score: lib.right, total: lib.text.quiz.length, date: today() };
      }
    } else if (lib.i + 1 < lib.steps.length) {
      lib.i++;
      lib.shown = false;
    } else {
      finished = true;
      state.lib.spoke[lib.text.id] = today();
    }
    if (finished) {
      lib.phase = 'done';
      state.days[today()] = (state.days[today()] || 0) + 1;
      save();
    }
    render();
    window.scrollTo(0, 0);
    libEnter();
  }

  function libPick(n) {
    const q = lib.text.quiz[lib.i];
    if (lib.pick !== null || q[1][n] === undefined) return;
    lib.pick = n;
    if (n === q[2]) lib.right++;
    render();
  }

  function libShow() {
    lib.shown = true;
    speak(lib.steps[lib.i].a);
    render();
  }

  function libHome(mode) {
    const reading = mode === 'reading';
    const done = reading ? state.lib.read : state.lib.spoke;
    let total = 0;
    let n = 0;
    const list = KR.library.map(function (lv, l) {
      return '<div class="panel"><h2 style="margin-top:0">' + esc(lv.title) + '</h2><p class="dim">' + esc(lv.when + '. ' + (reading ? lv.read : lv.speak)) + '</p><div class="days">' +
        lv.texts.map(function (x, t) {
          const r = done[x.id];
          total++;
          if (r) n++;
          return '<button class="dayrow' + (r ? ' done' : '') + '" data-act="lopen" data-m="' + mode + '" data-l="' + l + '" data-t="' + t + '">' +
            '<span class="n wide">' + esc(x.kind) + '</span><span class="t"><span class="ko">' + esc(x.ko) + '</span> <span class="dim">' + esc(x.title) + '</span></span>' +
            '<span class="s">' + (r ? (reading ? r.score + ' / ' + r.total : 'Done') : (reading ? 'Read' : 'Speak')) + '</span></button>';
        }).join('') + '</div></div>';
    }).join('');
    const intro = reading
      ? 'A ladder of texts that climbs from first sentences to children\'s stories, comic scenes, everyday texts, culture notes and history notes. Aim for one text a week, on a recap day or at the weekend. Read it in Korean first, listen to it, then check the English and answer the questions. Every text is open, and the months show when it should feel comfortable.'
      : 'The same texts, used for speaking. Each one has three stages: shadow every sentence, answer questions aloud in Korean, then speak freely on a prompt. The prompts grow from talking about yourself to retelling stories, explaining how to do something and summarising history. Do the speaking a day or two after you read the text.';
    return '<h1>' + (reading ? 'Reading' : 'Speaking') + '</h1><p class="dim">' + intro + '</p>' +
      '<div class="bar"><i style="width:' + (100 * n / total) + '%"></i></div><p class="dim">' + n + ' of ' + total + ' texts done</p>' + list;
  }

  function libHead() {
    return '<h1 class="ko">' + esc(lib.text.ko) + '</h1><p class="dim">' + esc(lib.text.title + ' · ' + lib.text.kind) + '</p>';
  }

  function libLine(s) {
    return '<div class="line" data-act="say" data-say="' + esc(s[1]) + '">' + (s[0] ? '<span class="who wide">' + esc(s[0]) + '</span>' : '') +
      '<div><div class="ko">' + esc(s[1]) + '</div>' + (lib.en ? '<div class="dim">' + esc(s[2]) + '</div>' : '') + '</div>' +
      '<span class="end">' + breakBtn(s[1]) + '</span></div>';
  }

  function readingView() {
    if (!lib) return libHome('reading');
    const x = lib.text;
    const back = '<button class="btn small" data-act="lquit">Back to the list</button>';
    if (lib.phase === 'text') {
      const words = x.words.map(function (w) { return { ko: w[0], rom: w[1], en: w[2] }; });
      return libHead() + '<div class="panel"><p class="dim" style="margin:0">' + esc(x.note) + '</p></div>' +
        '<div class="panel"><div class="deckhead"><h2 style="margin:0">Text</h2><span class="row"><button class="btn small" data-act="lplay">Play all</button>' +
        '<button class="btn small" data-act="len">' + (lib.en ? 'Hide English' : 'Show English') + '</button></span></div>' +
        '<p class="dim">Read it through in Korean first. Click a sentence to hear it. Only then check the English.</p>' + x.lines.map(libLine).join('') + '</div>' +
        '<div class="panel"><h2 style="margin-top:0">Words</h2>' + itemTable(words) + '</div>' +
        '<div class="row center"><button class="btn primary" data-act="lnext">Check understanding <kbd>Enter</kbd></button>' + back + '</div>';
    }
    if (lib.phase === 'done') {
      return libHead() + '<div class="card"><div class="ko">' + lib.right + ' / ' + x.quiz.length + '</div><div class="dim">Text read. Come back in a day or two and practise speaking it.</div>' +
        '<div class="row center"><button class="btn primary" data-act="lquit">Back to the list</button>' +
        '<button class="btn" data-act="lopen" data-m="speaking" data-l="' + lib.l + '" data-t="' + lib.t + '">Practise speaking this text</button>' +
        '<button class="btn" data-act="lopen" data-m="reading" data-l="' + lib.l + '" data-t="' + lib.t + '">Read it again</button></div></div>';
    }
    const q = x.quiz[lib.i];
    const done = lib.pick !== null;
    const opts = q[1].map(function (o, n) {
      let cls = 'opt';
      if (done && n === q[2]) cls += ' right';
      else if (done && n === lib.pick) cls += ' wrong';
      return '<button class="' + cls + '" data-act="lpick" data-n="' + n + '"' + (done ? ' disabled' : '') + '>' + esc(o) + '</button>';
    }).join('');
    return libHead() + '<div class="bar"><i style="width:' + (100 * lib.i / x.quiz.length) + '%"></i></div>' +
      '<p class="dim">Question ' + (lib.i + 1) + ' of ' + x.quiz.length + '</p>' +
      '<div class="card" style="min-height:180px"><div class="prompt">' + esc(q[0]) + '</div></div><div class="opts">' + opts + '</div>' +
      '<div class="row center">' + (done ? '<button class="btn primary" data-act="lnext">Next <kbd>Enter</kbd></button>' : '') + back + '</div>';
  }

  function speakingView() {
    if (!lib) return libHome('speaking');
    const x = lib.text;
    const back = '<button class="btn small" data-act="lquit">Back to the list</button>';
    if (lib.phase === 'done') {
      return libHead() + '<div class="card"><div class="en">Speaking practice done.</div><div class="dim">Repeat it in a few days. It gets smoother every time.</div>' +
        '<div class="row center"><button class="btn primary" data-act="lquit">Back to the list</button>' +
        '<button class="btn" data-act="lopen" data-m="speaking" data-l="' + lib.l + '" data-t="' + lib.t + '">Do it again</button></div></div>';
    }
    const s = lib.steps[lib.i];
    const listen = function (ko) { return '<button class="btn small" data-act="say" data-say="' + esc(ko) + '">Listen</button>'; };
    let label;
    let body;
    let buttons = '<button class="btn primary" data-act="lnext">Next <kbd>Enter</kbd></button>';
    if (s.type === 'shadow') {
      label = 'Shadowing';
      body = '<div class="dim">Listen, then say it aloud. Copy the rhythm as well as the sounds.</div>' + (s.who ? '<div class="dim">' + esc(s.who) + '</div>' : '') +
        '<div class="ko long">' + esc(s.ko) + '</div><div class="en">' + esc(s.en) + '</div>' +
        '<div class="row center">' + listen(s.ko) + breakBtn(s.ko) + '</div>' + recHtml() + hearHtml();
    } else if (s.type === 'ask') {
      label = 'Answer aloud';
      body = '<div class="dim">Answer aloud in Korean with a full sentence</div><div class="ko long">' + esc(s.ko) + '</div><div class="dim">' + esc(s.en) + '</div>' +
        '<div class="row center">' + listen(s.ko) + '</div>' +
        (lib.shown ? '<div class="dim">One good answer</div><div class="ko long">' + esc(s.a) + '</div><div class="row center">' + listen(s.a) + breakBtn(s.a) + '</div>' : '') + recHtml();
      if (!lib.shown) buttons = '<button class="btn primary" data-act="lshow">Show a model answer <kbd>Space</kbd></button>' + buttons.replace(' primary', '');
    } else {
      label = 'Free speaking';
      body = '<div class="en">' + esc(x.talk) + '</div><div class="dim">Sentence starters</div>' +
        x.starters.map(function (p) { return '<div class="starter">' + esc(p[0]) + '<span class="dim">' + esc(p[1]) + '</span></div>'; }).join('') +
        '<div class="dim">Record yourself and listen back. It does not need to be perfect. Keep talking even when you get stuck.</div>' + recHtml();
      buttons = '<button class="btn primary" data-act="lnext">Finish <kbd>Enter</kbd></button>';
    }
    return libHead() + '<div class="bar"><i style="width:' + (100 * lib.i / lib.steps.length) + '%"></i></div>' +
      '<p class="dim">Step ' + (lib.i + 1) + ' of ' + lib.steps.length + ' · ' + label + '</p>' +
      '<div class="card">' + body + '</div><div class="row center">' + buttons + back + '</div>';
  }

  function audioParts(text, out) {
    text.replace(/\s*\/\s*/g, ', or ').split(/([가-힣ㄱ-ㅣ][가-힣ㄱ-ㅣ ,]*[가-힣ㄱ-ㅣ]|[가-힣ㄱ-ㅣ])/).forEach(function (part, n) {
      const t = part.replace(/^[\s,.:;]+/, '').trim();
      if (!t || !/[A-Za-z가-힣ㄱ-ㅣ]/.test(t)) return;
      if (n % 2) out.push({ t: 'ko', text: t, show: t });
      else t.split(/(?<=[.?!])\s+/).forEach(function (x) { if (/[A-Za-z]/.test(x)) out.push({ t: 'en', text: x }); });
    });
  }

  function audioGap(ko) {
    return 1600 + 420 * ko.replace(/[^가-힣]/g, '').length;
  }

  function lessonAudio(wi, li) {
    const l = KR.course[wi].lessons[li];
    const out = [];
    function en(text) { out.push({ t: 'en', text: text }); }
    function ko(text, mean, slow) { out.push({ t: 'ko', text: text, show: text, en: mean, rate: slow ? 0.7 : 0 }); }
    function gap(text, extra) { out.push({ t: 'gap', ms: audioGap(text) + (extra || 0) }); }
    function head(text) { out.push({ t: 'en', text: text, head: true }); }
    head('Week ' + (wi + 1) + ', lesson ' + (li + 1) + '. ' + l.title + '.');
    audioParts(l.goal, out);
    audioParts(l.note, out);
    head('First, the new words. You will hear the meaning, then the Korean twice. Say it aloud in each pause.');
    l.words.forEach(function (w) {
      audioParts(w[2] + '.', out);
      ko(w[0], w[2], true);
      gap(w[0]);
      ko(w[0], w[2]);
      gap(w[0]);
    });
    head('Now the conversation. Just listen.');
    l.lines.forEach(function (x) {
      ko(x[1], x[3]);
      out.push({ t: 'gap', ms: 500 });
    });
    head('Now one line at a time. You will hear the meaning, then the Korean slowly, then at normal speed. Repeat it aloud in each pause.');
    l.lines.forEach(function (x) {
      audioParts(x[3], out);
      ko(x[1], x[3], true);
      gap(x[1]);
      ko(x[1], x[3]);
      gap(x[1]);
    });
    head('Now it is your turn. You are the second speaker. When you hear, your line, say it in Korean before the answer comes.');
    l.lines.forEach(function (x) {
      if (x[0] === 'B') {
        audioParts('Your line. ' + x[3], out);
        gap(x[1], 1500);
      }
      ko(x[1], x[3]);
      out.push({ t: 'gap', ms: 700 });
    });
    head('Last, the words again. Say the Korean before you hear it.');
    l.words.forEach(function (w) {
      audioParts('How do you say, ' + w[2] + '?', out);
      gap(w[0], 1200);
      ko(w[0], w[2]);
      out.push({ t: 'gap', ms: 700 });
    });
    head('That is the end of this lesson. Well done.');
    return { title: 'Week ' + (wi + 1) + ', lesson ' + (li + 1) + ': ' + l.title, items: out };
  }

  function storyAudio(x) {
    const out = [];
    function ko(text, mean, slow) { out.push({ t: 'ko', text: text, show: text, en: mean, rate: slow ? 0.7 : 0 }); }
    out.push({ t: 'en', text: x.title + '.', head: true });
    if (x.note) audioParts(x.note, out);
    out.push({ t: 'en', text: 'Listen to the whole text first. Do not worry if you miss parts.', head: true });
    x.lines.forEach(function (ln) {
      ko(ln[1], ln[2]);
      out.push({ t: 'gap', ms: 600 });
    });
    out.push({ t: 'en', text: 'Now one sentence at a time. You will hear the Korean slowly, then the meaning, then the Korean again. Repeat it aloud in the pause.', head: true });
    x.lines.forEach(function (ln) {
      ko(ln[1], ln[2], true);
      audioParts(ln[2], out);
      ko(ln[1], ln[2]);
      out.push({ t: 'gap', ms: audioGap(ln[1]) });
    });
    out.push({ t: 'en', text: 'Now the whole text once more. See how much you understand this time.', head: true });
    x.lines.forEach(function (ln) {
      ko(ln[1], ln[2]);
      out.push({ t: 'gap', ms: 600 });
    });
    out.push({ t: 'en', text: 'That is the end. Well done.', head: true });
    return { title: x.title, items: out };
  }

  function audioBuild(key) {
    const k = key.split(':');
    const a = k[0] === 'c' ? lessonAudio(Number(k[1]), Number(k[2])) : storyAudio(libTexts().filter(function (x) { return x.id === k[1]; })[0]);
    a.key = key;
    a.i = 0;
    a.playing = false;
    a.done = false;
    return a;
  }

  function audioNextKey(key) {
    const k = key.split(':');
    if (k[0] !== 'c') return null;
    const w = Number(k[1]);
    const l = Number(k[2]);
    if (l + 1 < KR.course[w].lessons.length) return 'c:' + w + ':' + (l + 1);
    return w + 1 < KR.course.length ? 'c:' + (w + 1) + ':0' : null;
  }

  function audioVoice() {
    const list = 'speechSynthesis' in window ? speechSynthesis.getVoices() : [];
    const en = list.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf('en') === 0; });
    return en.find(function (v) { return /en-GB/i.test(v.lang) && /natural|google/i.test(v.name); }) || en.find(function (v) { return /en-GB/i.test(v.lang); }) || en[0] || null;
  }

  function audioAwake(on) {
    try {
      if (on && navigator.wakeLock && !wake) navigator.wakeLock.request('screen').then(function (w) { wake = w; }).catch(function () {});
      if (!on && wake) { wake.release(); wake = null; }
    } catch (e) {}
  }

  function audioStep() {
    clearTimeout(audioTimer);
    if (!audio || !audio.playing) return;
    const run = ++audioRun;
    function next() {
      if (run !== audioRun || !audio || !audio.playing) return;
      audio.i++;
      if (audio.i >= audio.items.length) {
        const nk = audio.auto === false ? null : audioNextKey(audio.key);
        if (nk) {
          const auto = audio.auto;
          audio = audioBuild(nk);
          audio.auto = auto;
          audio.playing = true;
        } else {
          audio.i = audio.items.length - 1;
          audio.playing = false;
          audio.done = true;
          audioAwake(false);
        }
      }
      if (view === 'listen') render();
      audioStep();
    }
    const it = audio.items[audio.i];
    if (it.t === 'gap' || !('speechSynthesis' in window)) {
      audioTimer = setTimeout(next, it.t === 'gap' ? it.ms : 1500);
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(it.text);
    if (it.t === 'ko') {
      u.lang = 'ko-KR';
      if (voice) u.voice = voice;
      u.rate = it.rate || state.settings.rate;
    } else {
      const v = audioVoice();
      u.lang = v ? v.lang : 'en-GB';
      if (v) u.voice = v;
      u.rate = 1;
    }
    u.onend = function () { audioTimer = setTimeout(next, 250); };
    u.onerror = function () { audioTimer = setTimeout(next, 250); };
    speechSynthesis.speak(u);
  }

  function audioPlay() {
    if (!audio) return;
    if (audio.done) { audio.i = 0; audio.done = false; }
    audio.playing = true;
    audioAwake(true);
    render();
    audioStep();
  }

  function audioPause() {
    if (!audio) return;
    audio.playing = false;
    audioRun++;
    clearTimeout(audioTimer);
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    audioAwake(false);
  }

  function audioJump(n) {
    if (!audio) return;
    let i = audio.i;
    if (n > 0) {
      i++;
      while (i < audio.items.length - 1 && !audio.items[i].head) i++;
    } else {
      i--;
      while (i > 0 && !audio.items[i].head) i--;
    }
    audio.i = Math.max(0, Math.min(audio.items.length - 1, i));
    audio.done = false;
    audioRun++;
    clearTimeout(audioTimer);
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    render();
    audioStep();
  }

  function audioMinutes(a) {
    const ms = a.items.reduce(function (t, it) { return t + (it.t === 'gap' ? it.ms : it.t === 'ko' ? 900 + 330 * it.text.length / (it.rate ? 0.7 : 1) : 400 + 62 * it.text.length); }, 0);
    return Math.max(1, Math.round(ms / 60000));
  }

  function listenView() {
    if (audio) {
      const it = audio.items[audio.i];
      let last = it;
      for (let n = audio.i; n >= 0 && last.t === 'gap'; n--) last = audio.items[n];
      const body = it.t === 'gap' && last.t === 'ko'
        ? '<div class="dim">Your turn. Say it aloud.</div><div class="' + koClass(last.show) + '">' + esc(last.show) + '</div>' + sayHtml(last.show, romOf(last.show.replace(/[^가-힣 ]/g, ' ').replace(/ +/g, ' ').trim())) + (last.en ? meansHtml(last.en, 'en') : '')
        : last.t === 'ko'
          ? '<div class="' + koClass(last.show) + '">' + esc(last.show) + '</div>' + sayHtml(last.show, romOf(last.show.replace(/[^가-힣 ]/g, ' ').replace(/ +/g, ' ').trim())) + (last.en ? meansHtml(last.en, 'en') : '')
          : '<div class="en">' + esc(last.text || '') + '</div>';
      const pct = Math.round(100 * (audio.i + 1) / audio.items.length);
      return '<h1>' + esc(audio.title) + '</h1><div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<p class="dim">' + (audio.done ? 'Finished' : audio.playing ? 'Playing' : 'Paused') + ' · about ' + audioMinutes(audio) + ' minutes</p>' +
        '<div class="card">' + body + '</div>' +
        '<div class="row center"><button class="btn" data-act="ajump" data-n="-1">Back a section</button>' +
        '<button class="btn primary" data-act="' + (audio.playing ? 'apause' : 'aplay') + '">' + (audio.playing ? 'Pause' : audio.done ? 'Play again' : 'Play') + '</button>' +
        '<button class="btn" data-act="ajump" data-n="1">Skip a section</button></div>' +
        '<div class="row center"><button class="btn small" data-act="aauto">' + (audio.key[0] === 'c' ? 'Carry on to the next lesson: ' + (audio.auto === false ? 'off' : 'on') : 'Stops at the end') + '</button>' +
        '<button class="btn small" data-act="aclose">All audio lessons</button></div>' +
        '<p class="dim">Keep this page open and the screen on while you listen. Most phones stop the voice when the screen locks.</p>';
    }
    const months = [];
    KR.course.forEach(function (w, wi) {
      const m = Math.floor(wi / 4);
      if (!months[m]) months[m] = '';
      months[m] += '<h3>Week ' + (wi + 1) + ': ' + esc(w.title) + '</h3><div class="days">' + w.lessons.map(function (l, li) {
        return '<button class="dayrow" data-act="aopen" data-k="c:' + wi + ':' + li + '"><span class="n">' + (li + 1) + '</span><span class="t">' + esc(l.title) + '</span><span class="s">Listen</span></button>';
      }).join('') + '</div>';
    });
    const next = DAYS.filter(function (d) { return d.type === 'lesson' && !state.course.done[d.id]; })[0];
    const stories = KR.library.map(function (lv) {
      return '<h3>' + esc(lv.title) + '</h3><div class="days">' + lv.texts.map(function (x) {
        return '<button class="dayrow" data-act="aopen" data-k="s:' + x.id + '"><span class="t">' + esc(x.title) + '</span><span class="s">Listen</span></button>';
      }).join('') + '</div>';
    }).join('');
    return '<h1>Listening</h1><p class="dim">Audio lessons you can follow with your eyes closed. A voice explains each lesson in English, says the Korean, and leaves pauses for you to repeat and answer aloud. Good for a walk, the dishes or the bus.</p>' +
      (next ? '<div class="panel"><div class="deckhead"><div><b>Your next lesson</b><br><span class="dim">Week ' + (next.week + 1) + ', lesson ' + (next.lesson + 1) + ': ' + esc(next.title) + '</span></div>' +
        '<button class="btn primary" data-act="aopen" data-k="c:' + next.week + ':' + next.lesson + '">Listen</button></div></div>' : '') +
      months.map(function (html, m) { return '<details class="panel fold"' + (next && Math.floor(next.week / 4) === m ? ' open' : '') + '><summary>Month ' + (m + 1) + ' lessons</summary>' + html + '</details>'; }).join('') +
      '<details class="panel fold"><summary>Stories and texts</summary><p class="dim">The reading texts, read aloud whole, then sentence by sentence with the meaning, then whole again.</p>' + stories + '</details>';
  }

  function wordsView() {
    const rom = romOn();
    return '<h1>Words</h1><p class="dim">Click a word to hear it. Untick a deck to leave it out of flashcards and quizzes.</p>' + DECKS.map(function (d) {
      const rows = ALL.filter(function (c) { return c.deck === d.id && unlockedCard(c); }).map(function (c) {
        const s = state.cards[c.id];
        const lv = !s ? 'New' : s.box === 0 ? 'Learning' : 'Level ' + s.box;
        return '<tr class="word" data-act="say" data-say="' + esc(c.ko) + '"><td class="ko">' + esc(c.ko) + '</td>' +
          (rom ? '<td class="dim">' + sayText(c.ko, c.rom) + '</td>' : '') + '<td>' + esc(c.en) + '</td><td class="lv">' + lv + '</td><td class="lv">' + breakBtn(c.ko) + '</td></tr>';
      }).join('');
      return '<div class="panel"><div class="deckhead"><h2 style="margin:0">' + esc(d.name) + '</h2>' +
        '<label class="check"><input type="checkbox" data-set="deck" data-id="' + d.id + '"' + (deckOn(d.id) ? ' checked' : '') + '> Study this deck</label></div>' +
        (rows ? '<table>' + tableHead(rom, 2) + rows + '</table>' : '<p class="dim">Finish a course lesson and its phrases appear here and in your flashcards.</p>') + '</div>';
    }).join('');
  }

  function settingsView() {
    const voiceText = !('speechSynthesis' in window) ? 'Speech is not supported in this browser' : voice ? voice.name : voicesLoaded ? 'No Korean voice found' : 'Checking';
    return '<h1>Settings</h1><div class="panel">' +
      '<div class="field"><span>Appearance<br><span class="dim">System follows the light or dark setting of your device.</span></span><select data-set="theme">' +
      [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].map(function (m) {
        return '<option value="' + m[0] + '"' + (state.settings.theme === m[0] ? ' selected' : '') + '>' + m[1] + '</option>';
      }).join('') + '</select></div>' +
      '<div class="field"><span>Day length<br><span class="dim">Long is the full day. Short keeps every new letter and phrase but asks fewer practice questions: about a third fewer on letter days and about half on conversation days.</span></span><select data-set="dayLen">' +
      [['long', 'Long'], ['short', 'Short']].map(function (m) {
        return '<option value="' + m[0] + '"' + (state.settings.dayLen === m[0] ? ' selected' : '') + '>' + m[1] + '</option>';
      }).join('') + '</select></div>' +
      '<div class="field"><span>New words per day</span><input type="number" min="0" max="50" data-set="newPerDay" value="' + state.settings.newPerDay + '"></div>' +
      '<div class="field"><span>Romanization<br><span class="dim">Automatic hides it once you pass the week 1 test. You can still reveal it on any card.</span></span><select data-set="romMode">' +
      [['auto', 'Automatic'], ['always', 'Always show'], ['never', 'Always hide']].map(function (m) {
        return '<option value="' + m[0] + '"' + (state.settings.romMode === m[0] ? ' selected' : '') + '>' + m[1] + '</option>';
      }).join('') + '</select></div>' +
      '<div class="field"><span>Check my speech<br><span class="dim">Adds a button to speaking steps that shows what Chrome heard. Needs the internet, and Chrome sends your voice to Google to turn it into text.</span></span><input type="checkbox" data-set="hear"' + (state.settings.hear ? ' checked' : '') + '></div>' +
      '<div class="field"><span>Word tiles in writing exercises<br><span class="dim">Turn this off to type everything with a Korean keyboard.</span></span><input type="checkbox" data-set="tiles"' + (state.settings.tiles ? ' checked' : '') + '></div>' +
      '<div class="field"><span>Speech speed</span><input type="range" min="0.5" max="1.2" step="0.1" data-set="rate" value="' + state.settings.rate + '"></div>' +
      '<div class="field"><span>Voice</span><span class="row"><span class="dim">' + esc(voiceText) + '</span><button class="btn small" data-act="say" data-say="안녕하세요">Test</button></span></div>' +
      '</div><div class="panel">' +
      '<div class="field"><span>Backup<br><span class="dim">Progress is stored in this browser. Save a backup file now and then.</span></span>' +
      '<span class="row"><button class="btn small" data-act="export">Save backup</button><button class="btn small" data-act="import">Load backup</button></span></div>' +
      '<div class="field"><span>Reset all progress</span><button class="btn small bad" data-act="reset">' + (resetArmed ? 'Click again to confirm' : 'Reset') + '</button></div>' +
      '</div><div class="panel">' +
      '<div class="field"><span>Privacy<br><span class="dim">Your progress stays in this browser. It is not sent to a server.</span></span><a class="btn small" href="privacy.html">Privacy policy</a></div>' +
      (adsMode() === 'off' ? '' : '<div class="field"><span>Advertising cookies<br><span class="dim">' + (consent() === 'yes' ? 'Accepted' : consent() === 'no' ? 'Rejected' : 'Not chosen yet') + '</span></span><button class="btn small" data-act="consent" data-v="">Change</button></div>') +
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

  if (window.addEventListener) window.addEventListener('popstate', function (e) {
    const d = e.state && e.state.d ? e.state.d : 0;
    if (d < trail.length) goBack(d);
  });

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
      case 'say': speak(d.say, false, d.r ? Number(d.r) : undefined); break;
      case 'bd': openBreakdown(d.say); break;
      case 'bdclose':
        bd = null;
        render();
        break;
      case 'bdpick':
        bd.pick = Number(d.n);
        render();
        speak(bd.flat[bd.pick].ch, false, 0.7);
        break;
      case 'bdslow': speak(bd.text, false, 0.5); break;
      case 'bdsyl':
        bd.flat.forEach(function (x, n) { speak(x.ch, n > 0, 0.7); });
        break;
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
        if (quiz.drill) soundDrill(); else if (quiz.back === 'hangul') hangulQuiz(quiz.g); else vocabQuiz();
        break;
      case 'qexit':
        quiz = null;
        go(d.back);
        break;
      case 'today': startToday(); break;
      case 'drill': soundDrill(); break;
      case 'peek':
        romPeek = true;
        render();
        break;
      case 'hear': hearMe(); break;
      case 'hskip':
        DAYS.forEach(function (x) {
          if (x.type === 'hangul' && !state.course.done[x.id]) state.course.done[x.id] = { score: 0, total: 0, date: today() };
        });
        save();
        render();
        break;
      case 'cday': startDay(Number(d.n)); break;
      case 'cnext': advance(); break;
      case 'cfix': fixMistakes(); break;
      case 'warm': startWarm(); break;
      case 'gscope':
        gameAll = d.v === '1';
        render();
        break;
      case 'gstart': startGame(d.k); break;
      case 'gpick': gamePick(Number(d.n)); break;
      case 'gnext': gameStep(); break;
      case 'gquit': gameQuit(); break;
      case 'gmenu':
        game = null;
        render();
        window.scrollTo(0, 0);
        break;
      case 'pcard': pairPick(Number(d.n)); break;
      case 'tstart': startTrain(Number(d.n)); break;
      case 'tpick': trainPick(Number(d.n)); break;
      case 'tnext':
        if (game && game.train && (game.intro || game.pick !== null)) trainNext();
        break;
      case 'dlen':
        state.settings.dayLen = d.v;
        save();
        render();
        break;
      case 'cplay':
        course.steps[course.i].lesson.lines.forEach(function (x, i) { speak(x[1], i > 0); });
        break;
      case 'cpick': pickOpt(course.steps[course.i].opts[Number(d.n)]); break;
      case 'tile': {
        const s = course.steps[course.i];
        const t = s.tiles[Number(d.n)];
        const inp = document.getElementById('winput');
        if (inp) course.input = inp.value;
        t.used = true;
        course.input += (course.input && s.join ? ' ' : '') + t.t;
        render();
        break;
      }
      case 'wclear':
        course.input = '';
        course.steps[course.i].tiles.forEach(function (t) { t.used = false; });
        render();
        break;
      case 'wcheck': checkWrite(); break;
      case 'creveal': reveal(); break;
      case 'rate': rate(d.ok === '1'); break;
      case 'rec': toggleRec(); break;
      case 'recplay': new Audio(recUrl).play(); break;
      case 'cquit':
      case 'cback':
        if (d.act === 'cback') daily = null;
        clearRec();
        d.back = course && course.home ? 'home' : course && course.day.type === 'workbook' ? 'workbook' : 'course';
        course = null;
        go(d.back);
        break;
      case 'lopen': openLib(d.m, Number(d.l), Number(d.t)); break;
      case 'lquit':
        closeLib();
        render();
        window.scrollTo(0, 0);
        break;
      case 'lnext': libNext(); break;
      case 'lplay':
        lib.text.lines.forEach(function (x, i) { speak(x[1], i > 0); });
        break;
      case 'len':
        lib.en = !lib.en;
        render();
        break;
      case 'lpick': libPick(Number(d.n)); break;
      case 'lshow': libShow(); break;
      case 'gtab':
        guideTab = Number(d.n);
        render();
        window.scrollTo(0, 0);
        break;
      case 'theme':
        state.settings.theme = isDark() ? 'light' : 'dark';
        save();
        render();
        break;
      case 'wbook': startWorkbook(d.k); break;
      case 'spot': spotPick(Number(d.n)); break;
      case 'hplay':
        course.steps[course.i].text.lines.forEach(function (x, i) { speak(x[1], i > 0, d.r ? Number(d.r) : undefined); });
        break;
      case 'ml': matchPick('l', Number(d.n)); break;
      case 'mr': matchPick('r', Number(d.n)); break;
      case 'consent': setConsent(d.v); break;
      case 'psheet':
        if (course && course.finished) course = null;
        go('print', d.k || null);
        break;
      case 'print': window.print(); break;
      case 'aopen':
        audioPause();
        audio = audioBuild(d.k);
        audioPlay();
        window.scrollTo(0, 0);
        break;
      case 'aplay': audioPlay(); break;
      case 'apause':
        audioPause();
        render();
        break;
      case 'ajump': audioJump(Number(d.n)); break;
      case 'aauto':
        if (audio.key[0] === 'c') audio.auto = audio.auto === false;
        render();
        break;
      case 'aclose':
        audioPause();
        audio = null;
        render();
        break;
      case 'back':
        if (window.history && history.state && history.state.d === trail.length) history.back();
        else goBack();
        break;
      case 'hwopen':
        hwUnit = Number(d.n);
        render();
        window.scrollTo(0, 0);
        break;
      case 'hwback':
        hwUnit = null;
        render();
        window.scrollTo(0, 0);
        break;
      case 'hwmark': hwMark(); break;
      case 'hwedit':
        hwState(hwUnit).marked = null;
        save();
        render();
        break;
      case 'export': exportBackup(); break;
      case 'import': document.getElementById('importFile').click(); break;
      case 'reset':
        if (resetArmed) {
          localStorage.removeItem(KEY);
          state = load();
          session = null;
          quiz = null;
          game = null;
          clearRec();
          course = null;
          lib = null;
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
    if (el.dataset.hw && hwUnit !== null) {
      hwState(hwUnit).ans[el.dataset.hw] = el.value;
      save();
      return;
    }
    const k = el.dataset.set;
    if (!k) return;
    if (k === 'qdeck') { quizDeck = el.value; return; }
    if (k === 'deck') state.settings.decks[el.dataset.id] = el.checked;
    if (k === 'romMode') state.settings.romMode = el.value;
    if (k === 'hear') state.settings.hear = el.checked;
    if (k === 'theme') {
      state.settings.theme = el.value;
      applyTheme();
    }
    if (k === 'tiles') state.settings.tiles = el.checked;
    if (k === 'dayLen') state.settings.dayLen = el.value;
    if (k === 'rate') state.settings.rate = Number(el.value);
    if (k === 'newPerDay') state.settings.newPerDay = Math.max(0, Math.min(50, Math.floor(Number(el.value) || 0)));
    save();
  });

  document.addEventListener('input', function (e) {
    if (e.target.id === 'winput' && course) course.input = e.target.value;
  });

  document.addEventListener('keydown', function (e) {
    if (bd) {
      if (e.key === 'Escape') {
        bd = null;
        render();
      }
      return;
    }
    if (e.target.id === 'winput') {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        checkWrite();
      }
      return;
    }
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (view === 'course' && course && !course.finished) {
      const s = course.steps[course.i];
      const done = course.result !== null;
      if (s.type === 'mc' && !done && ['1', '2', '3', '4'].indexOf(e.key) >= 0) {
        pickOpt(s.opts[Number(e.key) - 1]);
      } else if (s.type === 'speak' && s.hidden && !course.shown) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          reveal();
        }
      } else if (s.type === 'speak') {
        if (e.key === '1' || e.key === '2') rate(e.key === '2');
      } else if (e.key === 'Enter' && (done || s.type === 'intro' || s.type === 'page' || s.type === 'refresh' || s.type === 'recap' || s.type === 'hear')) {
        e.preventDefault();
        advance();
      }
      return;
    }
    if ((view === 'reading' || view === 'speaking') && lib) {
      if (lib.phase === 'quiz' && lib.pick === null) {
        if (['1', '2', '3', '4'].indexOf(e.key) >= 0) libPick(Number(e.key) - 1);
      } else if (lib.phase === 'steps' && lib.steps[lib.i].type === 'ask' && !lib.shown && e.key === ' ') {
        e.preventDefault();
        libShow();
      } else if (e.key === 'Enter' && lib.phase !== 'done') {
        e.preventDefault();
        libNext();
      }
      return;
    }
    if (view === 'games' && game && game.train) {
      if (!game.over && !game.intro && game.pick === null && /^[1-4]$/.test(e.key)) {
        trainPick(Number(e.key) - 1);
      } else if (!game.over && (game.intro || game.pick !== null) && e.key === 'Enter') {
        e.preventDefault();
        trainNext();
      }
      return;
    }
    if (view === 'games' && game && !game.cards && !game.over) {
      if (game.pick === null && /^[1-8]$/.test(e.key)) {
        gamePick(Number(e.key) - 1);
      } else if (game.pick !== null && e.key === 'Enter') {
        e.preventDefault();
        gameStep();
      }
      return;
    }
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

  setInterval(function () {
    const t = document.querySelector('.timer');
    if (t && daily) t.textContent = 'Today: ' + minutes() + ' min';
  }, 30000);

  render();
})();
