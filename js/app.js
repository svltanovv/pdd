/* App: routing, lessons, quizzes, exam, sign trainer, progress. */
{
  const LESSONS = (window.PDD_LESSONS = window.PDD_LESSONS || []);
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const KEY = 'pdd-kz-v1';
  const blank = () => ({ v: 1, done: {}, best: {}, wrong: {}, ans: {}, exams: [], last: null, updated: 0 });
  let store = blank();
  let canStore = true;
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) store = Object.assign(blank(), s); } catch (e) { canStore = false; }
  let saveTimer = null;
  const save = () => {
    store.updated = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(store)); canStore = true; } catch (e) { canStore = false; }
    const b = document.getElementById('saved');
    if (b) { b.textContent = canStore ? '✓ сохранено' : 'не сохраняется'; b.classList.toggle('bad', !canStore); b.classList.add('show'); clearTimeout(saveTimer); saveTimer = setTimeout(() => b.classList.remove('show'), 1600); }
  };
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }

  /* progress code: export / import between devices */
  const toCode = () => { const bytes = new TextEncoder().encode(JSON.stringify(store)); let bin = ''; bytes.forEach(b => bin += String.fromCharCode(b)); return 'PDD1-' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const fromCode = (code) => {
    code = String(code || '').trim();
    if (code.startsWith('{')) return JSON.parse(code);
    const m = code.replace(/\s+/g, '').match(/^PDD1-([A-Za-z0-9_-]+)$/); if (!m) throw new Error('bad');
    let b = m[1].replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '=';
    const bin = atob(b); const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  };
  const merge = (o) => {
    if (!o || typeof o !== 'object' || !o.done) throw new Error('bad');
    const r = Object.assign(blank(), store);
    r.done = Object.assign({}, store.done, o.done || {});
    r.best = Object.assign({}, store.best); for (const k in (o.best || {})) r.best[k] = Math.max(r.best[k] || 0, +o.best[k] || 0);
    r.ans = Object.assign({}, store.ans, o.ans || {});
    r.wrong = {}; const ids = new Set([...Object.keys(store.wrong), ...Object.keys(o.wrong || {})]); ids.forEach(id => { if (r.ans[id] !== 1) r.wrong[id] = 1; });
    const seen = new Set(); r.exams = [...(store.exams || []), ...(o.exams || [])].filter(e => { const k = e.d + '|' + e.r; if (seen.has(k)) return false; seen.add(k); return true; });
    r.last = (o.updated || 0) > (store.updated || 0) ? (o.last || store.last) : (store.last || o.last);
    return r;
  };

  /* question bank */
  const sorted = () => LESSONS.slice().sort((a, b) => a.n - b.n);
  function allQ() {
    const out = [];
    sorted().forEach(L => L.topics.forEach((t, ti) => (t.quiz || []).forEach((q, qi) => out.push({ id: `${L.n}-${ti}-${qi}`, L, t, q }))));
    return out;
  }
  const qById = id => allQ().find(x => x.id === id);

  /* one multiple choice question block */
  function question(item, opt) {
    opt = opt || {};
    const [text, answers, correct, why, sign] = item.q;
    const box = H('div', 'q');
    box.innerHTML = `${sign ? `<div class="q-sign">${[].concat(sign).map(c => SIGNS.html(c, 64)).join('')}</div>` : ''}<p class="q-text">${text}</p>`;
    const order = opt.keepOrder ? answers.map((a, i) => i) : shuffle(answers.map((a, i) => i));
    const list = H('div', 'q-ans');
    const fb = H('div', 'q-fb');
    order.forEach(i => {
      const b = H('button', 'ans'); b.type = 'button'; b.innerHTML = answers[i];
      b.addEventListener('click', () => {
        if (box.dataset.done) return; box.dataset.done = 1;
        const ok = i === correct;
        list.querySelectorAll('.ans').forEach(x => x.disabled = true);
        b.classList.add(ok ? 'right' : 'wrong');
        if (!ok) list.children[order.indexOf(correct)].classList.add('right');
        fb.innerHTML = `<b>${ok ? 'Верно!' : 'Не совсем.'}</b> ${why || ''}`;
        fb.className = 'q-fb ' + (ok ? 'ok' : 'no');
        if (ok) delete store.wrong[item.id]; else store.wrong[item.id] = 1;
        if (!item.id.startsWith('sign-')) store.ans[item.id] = ok ? 1 : 0;
        save();
        opt.onAnswer && opt.onAnswer(ok);
      });
      list.appendChild(b);
    });
    box.append(list, fb);
    return box;
  }

  /* views */
  const main = () => $('#view');
  function setActive(name) { document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + name || (name.startsWith('lesson') && a.getAttribute('href') === '#home'))); }

  const totalTopics = () => LESSONS.reduce((a, L) => a + L.topics.length, 0);
  const totalDone = () => LESSONS.reduce((a, L) => a + L.topics.filter((t, i) => store.done[`${L.n}-${i}`]).length, 0);
  function lessonProgress(L) {
    const n = L.topics.filter((t, i) => store.done[`${L.n}-${i}`]).length;
    return Math.round(100 * n / L.topics.length);
  }

  function home() {
    const v = main();
    const qs = allQ().length, wrong = Object.keys(store.wrong).length;
    v.innerHTML = `
    <section class="hero">
      <div class="hero-txt">
        <h1>ПДД Казахстана, объяснённые на картинках</h1>
        <p>10 уроков по вашим презентациям. В каждой теме — простое объяснение, живая схема, где машинки едут сами, и короткая проверка. В конце — пробный экзамен как настоящий: 40 вопросов, 40 минут, сдать на 32.</p>
        <div class="hero-btns"><a class="btn big pri" href="#lesson-${store.last ? store.last.n : (sorted().find(L => lessonProgress(L) < 100) || sorted()[0] || { n: 0 }).n}">${store.updated ? 'Продолжить учёбу' : 'Начать с урока 0'}</a><a class="btn big" href="#exam">Пробный экзамен</a></div>
      </div>
      <div class="hero-pic" id="heroPic"></div>
    </section>
    <section class="band">
      <h2>Уроки</h2>
      <div class="lessons">${sorted().map(L => {
      const p = lessonProgress(L); const best = store.best[L.n];
      return `<a class="lcard" href="#lesson-${L.n}" style="--c:${L.color}">
          <span class="lnum">${L.n}</span>
          <span class="lbody"><b>${esc(L.title)}</b><small>${esc(L.short)}</small>
          <span class="bar"><i style="width:${p}%"></i></span><small class="lmeta">${L.topics.length} тем · пройдено ${p}%${best !== undefined ? ` · тест ${best}%` : ''}</small></span></a>`;
    }).join('')}</div>
    </section>
    <section class="band tools">
      <a class="tool" href="#exam"><b>Пробный экзамен</b><span>40 случайных вопросов из ${qs}. Таймер 40 минут, нужно 32 верных.</span></a>
      <a class="tool" href="#signs"><b>Тренажёр знаков</b><span>${SIGNS.list.length} знаков: смотри по группам или угадывай.</span></a>
      <a class="tool" href="#progress"><b>Мой прогресс</b><span>${totalDone()} из ${totalTopics()} тем пройдено. Здесь же — перенос прогресса на другой телефон.</span></a>
      <a class="tool" href="#mistakes"><b>Работа над ошибками</b><span>${wrong ? `Сейчас ${wrong} вопрос(ов), где была ошибка.` : 'Здесь соберутся вопросы, где вы ошиблись.'}</span></a>
    </section>`;
    heroScene($('#heroPic'));
  }

  function heroScene(host) {
    const s = new Scene(host, { w: 520, h: 360, label: 'Дорога с машинами и знаками' });
    /* horizontal road is the main one (2.1), the vertical one yields (2.4); every sign stands on the right of its approach */
    s.cross(260, 190, { lw: 34, zebra: 'ns' });
    [[80, 70], [440, 70], [80, 310], [440, 300]].forEach(([x, y], i) => i % 2 ? s.house(x, y, 1.1) : s.tree(x, y, 18));
    s.tree(150, 40, 14); s.tree(390, 330, 14);
    s.signAt('w', '2.1', { size: 26 }); s.signAt('e', '2.1', { size: 26 }); s.signAt('s', '2.4', { size: 26 }); s.signAt('n', '2.4', { size: 26 });
    const a = s.car({ color: '#e2463c' }), b = s.car({ color: '#2b6cc4' }), c = s.car({ kind: 'bus' });
    const run = () => s.play([
      { o: a, d: 'M-40 207 H560', t0: 0, t1: .55 },
      { o: c, d: 'M560 173 H-60', t0: .1, t1: .8, e: 'lin' },
      { o: b, d: 'M277 400 V300', t0: 0, t1: .35 },
      { o: b, d: 'M277 300 V262', t0: .45, t1: .62 },
      { o: b, d: 'M277 262 V240 Q277 207 320 207 H560', t0: .66, t1: 1 }
    ], 7000, () => setTimeout(run, 600));
    s.wrap.classList.add('bare');
    run();
  }

  function lesson(n) {
    const L = LESSONS.find(x => x.n === n);
    const v = main();
    if (!L) { v.innerHTML = `<section class="band"><p>Урок не найден.</p><a class="btn" href="#home">На главную</a></section>`; return; }
    const prev = sorted().filter(x => x.n < n).pop(), next = sorted().find(x => x.n > n);
    v.innerHTML = `
      <section class="lhead" style="--c:${L.color}">
        <a class="back" href="#home">← Все уроки</a>
        <h1><span class="lnum">${L.n}</span> ${esc(L.title)}</h1>
        <p>${L.intro || esc(L.short)}</p>
        ${store.last && store.last.n === n && store.last.t > 0 && store.last.t < L.topics.length ? `<p><button type="button" class="btn pri" data-go="t${store.last.t}">Продолжить с темы ${store.last.t + 1}: ${esc(L.topics[store.last.t].title)}</button></p>` : ''}
        <nav class="toc scroll">${L.topics.map((t, i) => `<button type="button" data-go="t${i}" class="${store.done[`${L.n}-${i}`] ? 'seen' : ''}">${i + 1}. ${esc(t.title)}</button>`).join('')}<button type="button" data-go="ltest">Тест урока</button></nav>
      </section>
      <div class="topics"></div>
      <section class="band ltest" id="ltest"><h2>Тест по уроку ${L.n}</h2><p class="muted">Все вопросы урока в случайном порядке.</p><div id="ltestBody"></div><button class="btn pri" id="ltestStart" type="button">Начать тест</button></section>
      <nav class="lnav band">${prev ? `<a class="btn" href="#lesson-${prev.n}">← Урок ${prev.n}</a>` : '<span></span>'}${next ? `<a class="btn pri" href="#lesson-${next.n}">Урок ${next.n} →</a>` : `<a class="btn pri" href="#exam">К экзамену →</a>`}</nav>`;
    v.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { const t = document.getElementById(b.dataset.go); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    const wrap = $('.topics', v);
    L.topics.forEach((t, i) => {
      const sec = H('section', 'topic'); sec.id = 't' + i;
      sec.innerHTML = `<h2><span class="tn">${i + 1}</span>${esc(t.title)}${store.done[`${L.n}-${i}`] ? '<span class="badge">✓ пройдено</span>' : ''}</h2>`;
      if (t.signs) { const sg = H('div', 'sgrow'); sg.innerHTML = t.signs.map(c => { const s = SIGNS.get(c); return `<figure>${SIGNS.html(c, 64)}<figcaption><b>${c}</b> ${s ? esc(s.n) : ''}</figcaption></figure>`; }).join(''); sec.appendChild(sg); }
      const body = H('div', 'tbody');
      const txt = H('div', 'explain'); txt.innerHTML = `<h3>Объясняю просто</h3>${t.text}`;
      body.appendChild(txt);
      if (t.scene) {
        const fig = H('div', 'tfig'); const h3 = H('h3', null, t.sceneTitle || 'Посмотри, как это выглядит'); fig.appendChild(h3);
        body.appendChild(fig);
        try { t.scene(fig); } catch (e) { console.error(e); fig.appendChild(H('p', 'muted', 'Схема не загрузилась.')); }
      }
      sec.appendChild(body);
      if (t.keys && t.keys.length) { const k = H('div', 'keys'); k.innerHTML = `<h3>Запомни</h3><ul>${t.keys.map(x => `<li>${x}</li>`).join('')}</ul>`; sec.appendChild(k); }
      if (t.quiz && t.quiz.length) {
        const qz = H('div', 'tquiz'); qz.appendChild(H('h3', null, 'Проверь себя'));
        let right = 0, answered = 0;
        t.quiz.forEach((q, qi) => qz.appendChild(question({ id: `${L.n}-${i}-${qi}`, q }, {
          onAnswer: ok => { answered++; if (ok) right++; if (answered === t.quiz.length) { store.done[`${L.n}-${i}`] = 1; save(); const tb = v.querySelector(`.toc [data-go="t${i}"]`); tb && tb.classList.add('seen'); const h = sec.querySelector('h2'); if (h && !h.querySelector('.badge')) h.insertAdjacentHTML('beforeend', '<span class="badge">✓ пройдено</span>'); } }
        })));
        sec.appendChild(qz);
      } else { store.done[`${L.n}-${i}`] = 1; }
      wrap.appendChild(sec);
    });
    /* remember where she stopped */
    if (!store.last || store.last.n !== n) { store.last = { n, t: 0 }; }
    save();
    try {
      const io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { const t = +e.target.id.slice(1); if (store.last.n !== n || store.last.t !== t) { store.last = { n, t }; try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (er) { } } } }); }, { rootMargin: '-40% 0px -55% 0px' });
      wrap.querySelectorAll('.topic').forEach(sec => io.observe(sec));
      if (window.__pddIO) window.__pddIO.disconnect(); window.__pddIO = io;
    } catch (e) { }
    $('#ltestStart').addEventListener('click', e => {
      e.target.remove();
      const items = shuffle(allQ().filter(x => x.L.n === n));
      runTest($('#ltestBody'), items, { onEnd: (r, tot) => { const p = Math.round(100 * r / tot); store.best[n] = Math.max(store.best[n] || 0, p); save(); } });
    });
  }

  /* sequential test: one question at a time */
  function runTest(host, items, opt) {
    opt = opt || {}; let i = 0, right = 0; const res = [];
    host.innerHTML = '';
    const head = H('div', 'thead'); const body = H('div', 'tbody1'); host.append(head, body);
    const show = () => {
      if (i >= items.length) return end();
      head.innerHTML = `<span>Вопрос ${i + 1} из ${items.length}</span><span>Верно: ${right}</span>`;
      body.innerHTML = '';
      const it = items[i];
      body.appendChild(question(it, { onAnswer: ok => { if (ok) right++; res.push([it, ok]); opt.onStep && opt.onStep(right, i + 1); const nb = H('button', 'btn pri nextq', i + 1 < items.length ? 'Следующий вопрос' : 'Результат'); nb.type = 'button'; nb.addEventListener('click', () => { i++; show(); }); body.appendChild(nb); nb.focus(); head.innerHTML = `<span>Вопрос ${i + 1} из ${items.length}</span><span>Верно: ${right}</span>`; } }));
    };
    const end = () => {
      const p = Math.round(100 * right / items.length);
      head.innerHTML = '';
      body.innerHTML = `<div class="result ${p >= 80 ? 'pass' : 'fail'}"><b>${right} из ${items.length}</b><span>${p >= 80 ? 'Отлично, тема понятна.' : 'Стоит пройтись по темам ещё раз — ошибки сохранены в «Работе над ошибками».'}</span></div>`;
      const again = H('button', 'btn', 'Пройти ещё раз'); again.type = 'button'; again.addEventListener('click', () => runTest(host, shuffle(items), opt)); body.appendChild(again);
      opt.onEnd && opt.onEnd(right, items.length, res);
    };
    show();
  }

  let examTimer = null;
  function exam() {
    const v = main();
    const total = allQ().length;
    const last = store.exams.slice(-5).reverse();
    v.innerHTML = `<section class="band exam"><h1>Пробный экзамен</h1>
      <p>Как настоящий теоретический экзамен: <b>40 вопросов</b>, <b>40 минут</b>, чтобы сдать, нужно <b>32 правильных ответа</b> (можно ошибиться не больше 8 раз). Вопросы берутся случайно из всех ${total} вопросов сайта.</p>
      <p class="muted">Это тренировка по материалу уроков. Формулировки на настоящем экзамене могут отличаться.</p>
      <button class="btn big pri" id="go" type="button">Начать экзамен</button>
      ${last.length ? `<h3>Последние попытки</h3><ul class="hist">${last.map(e => `<li class="${e.r >= 32 ? 'ok' : 'no'}">${esc(e.d)} — ${e.r} из 40 ${e.r >= 32 ? 'сдано' : 'не сдано'}</li>`).join('')}</ul>` : ''}
      <div id="exBody"></div></section>`;
    $('#go').addEventListener('click', () => {
      $('#go').remove();
      const items = shuffle(allQ()).slice(0, 40);
      let left = 40 * 60, done = false;
      const host = $('#exBody');
      const bar = H('div', 'exbar'); host.appendChild(bar); const inner = H('div'); host.appendChild(inner);
      const tick = () => { bar.innerHTML = `<b>${String(left / 60 | 0).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}</b><span>осталось времени</span>`; if (left <= 0 && !done) { done = true; finish(); } left--; };
      clearInterval(examTimer); examTimer = setInterval(tick, 1000); tick();
      let right = 0, count = 0;
      const finish = () => { clearInterval(examTimer); const d = new Date(); store.exams.push({ d: d.toLocaleDateString('ru-RU') + ' ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }), r: right }); save(); bar.innerHTML = `<b>${right >= 32 ? 'Сдано' : 'Не сдано'}</b><span>${right} верных из 40</span>`; bar.classList.add(right >= 32 ? 'pass' : 'fail'); };
      runTest(inner, items, { onStep: (r) => { right = r; }, onEnd: (r) => { right = r; if (!done) { done = true; finish(); } } });
    });
  }

  function signs() {
    const v = main();
    const fams = ['warn', 'prio', 'ban', 'must', 'info', 'serv', 'plate'];
    const groups = { warn: ['warn'], prio: ['prio'], ban: ['ban'], must: ['must'], info: ['info'], serv: ['serv'], plate: ['plate'] };
    v.innerHTML = `<section class="band"><h1>Тренажёр знаков</h1><p>Все ${SIGNS.list.length} знаков по действующим Правилам дорожного движения РК — с официальными названиями и номерами. Нажмите на знак, чтобы увидеть, что он значит, или включите режим «Угадай знак».</p>
      <div class="btns"><button class="btn pri" id="guess" type="button">Угадай знак</button></div><div id="gbox"></div>
      <nav class="toc scroll fams">${fams.map(f => `<button type="button" data-go="fam-${f}">${SIGNS.fam[f]}</button>`).join('')}</nav>
      ${fams.map(f => `<h2 id="fam-${f}">${SIGNS.fam[f]}</h2><div class="sgal">${SIGNS.list.filter(s => groups[f].includes(s.f)).map(s => `<button class="sgc" type="button" data-c="${s.c}">${SIGNS.html(s.c, 60)}<b>${s.c}</b><span>${esc(s.n)}</span><em>${esc(s.m)}</em></button>`).join('')}</div>`).join('')}</section>`;
    v.querySelectorAll('.sgc').forEach(b => b.addEventListener('click', () => b.classList.toggle('open')));
    v.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { const t = document.getElementById(b.dataset.go); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    v.querySelector('.band').insertAdjacentHTML('beforeend', '<p class="muted small">Изображения знаков — официальные рисунки по стандарту (Wikimedia Commons, общественное достояние; набор @road-signs/kz, лицензия MIT).</p>');
    $('#guess').addEventListener('click', () => {
      const pool = shuffle(SIGNS.list).slice(0, 15);
      const items = pool.map((s, i) => {
        const uniq = arr => { const seen = new Set(); return arr.filter(x => !seen.has(x.n) && seen.add(x.n)); };
        const others = uniq(shuffle(SIGNS.list.filter(x => x.n !== s.n && x.f === s.f))).slice(0, 3);
        const opts = [s, ...(others.length >= 3 ? others : uniq(shuffle(SIGNS.list.filter(x => x.n !== s.n))).slice(0, 3))];
        return { id: 'sign-' + s.c, q: ['Как называется этот знак?', opts.map(o => o.n), 0, `Это знак ${s.c} «${s.n}». ${s.m}`, s.c] };
      });
      const box = $('#gbox'); box.className = 'gbox'; runTest(box, items, {}); box.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function mistakes() {
    const v = main();
    const ids = Object.keys(store.wrong).filter(id => !id.startsWith('sign-'));
    const items = ids.map(qById).filter(Boolean);
    v.innerHTML = `<section class="band"><h1>Работа над ошибками</h1>${items.length ? `<p>Вопросы, где была ошибка: ${items.length}. Ответили верно — вопрос уходит из списка.</p><div id="mbox"></div>` : '<p>Ошибок пока нет. Пройдите уроки или экзамен — сюда попадут вопросы, где был неверный ответ.</p><a class="btn pri" href="#home">К урокам</a>'}</section>`;
    if (items.length) runTest($('#mbox'), shuffle(items), {});
  }

  function progress() {
    const v = main();
    const exams = store.exams || [];
    const passed = exams.filter(e => e.r >= 32).length;
    const answered = Object.keys(store.ans).length, right = Object.values(store.ans).filter(x => x === 1).length;
    v.innerHTML = `<section class="band prog"><h1>Мой прогресс</h1>
      <p class="muted">${canStore ? 'Прогресс сохраняется автоматически в этом браузере после каждого ответа.' : 'Этот браузер не даёт сохранять данные (возможно, включён режим инкогнито). Пользуйтесь кодом прогресса ниже.'} ${store.updated ? 'Последнее сохранение: ' + new Date(store.updated).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) + '.' : ''}</p>
      <div class="stats">
        <div><b>${totalDone()}<small>/${totalTopics()}</small></b><span>тем пройдено</span></div>
        <div><b>${answered ? Math.round(100 * right / answered) : 0}%</b><span>верных ответов (${right} из ${answered})</span></div>
        <div><b>${exams.length}</b><span>пробных экзаменов, сдано ${passed}</span></div>
        <div><b>${Object.keys(store.wrong).filter(id => !id.startsWith('sign-')).length}</b><span>вопросов в работе над ошибками</span></div>
      </div>
      <h2>По урокам</h2>
      <div class="plist">${sorted().map(L => { const p = lessonProgress(L); return `<a href="#lesson-${L.n}" class="prow" style="--c:${L.color}"><span class="lnum">${L.n}</span><span class="pname">${esc(L.title)}<span class="bar"><i style="width:${p}%"></i></span></span><span class="pnum">${p}%${store.best[L.n] !== undefined ? `<small>тест ${store.best[L.n]}%</small>` : ''}</span></a>`; }).join('')}</div>
      <h2>Перенести на другое устройство</h2>
      <p>Прогресс хранится в браузере. Чтобы продолжить на другом телефоне или компьютере (или в значке на экране «Домой»), сохраните его здесь и загрузите там.</p>
      <div class="pgrid">
      <div class="pcard">
        <h3>1. Сохранить</h3>
        <div class="btns"><button class="btn pri" id="pDl" type="button">Скачать файл</button><button class="btn" id="pCopy" type="button">Скопировать код</button></div>
        <textarea id="pCode" readonly rows="3" aria-label="Код прогресса"></textarea>
        <p class="muted small">Код можно отправить себе в WhatsApp или Telegram и вставить на другом устройстве.</p>
      </div>
      <div class="pcard">
        <h3>2. Загрузить</h3>
        <textarea id="pIn" rows="3" placeholder="Вставьте код PDD1-…" aria-label="Вставьте код прогресса"></textarea>
        <div class="btns"><button class="btn pri" id="pLoad" type="button">Загрузить код</button><label class="btn" for="pFile">Открыть файл</label><input type="file" id="pFile" accept=".json,application/json,text/plain" hidden></div>
        <p id="pMsg" class="small"></p>
        <p class="muted small">Загруженный прогресс объединяется с тем, что уже есть: ничего не потеряется.</p>
      </div>
      </div>
      <div class="pcard danger">
        <h3>Начать заново</h3>
        <button class="btn" id="pReset" type="button">Сбросить весь прогресс</button>
        <div id="pConfirm" hidden><p>Точно стереть весь прогресс на этом устройстве? Сначала можно скачать файл.</p><div class="btns"><button class="btn" id="pNo" type="button">Отмена</button><button class="btn bad" id="pYes" type="button">Да, стереть</button></div></div>
      </div></section>`;
    const code = $('#pCode'); code.value = toCode();
    const msg = (t, ok) => { const m = $('#pMsg'); m.textContent = t; m.className = 'small tone ' + (ok ? 'ok' : 'no'); };
    $('#pDl').addEventListener('click', () => {
      try { const blob = new Blob([JSON.stringify(store, null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'pdd-progress-' + new Date().toLocaleDateString('ru-RU').replace(/\./g, '-') + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
      catch (e) { code.focus(); code.select(); }
    });
    $('#pCopy').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(code.value); b.textContent = 'Скопировано ✓'; } catch (er) { code.focus(); code.select(); b.textContent = 'Код выделен — скопируйте'; } });
    const load = (txt) => { try { store = merge(fromCode(txt)); save(); msg('Прогресс загружен ✓', true); setTimeout(progress, 800); } catch (e) { msg('Не получилось прочитать код. Проверьте, что он скопирован целиком.', false); } };
    $('#pLoad').addEventListener('click', () => { const t = $('#pIn').value; if (!t.trim()) { msg('Сначала вставьте код.', false); return; } load(t); });
    $('#pIn').addEventListener('input', () => { $('#pMsg').textContent = ''; });
    $('#pFile').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => load(r.result); r.readAsText(f); });
    $('#pReset').addEventListener('click', () => { $('#pConfirm').hidden = false; });
    $('#pNo').addEventListener('click', () => { $('#pConfirm').hidden = true; });
    $('#pYes').addEventListener('click', () => { store = blank(); save(); progress(); });
  }

  function route() {
    clearInterval(examTimer);
    const h = (location.hash || '#home').slice(1);
    window.scrollTo(0, 0);
    const m = h.match(/^lesson-(\d+)$/);
    if (m) lesson(+m[1]); else if (h === 'exam') exam(); else if (h === 'signs') signs(); else if (h === 'mistakes') mistakes(); else if (h === 'progress') progress(); else home();
    setActive(h);
  }
  window.addEventListener('hashchange', route);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', route); else route();
}
