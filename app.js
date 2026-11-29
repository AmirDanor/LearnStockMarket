/* App logic: routing, i18n, quizzes, widgets */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  let lang = store.get('mk_lang', (navigator.language || '').toLowerCase().indexOf('he') === 0 ? 'he' : 'en');
  let theme = store.get('mk_theme', (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light');
  let prog = store.get('mk_prog', { done: {}, check: {}, best: 0 });
  const li = () => (lang === 'he' ? 0 : 1);
  const L = (x) => x[li()];
  const t = (he, en) => (lang === 'he' ? he : en);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (n, d = 0) => Number(n).toLocaleString(lang === 'he' ? 'he-IL' : 'en-US', { maximumFractionDigits: d, minimumFractionDigits: d });
  const saveProg = () => store.set('mk_prog', prog);
  const doneCount = () => CHAPTERS.filter((c) => prog.done[c.id]).length;
  const view = $('#view');

  /* ---------- UI strings ---------- */
  const S = {
    brand: [`שוק ההון מאפס למאה`, `Stock Market 0→100`],
    home: [`בית`, `Home`], chapters: [`פרקים`, `Chapters`], extras: [`כלים ולמידה`, `Tools & Learning`],
    tools: [`ארגז כלים`, `Toolbox`], glossary: [`מילון מושגים`, `Glossary`], exam: [`מבחן סיכום`, `Final Exam`],
    heroT: [`שוק ההון – מאפס למאה`, `The Stock Market – From 0 to 100`],
    heroP: [`מדריך פשוט, ויזואלי ומעשי: מהמושגים הראשונים ועד פתיחת חשבון והשקעה בביטחון. עם תרגולים, מחשבונים ומבחן סיכום.`,
            `A simple, visual, practical guide: from the first terms to opening an account and investing with confidence. With exercises, calculators and a final exam.`],
    start: [`התחילו ללמוד ←`, `Start learning →`], cont: [`המשיכו מהפרק הבא ←`, `Continue where you left →`],
    yourProg: [`ההתקדמות שלך`, `Your progress`], of: [`מתוך`, `of`], chDone: [`פרקים הושלמו`, `chapters completed`],
    s1: [`פרקים`, `Chapters`], s2: [`שאלות תרגול`, `Practice questions`], s3: [`מחשבונים`, `Calculators`], s4: [`מונחים`, `Terms`],
    min: [`דק'`, `min`], done: [`הושלם ✓`, `Done ✓`],
    quizT: [`📝 בדקו את עצמכם`, `📝 Test yourself`],
    check: [`בחרו תשובה לכל שאלה. התוצאה תופיע בסיום.`, `Choose an answer for each question. Your score appears at the end.`],
    score: [`הציון שלך`, `Your score`], retry: [`נסו שוב`, `Try again`],
    passed: [`כל הכבוד! הפרק סומן כהושלם 🎉`, `Great job! Chapter marked as completed 🎉`],
    notYet: [`כמעט! קראו שוב ונסו שוב (נדרש 60%).`, `Almost! Re-read and try again (60% needed).`],
    prev: [`→ הקודם`, `← Previous`], next: [`הבא ←`, `Next →`],
    prevR: [`הקודם`, `Previous`], nextR: [`הבא`, `Next`],
    toolsT: [`🧰 ארגז כלים`, `🧰 Toolbox`], toolsP: [`כל המחשבונים והתרגילים האינטראקטיביים במקום אחד.`, `All the interactive calculators and exercises in one place.`],
    glT: [`📖 מילון מושגים`, `📖 Glossary`], search: [`חיפוש מונח…`, `Search a term…`],
    exT: [`🎓 מבחן סיכום`, `🎓 Final Exam`],
    exP: [`15 שאלות אקראיות מכל הפרקים. בסיום תקבלו הערכה מה כדאי לחזק.`, `15 random questions from all chapters. At the end you'll see what to strengthen.`],
    exBest: [`הציון הטוב ביותר שלך`, `Your best score`], exStart: [`התחל מבחן`, `Start exam`],
    ready: [`🌟 מצוין! אתם מוכנים לצעוד את הצעדים הראשונים. זכרו: התחילו בקטן, פזרו והישארו סבלניים.`, `🌟 Excellent! You're ready to take your first steps. Remember: start small, diversify, stay patient.`],
    almost: [`👍 טוב מאוד, כמעט שם. חזרו לפרקים שמסומנים למטה ונסו שוב.`, `👍 Very good, almost there. Revisit the chapters below and try again.`],
    review: [`📚 כדאי לחזור על החומר לפני שמשקיעים כסף אמיתי.`, `📚 Review the material before investing real money.`],
    weak: [`פרקים לחיזוק:`, `Chapters to review:`],
    disc: [`⚠️ האתר חינוכי בלבד ואינו מהווה ייעוץ השקעות, שיווק השקעות או תחליף לייעוץ מקצועי. השקעה בניירות ערך כרוכה בסיכון, כולל הפסד הקרן. תשואות עבר אינן מבטיחות תשואות עתיד.`,
           `⚠️ This site is educational only and is not investment advice, investment marketing or a substitute for professional advice. Investing involves risk, including loss of principal. Past performance doesn't guarantee future results.`],
  };
  const s = (k) => S[k][li()];

  /* ---------- nav ---------- */
  function renderNav(route) {
    const items = [`<div class="sec">${s('home')}</div><a href="#/home" class="${route === 'home' ? 'active' : ''}"><span class="n">🏠</span>${s('home')}</a>`,
      `<div class="sec">${s('chapters')}</div>`];
    CHAPTERS.forEach((c) => {
      items.push(`<a href="#/ch/${c.id}" class="${route === 'ch' + c.id ? 'active' : ''}"><span class="n">${c.id}</span>${esc(L(c.title))}${prog.done[c.id] ? '<span class="ok">✓</span>' : ''}</a>`);
    });
    items.push(`<div class="sec">${s('extras')}</div>`,
      `<a href="#/tools" class="${route === 'tools' ? 'active' : ''}"><span class="n">🧰</span>${s('tools')}</a>`,
      `<a href="#/glossary" class="${route === 'glossary' ? 'active' : ''}"><span class="n">📖</span>${s('glossary')}</a>`,
      `<a href="#/exam" class="${route === 'exam' ? 'active' : ''}"><span class="n">🎓</span>${s('exam')}${prog.best >= 85 ? '<span class="ok">✓</span>' : ''}</a>`);
    $('#side').innerHTML = items.join('');
    $('#topProg').style.width = (doneCount() / CHAPTERS.length * 100) + '%';
  }

  /* ---------- views ---------- */
  function disclaimer() { return `<footer>${s('disc')}</footer>`; }

  function homeView() {
    const totalQ = CHAPTERS.reduce((a, c) => a + c.quiz.length, 0);
    const n = doneCount();
    const nextCh = CHAPTERS.find((c) => !prog.done[c.id]) || CHAPTERS[0];
    return `
<section class="hero"><div class="bg">📈</div>
  <h1>${s('heroT')}</h1><p>${s('heroP')}</p>
  <a class="cta" href="#/ch/${nextCh.id}">${n ? s('cont') : s('start')}</a>
</section>
<div class="stats">
  <div class="stat"><b>${CHAPTERS.length}</b>${s('s1')}</div>
  <div class="stat"><b>${totalQ}+15</b>${s('s2')}</div>
  <div class="stat"><b>6</b>${s('s3')}</div>
  <div class="stat"><b>${GLOSSARY.length}</b>${s('s4')}</div>
</div>
<div class="prog"><b>${s('yourProg')}</b> · ${n} ${s('of')} ${CHAPTERS.length} ${s('chDone')}
  <div class="bar"><i style="width:${n / CHAPTERS.length * 100}%"></i></div></div>
<div class="chgrid">${CHAPTERS.map((c) => `
  <a class="chcard" href="#/ch/${c.id}">${prog.done[c.id] ? `<span class="done">${s('done')}</span>` : ''}
  <div class="ico">${c.icon}</div><h4>${c.id}. ${esc(L(c.title))}</h4><p>${esc(L(c.sub))}</p><small>⏱ ${c.mins} ${s('min')}</small></a>`).join('')}
</div>${disclaimer()}`;
  }

  function chapterView(id) {
    const c = CHAPTERS.find((x) => x.id === id) || CHAPTERS[0];
    const prev = CHAPTERS.find((x) => x.id === c.id - 1), next = CHAPTERS.find((x) => x.id === c.id + 1);
    return `
<div class="chhead"><div class="big">${c.icon}</div><div><div class="meta" style="margin:0">${t('פרק', 'Chapter')} ${c.id} · ⏱ ${c.mins} ${s('min')}</div><h1>${esc(L(c.title))}</h1><p class="sub">${esc(L(c.sub))}</p></div></div>
<div style="height:16px"></div>
<article class="content">${L(c.body)}</article>
<section class="quiz" id="quiz"><h2>${s('quizT')}</h2><p>${s('check')}</p><div id="quizHost"></div></section>
<div class="navpn">${prev ? `<a href="#/ch/${prev.id}">${s('prev')} ${esc(L(prev.title))}</a>` : '<span></span>'}
${next ? `<a href="#/ch/${next.id}">${esc(L(next.title))} ${s('next')}</a>` : `<a href="#/exam">${s('exam')} ${s('next')}</a>`}</div>
${disclaimer()}`;
  }

  function toolsView() {
    return `<h1>${s('toolsT')}</h1><p>${s('toolsP')}</p>
${['compound', 'pe', 'risk', 'orderbook', 'candles', 'profile', 'checklist'].map((w) => `<div class="widget" data-w="${w}"></div>`).join('')}${disclaimer()}`;
  }

  function glossaryView() {
    return `<h1>${s('glT')}</h1><input class="search" id="glq" placeholder="${s('search')}"><div id="gll"></div>${disclaimer()}`;
  }
  function renderGlossaryList(q) {
    q = (q || '').trim().toLowerCase();
    const list = GLOSSARY.map((g) => ({ a: g[li()], b: g[1 - li()], d: g[2 + li()] }))
      .filter((g) => !q || (g.a + g.b + g.d).toLowerCase().includes(q))
      .sort((x, y) => x.a.localeCompare(y.a, lang));
    $('#gll').innerHTML = list.map((g) => `<div class="gl"><b>${esc(g.a)}</b> <small>(${esc(g.b)})</small><div>${esc(g.d)}</div></div>`).join('') || `<p>—</p>`;
  }

  function examView() {
    return `<h1>${s('exT')}</h1><p>${s('exP')}</p>
<p>${s('exBest')}: <b>${prog.best}%</b></p><div id="examHost"><button class="btn" id="examStart">${s('exStart')}</button></div>${disclaimer()}`;
  }

  /* ---------- quiz engine ---------- */
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function runQuiz(host, questions, onFinish) {
    let answered = 0, correct = 0;
    const wrongChapters = new Set();
    host.innerHTML = '';
    questions.forEach((q, qi) => {
      const opts = shuffle(q.o.map((o, i) => ({ o, i })));
      const box = document.createElement('div'); box.className = 'q';
      box.innerHTML = `<div class="qt">${qi + 1}. ${esc(L(q.q))}</div>` +
        opts.map((x, k) => `<button class="opt" data-i="${x.i}">${esc(L(x.o))}</button>`).join('') +
        `<div class="expl">💡 ${esc(L(q.e))}</div>`;
      box.addEventListener('click', (e) => {
        const b = e.target.closest('.opt'); if (!b || box.classList.contains('answered')) return;
        box.classList.add('answered');
        const ok = +b.dataset.i === q.c;
        $$('.opt', box).forEach((o) => { o.disabled = true; if (+o.dataset.i === q.c) o.classList.add('right'); });
        if (!ok) { b.classList.add('wrong'); if (q.ch) wrongChapters.add(q.ch); } else correct++;
        answered++;
        if (answered === questions.length) finish();
      });
      host.appendChild(box);
    });
    function finish() {
      const pct = Math.round(correct / questions.length * 100);
      const r = document.createElement('div'); r.className = 'result';
      r.innerHTML = `<div>${s('score')}</div><div class="score">${correct}/${questions.length} · ${pct}%</div><div class="msg"></div><div style="margin-top:12px"><button class="btn sec" id="retry">${s('retry')}</button></div>`;
      host.appendChild(r);
      $('#retry', r).onclick = () => runQuiz(host, onFinish.retrySet ? onFinish.retrySet() : questions, onFinish);
      onFinish(pct, [...wrongChapters], r.querySelector('.msg'));
      r.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function setupChapterQuiz(c) {
    const host = $('#quizHost');
    const qs = c.quiz.map((q) => ({ ...q, ch: c.id }));
    const cb = (pct, wrong, msgEl) => {
      if (pct >= 60) { prog.done[c.id] = true; saveProg(); msgEl.textContent = s('passed'); renderNav('ch' + c.id); }
      else msgEl.textContent = s('notYet');
    };
    runQuiz(host, qs, cb);
  }

  function setupExam() {
    const host = $('#examHost');
    const pick = () => shuffle(CHAPTERS.flatMap((c) => c.quiz.map((q) => ({ ...q, ch: c.id })))).slice(0, 15);
    const cb = (pct, wrong, msgEl) => {
      if (pct > prog.best) { prog.best = pct; saveProg(); renderNav('exam'); }
      let m = pct >= 85 ? s('ready') : pct >= 60 ? s('almost') : s('review');
      if (wrong.length) m += `<div style="margin-top:8px">${s('weak')} ` + wrong.sort((a, b) => a - b).map((id) => `<a href="#/ch/${id}">${id}. ${esc(L(CHAPTERS.find((c) => c.id === id).title))}</a>`).join(' · ') + '</div>';
      msgEl.innerHTML = m;
    };
    cb.retrySet = pick;
    $('#examStart').onclick = () => runQuiz(host, pick(), cb);
  }

  /* ---------- widgets ---------- */
  const W = {};

  const inp = (id, label, val, extra = '') => `<label class="field">${label}<input id="${id}" type="number" value="${val}" ${extra}></label>`;

  W.compound = (el) => {
    const id = 'c' + Math.random().toString(36).slice(2, 7);
    el.innerHTML = `<h4>🧮 ${t('מחשבון ריבית דריבית (עם דמי ניהול)', 'Compound-interest calculator (with fees)')}</h4>
<div class="row">${inp(id + 'a', t('סכום התחלתי', 'Initial amount'), 10000, 'min=0')}${inp(id + 'b', t('הפקדה חודשית', 'Monthly deposit'), 1000, 'min=0')}
${inp(id + 'c', t('שנים', 'Years'), 20, 'min=1 max=50')}${inp(id + 'd', t('תשואה שנתית %', 'Annual return %'), 7, 'step=0.1')}${inp(id + 'e', t('דמי ניהול שנתיים %', 'Annual fee %'), 0.5, 'step=0.1 min=0')}</div>
<div class="chart" id="${id}ch"></div>
<div class="legend"><span><i style="background:#6366f1"></i>${t('הפקדות', 'Deposits')}</span><span><i style="background:#10b981"></i>${t('רווחים', 'Growth')}</span></div>
<div class="res" id="${id}r"></div>
<small>${t('הדגמה בלבד – תשואות בפועל משתנות ואינן מובטחות.', 'Illustration only – real returns vary and are not guaranteed.')}</small>`;
    const calc = () => {
      const v = (k) => parseFloat($('#' + id + k).value) || 0;
      const P = v('a'), M = v('b'), Y = Math.max(1, Math.min(50, Math.round(v('c')))), r = v('d') / 100, f = v('e') / 100;
      const sim = (rate) => { const m = Math.pow(1 + rate, 1 / 12) - 1; let bal = P; const arr = []; for (let y = 1; y <= Y; y++) { for (let i = 0; i < 12; i++) bal = bal * (1 + m) + M; arr.push(bal); } return arr; };
      const net = sim(r - f), gross = sim(r);
      const dep = (y) => P + M * 12 * y;
      const final = net[Y - 1], fin0 = gross[Y - 1];
      // chart
      const w = 700, h = 220, pad = 24, bw = (w - pad * 2) / Y, max = Math.max(...net, 1);
      let bars = '';
      net.forEach((val, i) => {
        const d = dep(i + 1), x = pad + i * bw, hd = d / max * (h - pad), hg = Math.max(0, (val - d) / max * (h - pad));
        bars += `<rect x="${x + 1}" y="${h - hd}" width="${Math.max(1, bw - 2)}" height="${hd}" fill="#6366f1"/><rect x="${x + 1}" y="${h - hd - hg}" width="${Math.max(1, bw - 2)}" height="${hg}" fill="#10b981"/>`;
      });
      $('#' + id + 'ch').innerHTML = `<svg viewBox="0 0 ${w} ${h + 18}"><line x1="${pad}" y1="${h}" x2="${w - pad}" y2="${h}" stroke="currentColor" opacity=".3"/>${bars}<text x="${pad}" y="${h + 14}" font-size="11" fill="currentColor">1</text><text x="${w - pad}" y="${h + 14}" font-size="11" text-anchor="end" fill="currentColor">${Y}</text></svg>`;
      $('#' + id + 'r').innerHTML = `<div><b>${fmt(dep(Y))}</b><small>${t('סה"כ הפקדות', 'Total deposited')}</small></div>
<div><b>${fmt(final)}</b><small>${t('שווי סופי (אחרי דמי ניהול)', 'Final value (after fees)')}</small></div>
<div><b>${fmt(final - dep(Y))}</b><small>${t('רווח', 'Profit')}</small></div>
<div><b>${fmt(fin0 - final)}</b><small>${t('עלות דמי הניהול', 'Fee cost')}</small></div>`;
    };
    $$('input', el).forEach((i) => i.addEventListener('input', calc)); calc();
  };

  W.pe = (el) => {
    const id = 'p' + Math.random().toString(36).slice(2, 7);
    el.innerHTML = `<h4>🧮 ${t('מחשבון מכפיל רווח ודיבידנד', 'P/E & dividend calculator')}</h4>
<div class="row">${inp(id + 'a', t('מחיר מניה', 'Share price'), 150, 'step=0.01')}${inp(id + 'b', t('רווח למניה (EPS) שנתי', 'Annual EPS'), 6, 'step=0.01')}${inp(id + 'c', t('דיבידנד שנתי למניה', 'Annual dividend per share'), 1.5, 'step=0.01')}</div>
<div class="res" id="${id}r"></div><p id="${id}m"></p>`;
    const calc = () => {
      const p = parseFloat($('#' + id + 'a').value) || 0, e = parseFloat($('#' + id + 'b').value) || 0, d = parseFloat($('#' + id + 'c').value) || 0;
      const pe = e > 0 ? p / e : null;
      $('#' + id + 'r').innerHTML = `<div><b>${pe ? fmt(pe, 1) : '—'}</b><small>P/E</small></div><div><b>${pe ? fmt(100 / pe, 1) + '%' : '—'}</b><small>${t('תשואת רווח', 'Earnings yield')}</small></div><div><b>${p > 0 ? fmt(d / p * 100, 2) + '%' : '—'}</b><small>${t('תשואת דיבידנד', 'Dividend yield')}</small></div><div><b>${e > 0 ? fmt(d / e * 100, 0) + '%' : '—'}</b><small>${t('שיעור חלוקה', 'Payout ratio')}</small></div>`;
      let m;
      if (!pe) m = t('החברה אינה רווחית כרגע, מכפיל רווח אינו רלוונטי (נסו P/S).', 'The company is unprofitable, so P/E isn\'t meaningful (try P/S).');
      else if (pe < 12) m = t('מכפיל נמוך – אולי זול, אולי עסק בבעיה. חקרו למה.', 'Low multiple – maybe cheap, maybe a troubled business. Find out why.');
      else if (pe < 25) m = t('מכפיל בינוני, בטווח נפוץ לחברות יציבות.', 'A moderate multiple, common for stable companies.');
      else m = t('מכפיל גבוה – השוק מצפה לצמיחה גבוהה, ולכן רגיש לאכזבות.', 'A high multiple – the market expects strong growth, so it\'s sensitive to disappointments.');
      $('#' + id + 'm').textContent = m;
    };
    $$('input', el).forEach((i) => i.addEventListener('input', calc)); calc();
  };

  W.risk = (el) => {
    const id = 'r' + Math.random().toString(36).slice(2, 7);
    el.innerHTML = `<h4>🧮 ${t('מחשבון גודל פוזיציה (קנייה)', 'Position-size calculator (long)')}</h4>
<div class="row">${inp(id + 'a', t('גודל תיק', 'Account size'), 20000)}${inp(id + 'b', t('סיכון מקסימלי לעסקה %', 'Max risk per trade %'), 1, 'step=0.1')}${inp(id + 'c', t('מחיר כניסה', 'Entry price'), 50, 'step=0.01')}${inp(id + 'd', t('מחיר סטופ-לוס', 'Stop-loss price'), 48, 'step=0.01')}</div>
<div class="res" id="${id}r"></div>`;
    const calc = () => {
      const g = (k) => parseFloat($('#' + id + k).value) || 0;
      const acc = g('a'), rp = g('b') / 100, en = g('c'), st = g('d');
      const risk = acc * rp, per = en - st;
      if (per <= 0 || en <= 0) { $('#' + id + 'r').innerHTML = `<div><b>—</b><small>${t('הסטופ חייב להיות מתחת למחיר הכניסה', 'Stop must be below entry')}</small></div>`; return; }
      const sh = Math.floor(risk / per), val = sh * en;
      $('#' + id + 'r').innerHTML = `<div><b>${fmt(risk)}</b><small>${t('סכום מסוכן', 'Amount at risk')}</small></div><div><b>${fmt(per, 2)}</b><small>${t('הפסד למניה', 'Loss per share')}</small></div><div><b>${fmt(sh)}</b><small>${t('מניות לקנות', 'Shares to buy')}</small></div><div><b>${fmt(val)} (${fmt(val / acc * 100, 0)}%)</b><small>${t('שווי הפוזיציה', 'Position value')}</small></div>`;
    };
    $$('input', el).forEach((i) => i.addEventListener('input', calc)); calc();
  };

  W.orderbook = (el) => {
    const id = 'o' + Math.random().toString(36).slice(2, 7);
    const asks = [[100.35, 800], [100.20, 500], [100.10, 300], [100.05, 200]];
    const bids = [[100.00, 300], [99.95, 400], [99.85, 600], [99.70, 900]];
    el.innerHTML = `<h4>📒 ${t('ספר פקודות – נסו לקנות', 'Order book – try buying')}</h4>
<table class="ob">${asks.map((a) => `<tr class="ask"><td>ASK</td><td>${a[0].toFixed(2)}</td><td>${a[1]}</td></tr>`).join('')}
<tr class="mid"><td colspan="3">${t('מרווח', 'Spread')}: 0.05</td></tr>
${bids.map((a) => `<tr class="bid"><td>BID</td><td>${a[0].toFixed(2)}</td><td>${a[1]}</td></tr>`).join('')}</table>
<div class="row" style="margin-top:10px"><label class="field">${t('סוג פקודה', 'Order type')}<select id="${id}t"><option value="m">Market</option><option value="l">Limit</option></select></label>
${inp(id + 'q', t('כמות מניות לקנייה', 'Shares to buy'), 600, 'min=1')}${inp(id + 'p', t('מחיר Limit', 'Limit price'), 100.10, 'step=0.01')}</div>
<button class="btn" id="${id}go">${t('שלחו פקודת קנייה', 'Send buy order')}</button><div class="readout" id="${id}o"></div>`;
    $('#' + id + 'go').onclick = () => {
      const type = $('#' + id + 't').value, q0 = parseInt($('#' + id + 'q').value) || 0, lp = parseFloat($('#' + id + 'p').value) || 0;
      let q = q0, cost = 0, filled = 0;
      const lv = asks.slice().reverse();
      for (const [p, sz] of lv) { if (q <= 0) break; if (type === 'l' && p > lp) break; const take = Math.min(q, sz); cost += take * p; filled += take; q -= take; }
      let out;
      if (!filled) out = t(`לא בוצע – אין מוכרים ב-${lp.toFixed(2)} או פחות. הפקודה ממתינה בספר בצד ה-Bid.`, `Not filled – no sellers at ${lp.toFixed(2)} or lower. Your order waits on the Bid side.`);
      else {
        const avg = cost / filled, slip = avg - 100.05;
        out = t(`בוצעו ${filled} מניות במחיר ממוצע ${avg.toFixed(3)} (פער מהמחיר הטוב ביותר: ${slip.toFixed(3)}).`, `Filled ${filled} shares at avg ${avg.toFixed(3)} (slippage vs best ask: ${slip.toFixed(3)}).`);
        if (q > 0) out += t(` נותרו ${q} מניות שלא בוצעו וממתינות.`, ` ${q} shares remain unfilled and wait.`);
        if (type === 'm' && slip > 0.05) out += t(' שימו לב: פקודת Market "אכלה" כמה רמות מחיר.', ' Note: the Market order "ate" several price levels.');
      }
      $('#' + id + 'o').textContent = out;
    };
  };

  W.anatomy = (el) => {
    const c = (x, o, cl, hi, lo, col) => {
      const top = Math.min(o, cl), bot = Math.max(o, cl);
      return `<line x1="${x}" x2="${x}" y1="${hi}" y2="${lo}" stroke="${col}" stroke-width="3"/><rect x="${x - 22}" y="${top}" width="44" height="${bot - top}" fill="${col}" rx="3"/>`;
    };
    const txt = (x, y, s2, a = 'start') => `<text x="${x}" y="${y}" font-size="13" fill="currentColor" text-anchor="${a}">${s2}</text>`;
    el.innerHTML = `<div class="chart"><svg viewBox="0 0 640 230">
${c(130, 160, 80, 30, 200, '#16a34a')}${txt(130, 18, t('עלייה (ירוק)', 'Bullish (green)'), 'middle')}
${txt(165, 38, 'High ' + t('(גבוה)', ''))}${txt(165, 82, 'Close ' + t('(סגירה)', ''))}${txt(165, 162, 'Open ' + t('(פתיחה)', ''))}${txt(165, 205, 'Low ' + t('(נמוך)', ''))}
${c(480, 80, 160, 30, 200, '#dc2626')}${txt(480, 18, t('ירידה (אדום)', 'Bearish (red)'), 'middle')}
${txt(515, 38, 'High ' + t('(גבוה)', ''))}${txt(515, 82, 'Open ' + t('(פתיחה)', ''))}${txt(515, 162, 'Close ' + t('(סגירה)', ''))}${txt(515, 205, 'Low ' + t('(נמוך)', ''))}
</svg></div>`;
  };

  W.candles = (el) => {
    const id = 'k' + Math.random().toString(36).slice(2, 7);
    // seeded random series
    let seed = 12345; const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
    const N = 70, data = []; let price = 100;
    for (let i = 0; i < N; i++) {
      const drift = i < 25 ? 0.5 : i < 45 ? -0.7 : 0.9;
      const o = price, ch = drift + (rnd() - 0.5) * 4, cl = o + ch;
      const hi = Math.max(o, cl) + rnd() * 1.8, lo = Math.min(o, cl) - rnd() * 1.8, vol = Math.round(500 + rnd() * 900 + Math.abs(ch) * 250);
      data.push({ o, c: cl, h: hi, l: lo, v: vol }); price = cl;
    }
    const sma = (n) => data.map((_, i) => i < n - 1 ? null : data.slice(i - n + 1, i + 1).reduce((a, d) => a + d.c, 0) / n);
    const s10 = sma(10), s30 = sma(30);
    const W_ = 720, H = 300, VH = 50, pad = 30, bw = (W_ - pad * 2) / N;
    const maxP = Math.max(...data.map((d) => d.h)) + 2, minP = Math.min(...data.map((d) => d.l)) - 2, maxV = Math.max(...data.map((d) => d.v));
    const y = (p) => 10 + (maxP - p) / (maxP - minP) * (H - 20), x = (i) => pad + i * bw + bw / 2;
    const line = (arr, col) => '<polyline fill="none" stroke="' + col + '" stroke-width="2" points="' + arr.map((v, i) => v == null ? '' : x(i) + ',' + y(v)).filter(Boolean).join(' ') + '"/>';
    const resP = Math.max(...data.map((d) => d.h)), supP = Math.min(...data.map((d) => d.l));
    let svg = `<svg viewBox="0 0 ${W_} ${H + VH + 10}" id="${id}svg">`;
    data.forEach((d, i) => {
      const col = d.c >= d.o ? '#16a34a' : '#dc2626';
      svg += `<g data-i="${i}"><rect x="${x(i) - bw / 2}" y="0" width="${bw}" height="${H + VH}" fill="transparent"/><line x1="${x(i)}" x2="${x(i)}" y1="${y(d.h)}" y2="${y(d.l)}" stroke="${col}" stroke-width="1.5"/><rect x="${x(i) - bw * .32}" y="${y(Math.max(d.o, d.c))}" width="${bw * .64}" height="${Math.max(1.5, Math.abs(y(d.o) - y(d.c)))}" fill="${col}"/><rect x="${x(i) - bw * .32}" y="${H + VH - d.v / maxV * VH}" width="${bw * .64}" height="${d.v / maxV * VH}" fill="${col}" opacity=".45"/></g>`;
    });
    svg += `<g id="${id}ma10" style="display:none">${line(s10, '#f59e0b')}</g><g id="${id}ma30" style="display:none">${line(s30, '#6366f1')}</g>`;
    svg += `<g id="${id}sr" style="display:none"><line x1="${pad}" x2="${W_ - pad}" y1="${y(resP)}" y2="${y(resP)}" stroke="#dc2626" stroke-dasharray="6 4"/><line x1="${pad}" x2="${W_ - pad}" y1="${y(supP)}" y2="${y(supP)}" stroke="#16a34a" stroke-dasharray="6 4"/></g></svg>`;
    el.innerHTML = `<h4>🕯️ ${t('גרף נרות אינטראקטיבי (נתונים מדומים)', 'Interactive candlestick chart (simulated data)')}</h4>
<div class="row" style="gap:18px"><label><input type="checkbox" id="${id}a"> ${t('ממוצע נע 10', 'MA 10')} <i style="color:#f59e0b">━</i></label>
<label><input type="checkbox" id="${id}b"> ${t('ממוצע נע 30', 'MA 30')} <i style="color:#6366f1">━</i></label>
<label><input type="checkbox" id="${id}c"> ${t('תמיכה / התנגדות', 'Support / Resistance')}</label></div>
<div class="chart">${svg}</div><div class="readout" id="${id}ro">${t('העבירו עכבר על נר…', 'Hover over a candle…')}</div>
<small>${t('שימו לב: בעלייה הנפח גבוה יותר – ופריצה אל מעל ההתנגדות מגיעה אחרי תקופת ירידה.', 'Observe: trend phases up / down / up, with volume bars at the bottom.')}</small>`;
    const tog = (cb, gid) => $('#' + id + cb).addEventListener('change', (e) => { $('#' + id + gid).style.display = e.target.checked ? 'block' : 'none'; });
    tog('a', 'ma10'); tog('b', 'ma30'); tog('c', 'sr');
    const show = (e) => {
      const g = e.target.closest('g[data-i]'); if (!g) return; const d = data[+g.dataset.i];
      $('#' + id + 'ro').textContent = `#${+g.dataset.i + 1}  O ${d.o.toFixed(2)}  H ${d.h.toFixed(2)}  L ${d.l.toFixed(2)}  C ${d.c.toFixed(2)}  Vol ${d.v}  ${d.c >= d.o ? '▲' : '▼'} ${((d.c - d.o) / d.o * 100).toFixed(2)}%`;
    };
    const sv = $('#' + id + 'svg'); sv.addEventListener('mouseover', show); sv.addEventListener('click', show);
  };

  W.profile = (el) => {
    const id = 'f' + Math.random().toString(36).slice(2, 7);
    const sel = (k, label, opts) => `<label class="field">${label}<select id="${id}${k}">${opts.map((o, i) => `<option value="${i}">${o}</option>`).join('')}</select></label>`;
    el.innerHTML = `<h4>🎚️ ${t('תרגיל: פרופיל סיכון להמחשה', 'Exercise: an illustrative risk profile')}</h4>
<div class="row">${sel('a', t('אופק ההשקעה', 'Investment horizon'), [t('עד 3 שנים', 'Up to 3 years'), t('3–10 שנים', '3–10 years'), t('10+ שנים', '10+ years')])}
${sel('b', t('אם התיק יירד 25%, אני…', 'If my portfolio drops 25%, I…'), [t('אמכור כדי לא להפסיד עוד', 'sell to avoid more loss'), t('אחכה בסבלנות', 'wait patiently'), t('אקנה עוד', 'buy more')])}
${sel('c', t('הכנסה יציבה וקרן חירום', 'Stable income & emergency fund'), [t('אין', 'None'), t('חלקית', 'Partial'), t('כן', 'Yes')])}</div>
<div class="alloc" id="${id}al"></div><p id="${id}m"></p>
<small>${t('הדגמה חינוכית בלבד – לא המלצה אישית.', 'Educational illustration – not personal advice.')}</small>`;
    const calc = () => {
      const sc = +$('#' + id + 'a').value + +$('#' + id + 'b').value + +$('#' + id + 'c').value;
      const eq = [15, 30, 45, 60, 75, 85, 90][sc];
      const name = sc <= 1 ? t('שמרני', 'Conservative') : sc <= 3 ? t('מאוזן', 'Balanced') : t('צמיחה', 'Growth');
      $('#' + id + 'al').innerHTML = `<span style="width:${eq}%;background:#6366f1">${t('מניות', 'Stocks')} ${eq}%</span><span style="width:${100 - eq}%;background:#0d9488">${t('אג"ח/מזומן', 'Bonds/Cash')} ${100 - eq}%</span>`;
      $('#' + id + 'm').innerHTML = t(`פרופיל: <b>${name}</b>. ככל שהאופק ארוך ויכולת ההכלה גבוהה – אפשר חשיפה גבוהה יותר למניות.`, `Profile: <b>${name}</b>. The longer your horizon and the higher your tolerance, the more stock exposure may be appropriate.`);
    };
    $$('select', el).forEach((i) => i.addEventListener('change', calc)); calc();
  };

  W.checklist = (el) => {
    const draw = () => {
      const c = CHECKLIST.filter((_, i) => prog.check[i]).length;
      el.innerHTML = `<h4>✅ ${t('צ\'ק-ליסט מוכנות', 'Readiness checklist')} (${c}/${CHECKLIST.length})</h4><div class="bar"><i style="width:${c / CHECKLIST.length * 100}%"></i></div>` +
        CHECKLIST.map((it, i) => `<label class="chk"><input type="checkbox" data-i="${i}" ${prog.check[i] ? 'checked' : ''}><span>${esc(L(it))}</span></label>`).join('') +
        (c === CHECKLIST.length ? `<p><b>🎉 ${t('מוכנים! זכרו להתחיל בקטן ולהישאר סבלניים.', 'Ready! Remember to start small and stay patient.')}</b></p>` : '');
      $$('input', el).forEach((i) => i.addEventListener('change', () => { prog.check[i.dataset.i] = i.checked; saveProg(); draw(); }));
    };
    draw();
  };

  function initWidgets(root) {
    $$('.widget[data-w]', root).forEach((el) => {
      const fn = W[el.dataset.w]; if (fn) { el.classList.add('widget'); fn(el); }
    });
  }

  /* ---------- router ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, '') || 'home';
    const [r, p] = h.split('/');
    let key = r;
    document.documentElement.lang = lang === 'he' ? 'he' : 'en';
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
    document.documentElement.dataset.theme = theme;
    $('#brandT').textContent = s('brand');
    $('#langBtn').textContent = lang === 'he' ? 'EN' : 'עב';
    $('#themeBtn').textContent = theme === 'dark' ? '☀️' : '🌙';
    document.title = s('brand');
    let chap = null;
    if (r === 'ch') { chap = CHAPTERS.find((c) => c.id === +p) || CHAPTERS[0]; key = 'ch' + chap.id; view.innerHTML = chapterView(chap.id); }
    else if (r === 'tools') view.innerHTML = toolsView();
    else if (r === 'glossary') view.innerHTML = glossaryView();
    else if (r === 'exam') view.innerHTML = examView();
    else { key = 'home'; view.innerHTML = homeView(); }
    renderNav(key);
    initWidgets(view);
    if (chap) setupChapterQuiz(chap);
    if (r === 'glossary') { renderGlossaryList(''); $('#glq').addEventListener('input', (e) => renderGlossaryList(e.target.value)); }
    if (r === 'exam') setupExam();
    window.scrollTo(0, 0);
    document.body.classList.remove('nav-open');
  }

  $('#langBtn').onclick = () => { lang = lang === 'he' ? 'en' : 'he'; store.set('mk_lang', lang); route(); };
  $('#themeBtn').onclick = () => { theme = theme === 'dark' ? 'light' : 'dark'; store.set('mk_theme', theme); route(); };
  $('#menuBtn').onclick = () => document.body.classList.toggle('nav-open');
  view.addEventListener('click', () => document.body.classList.remove('nav-open'));
  window.addEventListener('hashchange', route);
  route();
})();
