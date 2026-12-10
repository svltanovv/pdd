/* Road signs of Kazakhstan, drawn as simple SVG (44x44 box centred at 0,0). */
(function () {
  const K = '#111';
  const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 2.6}" fill="${K}"/>`;
  const P = {
    car: (k) => `<path d="M-11 3h22v-5l-4-1-3-5h-8l-3 5-4 1z" fill="${k || K}"/>${wheel(-6, 4)}${wheel(6, 4)}`,
    carR: () => P.car('#d6302a'),
    truck: () => `<path d="M-12 3v-11h14v11z M3 3v-8h4l4 4v4z" fill="${K}"/>${wheel(-8, 4)}${wheel(6, 4)}`,
    bus: () => `<rect x="-12" y="-8" width="24" height="11" rx="2" fill="${K}"/><rect x="-10" y="-6" width="5" height="4" fill="#fff"/><rect x="-3" y="-6" width="5" height="4" fill="#fff"/><rect x="4" y="-6" width="5" height="4" fill="#fff"/>${wheel(-7, 4)}${wheel(7, 4)}`,
    moto: () => `<circle cx="-7" cy="3" r="4" fill="none" stroke="${K}" stroke-width="2"/><circle cx="8" cy="3" r="4" fill="none" stroke="${K}" stroke-width="2"/><path d="M-7 3 L-1 -3 H5 L8 3 M2 -3 L4 -8 H7" stroke="${K}" stroke-width="2.4" fill="none"/>`,
    bike: () => `<circle cx="-7" cy="3" r="4.5" fill="none" stroke="${K}" stroke-width="1.8"/><circle cx="8" cy="3" r="4.5" fill="none" stroke="${K}" stroke-width="1.8"/><path d="M-7 3 L-2 -5 H5 L8 3 M-2 -5 L1 3 L5 -5 M-3 -7 H0" stroke="${K}" stroke-width="1.8" fill="none"/>`,
    tractor: () => `<rect x="-6" y="-9" width="10" height="8" fill="${K}"/><rect x="-10" y="-2" width="20" height="4" fill="${K}"/><circle cx="-6" cy="4" r="5" fill="${K}"/><circle cx="8" cy="5" r="3" fill="${K}"/>`,
    cart: () => `<path d="M-12 -2 h12 M-2 -2 l6 -6 h3 l1 4 M6 -8 v-3" stroke="${K}" stroke-width="2.2" fill="none"/><circle cx="-6" cy="3" r="5" fill="none" stroke="${K}" stroke-width="2"/><path d="M4 -4 l8 0 l-1 8" stroke="${K}" stroke-width="2.4" fill="none"/>`,
    person: (k) => `<circle cx="1" cy="-10" r="2.8" fill="${k || K}"/><path d="M1 -6 L-1 2 L-5 10 M-1 2 L4 10 M0 -5 L-5 -1 M0 -5 L5 -1" stroke="${k || K}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`,
    kids: () => `<g transform="translate(-5,1) scale(.85)">${P.person()}</g><g transform="translate(6,3) scale(.7)">${P.person()}</g>`,
    train: () => `<path d="M-12 4 V-4 H-4 V-9 H0 V-4 H6 V-7 H9 V4 Z" fill="${K}"/>${wheel(-8, 5, 2.2)}${wheel(-1, 5, 2.2)}${wheel(6, 5, 2.2)}`,
    tram: () => `<rect x="-10" y="-7" width="20" height="12" rx="2" fill="${K}"/><path d="M0 -7 L-3 -12 M0 -7 L3 -12 M-5 -12 h10" stroke="${K}" stroke-width="1.5"/><rect x="-7" y="-5" width="5" height="4" fill="#fff"/><rect x="2" y="-5" width="5" height="4" fill="#fff"/>${wheel(-6, 6, 2)}${wheel(6, 6, 2)}`,
    fence: () => `<rect x="-12" y="-6" width="24" height="9" fill="${K}"/><rect x="-9" y="-4" width="3" height="5" fill="#fff"/><rect x="-2" y="-4" width="3" height="5" fill="#fff"/><rect x="5" y="-4" width="3" height="5" fill="#fff"/><path d="M-10 3 v6 M10 3 v6" stroke="${K}" stroke-width="2"/>`,
    cross: () => `<path d="M0 -12 V12 M-12 0 H12" stroke="${K}" stroke-width="4"/>`,
    xcross: () => `<path d="M-10 -10 L10 10 M10 -10 L-10 10" stroke="${K}" stroke-width="4"/>`,
    round: () => `<path d="M0 -9 A9 9 0 1 1 -9 0" stroke="${K}" stroke-width="3" fill="none"/><path d="M-12 -3 L-9 3 L-5 -2 Z" fill="${K}"/><path d="M5 -12 L0 -9 L4 -5 Z" fill="${K}"/><path d="M9 4 L5 9 L2 5Z" fill="${K}"/>`,
    lights: () => `<rect x="-5" y="-13" width="10" height="24" rx="3" fill="${K}"/><circle cy="-8" r="2.6" fill="#e33"/><circle cy="-1" r="2.6" fill="#fc0"/><circle cy="6" r="2.6" fill="#2c6"/>`,
    curveR: () => `<path d="M-4 12 V2 Q-4 -6 6 -8" stroke="${K}" stroke-width="4" fill="none"/><path d="M4 -13 L11 -8 L4 -3Z" fill="${K}"/>`,
    curveL: () => `<path d="M4 12 V2 Q4 -6 -6 -8" stroke="${K}" stroke-width="4" fill="none"/><path d="M-4 -13 L-11 -8 L-4 -3Z" fill="${K}"/>`,
    curvesR: () => `<path d="M-2 12 V6 Q-2 1 4 0 Q9 -2 3 -6 L-2 -9" stroke="${K}" stroke-width="3.4" fill="none"/><path d="M-6 -12 L1 -12 L-2 -6Z" fill="${K}"/>`,
    descent: () => `<path d="M-12 -8 L12 8 V10 H-12Z" fill="${K}"/><text x="-2" y="-1" font-size="7" font-weight="700" fill="${K}" transform="translate(4,-4)">10%</text>`,
    ascent: () => `<path d="M-12 8 L12 -8 V10 H-12Z" fill="${K}"/><text x="-10" y="-3" font-size="7" font-weight="700" fill="${K}">10%</text>`,
    slip: () => `${P.car()}<path d="M-9 8 q4 3 0 6 M-2 8 q4 3 0 6 M5 8 q4 3 0 6" stroke="${K}" stroke-width="1.5" fill="none" transform="translate(0,-3)"/>`,
    bumps: () => `<path d="M-12 6 Q-8 -4 -4 6 Q0 -4 4 6 Q8 -4 12 6" stroke="${K}" stroke-width="3" fill="none"/>`,
    gravel: () => `${P.car()}<circle cx="-3" cy="-10" r="1.6" fill="${K}"/><circle cx="2" cy="-12" r="1.4" fill="${K}"/><circle cx="7" cy="-9" r="1.6" fill="${K}"/><circle cx="11" cy="-12" r="1.2" fill="${K}"/>`,
    narrow: () => `<path d="M-6 12 V2 L-3 -4 V-12 M6 12 V2 L3 -4 V-12" stroke="${K}" stroke-width="3" fill="none"/>`,
    twoway: () => `<path d="M-5 12 V-6 M-9 -4 L-5 -11 L-1 -4Z M5 -12 V6 M1 4 L5 11 L9 4Z" stroke="${K}" stroke-width="3" fill="${K}"/>`,
    works: () => `<circle cx="-3" cy="-9" r="2.8" fill="${K}"/><path d="M-3 -5 L-1 3 L-6 10 M-1 3 L3 10 M-2 -3 L6 -6 L10 6" stroke="${K}" stroke-width="2.6" fill="none"/><path d="M-12 10 L-7 5 L-4 10Z" fill="${K}"/>`,
    cow: () => `<path d="M-11 -4 h16 l3 -3 h3 v4 l-3 2 v8 h-3 v-6 h-10 v6 h-3 v-8 z" fill="${K}"/>`,
    deer: () => `<path d="M-10 -2 h14 l3 -6 h3 l-1 5 v13 h-3 v-7 h-12 v7 h-3 v-10 z M8 -8 l-3 -5 M9 -8 l3 -5" fill="${K}" stroke="${K}" stroke-width="1.2"/>`,
    rocks: () => `<path d="M-12 12 L-4 -12 H-1 L-9 12Z" fill="${K}"/><circle cx="3" cy="-6" r="3" fill="${K}"/><circle cx="7" cy="2" r="2.4" fill="${K}"/><circle cx="2" cy="8" r="3" fill="${K}"/>`,
    wind: () => `<path d="M-12 -6 H6 q6 0 4 -5 M-12 0 H10 M-12 6 H6 q6 0 4 5" stroke="${K}" stroke-width="2.6" fill="none"/>`,
    plane: () => `<path d="M-12 2 L12 -2 M2 -2 L-4 -10 M2 -1 L-4 8 M-10 1 L-12 -4" stroke="${K}" stroke-width="3" fill="none"/>`,
    tunnel: () => `<path d="M-12 10 V0 A12 12 0 0 1 12 0 V10 H6 V2 A6 6 0 0 0 -6 2 V10Z" fill="${K}"/>`,
    excl: () => `<rect x="-2.5" y="-12" width="5" height="15" rx="2" fill="${K}"/><circle cy="8" r="3" fill="${K}"/>`,
    bridge: () => `<path d="M-12 6 H-2 L4 -8 M2 6 H12" stroke="${K}" stroke-width="3" fill="none"/><path d="M-12 9 q3 -2 6 0 q3 2 6 0 q3 -2 6 0 q3 2 6 0" stroke="${K}" stroke-width="1.5" fill="none"/>`,
    quay: () => `${P.car()}<path d="M-12 10 q3 -2 6 0 q3 2 6 0 q3 -2 6 0 q3 2 6 0" stroke="${K}" stroke-width="1.6" fill="none"/>`,
    railcross: () => `<path d="M-12 -8 L12 8 M12 -8 L-12 8" stroke="${K}" stroke-width="5"/>`,
    arrowUp: (k) => `<path d="M0 12 V-6 M-6 -2 L0 -10 L6 -2" stroke="${k || '#fff'}" stroke-width="4" fill="none" stroke-linejoin="round"/>`,
    hump: () => `<path d="M-12 8 H-6 Q0 -6 6 8 H12" stroke="${K}" stroke-width="3" fill="none"/>`
  };
  const arrow = (dirs, col) => {
    col = col || '#fff';
    const parts = [];
    const head = (x, y, a) => `<path d="M0 0 L-5 -6 M0 0 L-5 6" transform="translate(${x},${y}) rotate(${a})" stroke="${col}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
    if (dirs.includes('s')) parts.push(`<path d="M0 13 V-11" stroke="${col}" stroke-width="4"/>${head(0, -12, -90)}`);
    if (dirs.includes('r')) parts.push(`<path d="M${dirs.includes('s') ? 0 : -3} 13 V2 Q${dirs.includes('s') ? 0 : -3} -4 6 -4 H9" stroke="${col}" stroke-width="4" fill="none"/>${head(11, -4, 0)}`);
    if (dirs.includes('l')) parts.push(`<path d="M${dirs.includes('s') || dirs.includes('r') ? 0 : 3} 13 V2 Q${dirs.includes('s') || dirs.includes('r') ? 0 : 3} -4 -6 -4 H-9" stroke="${col}" stroke-width="4" fill="none"/>${head(-11, -4, 180)}`);
    return parts.join('');
  };
  const num = (n, col, sz) => `<text x="0" y="${sz ? sz / 3 : 6}" text-anchor="middle" font-size="${sz || 17}" font-weight="700" font-family="Arial,sans-serif" fill="${col || K}">${n}</text>`;
  const slash = (col) => `<path d="M-14 14 L14 -14" stroke="${col || '#d6302a'}" stroke-width="4"/>`;
  const shape = {
    warn: (pic) => `<path d="M0 -20 L21 17 H-21Z" fill="#fff" stroke="#d6302a" stroke-width="4.5" stroke-linejoin="round"/><g transform="translate(0,5) scale(.62)">${pic}</g>`,
    warnInv: (pic) => `<path d="M0 20 L21 -17 H-21Z" fill="#fff" stroke="#d6302a" stroke-width="4.5" stroke-linejoin="round"/>${pic || ''}`,
    ban: (pic) => `<circle r="19" fill="#fff" stroke="#d6302a" stroke-width="4.5"/>${pic ? `<g transform="scale(.8)">${pic}</g>` : ''}`,
    banBlue: (pic) => `<circle r="19" fill="#2b6cc4" stroke="#d6302a" stroke-width="4.5"/>${pic || ''}`,
    end: (pic) => `<circle r="20" fill="#fff" stroke="#999" stroke-width="1"/>${pic ? `<g transform="scale(.8)" opacity=".55">${pic}</g>` : ''}<path d="M-13 13 L13 -13 M-10 15 L15 -10 M-15 10 L10 -15" stroke="#333" stroke-width="1.6"/>`,
    must: (pic) => `<circle r="20" fill="#2b6cc4" stroke="#fff" stroke-width="1.5"/>${pic}`,
    info: (pic, col) => `<rect x="-19" y="-19" width="38" height="38" rx="3" fill="${col || '#2b6cc4'}" stroke="#fff" stroke-width="1.5"/>${pic}`,
    infoW: (pic) => `<rect x="-21" y="-14" width="42" height="28" rx="2" fill="#fff" stroke="#111" stroke-width="1.6"/>${pic}`,
    plate: (pic) => `<rect x="-21" y="-11" width="42" height="22" rx="2" fill="#fff" stroke="#111" stroke-width="1.6"/>${pic}`
  };
  const T = (t, y, sz, col) => `<text x="0" y="${y || 4}" text-anchor="middle" font-size="${sz || 8}" font-weight="700" font-family="Arial,sans-serif" fill="${col || K}">${t}</text>`;
  const L = [];
  const add = (c, n, f, svg, m) => L.push({ c, n, f, svg, m });

  /* 1. Warning */
  const W = (c, n, pic, m) => add(c, n, 'warn', shape.warn(pic), m);
  W('1.1', 'Железнодорожный переезд со шлагбаумом', P.fence(), 'Впереди переезд со шлагбаумом.');
  W('1.2', 'Железнодорожный переезд без шлагбаума', P.train(), 'Впереди переезд без шлагбаума: смотри на поезд сам.');
  add('1.3.1', 'Однопутная железная дорога', 'warn', `<path d="M-18 -10 L18 10 M18 -10 L-18 10" stroke="#d6302a" stroke-width="9"/><path d="M-18 -10 L18 10 M18 -10 L-18 10" stroke="#fff" stroke-width="4"/>`, 'Ставится прямо у переезда без шлагбаума с одним путём.');
  add('1.3.2', 'Многопутная железная дорога', 'warn', `<path d="M-18 -12 L18 8 M18 -12 L-18 8" stroke="#d6302a" stroke-width="9"/><path d="M-18 -12 L18 8 M18 -12 L-18 8" stroke="#fff" stroke-width="4"/><path d="M-6 14 L0 10 L6 14 M-6 18 L0 14 L6 18" stroke="#d6302a" stroke-width="3" fill="none"/>`, 'Переезд без шлагбаума, путей два и больше.');
  add('1.4', 'Приближение к железнодорожному переезду', 'warn', `<rect x="-6" y="-20" width="12" height="40" fill="#fff" stroke="#999"/><path d="M-6 -6 L6 -12 M-6 4 L6 -2 M-6 14 L6 8" stroke="#d6302a" stroke-width="4"/>`, 'Таблички с красными полосами: 3 полосы — далеко, 1 полоса — совсем близко к переезду.');
  W('1.5', 'Пересечение с трамвайной линией', P.tram(), 'Впереди рельсы трамвая.');
  W('1.6', 'Пересечение равнозначных дорог', P.cross(), 'Перекрёсток, где дороги равны: уступи тому, кто справа.');
  W('1.7', 'Пересечение с круговым движением', P.round(), 'Впереди круговое движение.');
  W('1.8', 'Светофорное регулирование', P.lights(), 'Впереди светофор.');
  W('1.9', 'Разводной мост', P.bridge(), 'Мост может подниматься.');
  W('1.10', 'Выезд на набережную', P.quay(), 'Дорога выходит к воде.');
  W('1.11.1', 'Опасный поворот', P.curveR(), 'Крутой поворот направо.');
  W('1.12.1', 'Опасные повороты', P.curvesR(), 'Несколько поворотов подряд.');
  W('1.13', 'Крутой спуск', P.descent(), 'Дорога резко идёт вниз.');
  W('1.14', 'Крутой подъём', P.ascent(), 'Дорога резко идёт вверх.');
  W('1.15', 'Скользкая дорога', P.slip(), 'Скользко: не тормози резко.');
  W('1.16', 'Неровная дорога', P.bumps(), 'Ямы и волны на дороге.');
  W('1.17', 'Выброс гравия', P.gravel(), 'Из-под колёс может лететь щебень.');
  W('1.18.1', 'Сужение дороги', P.narrow(), 'Дорога становится уже.');
  W('1.19', 'Двустороннее движение', P.twoway(), 'Начинается участок со встречным движением.');
  W('1.20', 'Пешеходный переход', P.person(), 'Впереди нерегулируемый пешеходный переход.');
  W('1.21', 'Дети', P.kids(), 'Рядом школа, садик или площадка: могут выбежать дети.');
  W('1.22', 'Пересечение с велосипедной дорожкой', P.bike(), 'Впереди велодорожка пересекает дорогу.');
  W('1.23', 'Дорожные работы', P.works(), 'Идёт ремонт дороги.');
  W('1.24', 'Перегон скота', P.cow(), 'Могут переходить коровы, овцы.');
  W('1.25', 'Дикие животные', P.deer(), 'Могут выбежать дикие животные.');
  W('1.26', 'Падение камней', P.rocks(), 'Со склона могут падать камни.');
  W('1.27', 'Боковой ветер', P.wind(), 'Сильный ветер сбоку может сдвинуть машину.');
  W('1.28', 'Низколетящие самолёты', P.plane(), 'Рядом аэродром.');
  W('1.29', 'Тоннель', P.tunnel(), 'Впереди тоннель без освещения.');
  W('1.30', 'Прочие опасности', P.excl(), 'Опасность, для которой нет отдельного знака.');
  W('1.32', 'Искусственная неровность', P.hump(), 'Впереди «лежачий полицейский».');

  /* 2. Priority */
  add('2.1', 'Главная дорога', 'prio', `<rect x="-14" y="-14" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1" transform="rotate(45)"/><rect x="-9" y="-9" width="18" height="18" fill="#f3c623" transform="rotate(45)"/>`, 'Ты едешь по главной: на перекрёстках тебе уступают.');
  add('2.2', 'Конец главной дороги', 'prio', `<rect x="-14" y="-14" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1" transform="rotate(45)"/><rect x="-9" y="-9" width="18" height="18" fill="#f3c623" transform="rotate(45)"/><path d="M-12 12 L12 -12" stroke="#111" stroke-width="3"/>`, 'Главная закончилась: дальше ты уже не главный.');
  add('2.3.1', 'Пересечение со второстепенной дорогой', 'prio', shape.warn(`<path d="M0 -12 V12 M-12 0 H12" stroke="${K}" stroke-width="2.4"/><path d="M0 -12 V12" stroke="${K}" stroke-width="5.5"/>`), 'Ты на главной, впереди перекрёсток с второстепенной.');
  add('2.3.2', 'Примыкание второстепенной дороги', 'prio', shape.warn(`<path d="M0 -12 V12" stroke="${K}" stroke-width="5.5"/><path d="M0 2 H12" stroke="${K}" stroke-width="2.4"/>`), 'Справа (или слева) примыкает второстепенная дорога.');
  add('2.4', 'Уступите дорогу', 'prio', shape.warnInv(''), 'Пропусти всех, кто едет по пересекаемой дороге.');
  add('2.5', 'Движение без остановки запрещено', 'prio', `<path d="M-8 -19 H8 L19 -8 V8 L8 19 H-8 L-19 8 V-8 Z" fill="#d6302a" stroke="#fff" stroke-width="1.5"/>${T('STOP', 4, 10, '#fff')}`, 'Обязательно полностью остановись у стоп-линии, потом уступи.');
  add('2.6', 'Преимущество встречного движения', 'prio', shape.ban(`<g transform="translate(-6,0)">${P.arrowUp('#111')}</g><g transform="translate(6,0) rotate(180)">${P.arrowUp('#d6302a')}</g>`), 'На узком месте пропусти встречных.');
  add('2.7', 'Преимущество перед встречным движением', 'prio', shape.info(`<g transform="translate(-6,0) scale(.85)">${P.arrowUp('#fff')}</g><g transform="translate(6,0) rotate(180) scale(.85)">${P.arrowUp('#d6302a')}</g>`), 'На узком месте встречные пропускают тебя.');

  /* 3. Prohibitory */
  const B = (c, n, pic, m) => add(c, n, 'ban', shape.ban(pic), m);
  add('3.1', 'Въезд запрещён', 'ban', `<circle r="20" fill="#d6302a"/><rect x="-14" y="-4" width="28" height="8" fill="#fff"/>`, '«Кирпич»: въезжать нельзя всем, кроме маршрутного транспорта.');
  B('3.2', 'Движение запрещено', '', 'Ездить нельзя, но можно тем, кто живёт или работает там, и маршрутке.');
  B('3.3', 'Движение механических ТС запрещено', `<g transform="translate(0,-4) scale(.8)">${P.car()}</g><g transform="translate(0,7) scale(.7)">${P.moto()}</g>`, 'Нельзя машинам и мотоциклам. Велосипед и мопед можно.');
  B('3.4', 'Движение грузовых автомобилей запрещено', P.truck(), 'Нельзя грузовикам тяжелее 3,5 т.');
  B('3.5', 'Движение мотоциклов запрещено', P.moto(), 'Нельзя мотоциклам.');
  B('3.6', 'Движение тракторов запрещено', P.tractor(), 'Нельзя тракторам и самоходным машинам.');
  B('3.7', 'Движение с прицепом запрещено', `<g transform="translate(-4,0) scale(.7)">${P.truck()}</g><rect x="5" y="-4" width="8" height="6" fill="${K}"/>`, 'Нельзя с прицепом и нельзя буксировать.');
  B('3.8', 'Движение гужевых повозок запрещено', P.cart(), 'Нельзя повозкам с лошадью и скоту.');
  B('3.9', 'Движение на велосипедах запрещено', P.bike(), 'Нельзя велосипедам и мопедам.');
  B('3.10', 'Движение пешеходов запрещено', P.person(), 'Пешком здесь нельзя.');
  B('3.11', 'Ограничение массы', num('5т', K, 14), 'Нельзя, если машина с грузом сейчас тяжелее указанного.');
  B('3.12', 'Ограничение массы на ось', `${num('6т', K, 12)}<path d="M-9 7 h18" stroke="${K}" stroke-width="2"/>`, 'Нельзя, если на одну ось давит больше указанного.');
  B('3.13', 'Ограничение высоты', `${num('3.5', K, 11)}<path d="M0 -15 l-4 5 h8z M0 15 l-4 -5 h8z" fill="${K}"/>`, 'Нельзя, если высота машины с грузом больше.');
  B('3.14', 'Ограничение ширины', `${num('2', K, 12)}<path d="M-15 0 l5 -4 v8z M15 0 l-5 -4 v8z" fill="${K}"/>`, 'Нельзя, если ширина больше.');
  B('3.15', 'Ограничение длины', `${num('10м', K, 11)}`, 'Нельзя, если длина больше.');
  B('3.16', 'Ограничение минимальной дистанции', `${num('70м', K, 11)}<path d="M-12 8 h24" stroke="${K}" stroke-width="2"/>`, 'Держи дистанцию не меньше указанной.');
  add('3.17.1', 'Таможня', 'ban', shape.ban(T('ТАМОЖНЯ', 3, 6)), 'Без остановки проезжать нельзя.');
  add('3.17.2', 'Опасность', 'ban', shape.ban(`<rect x="-14" y="-3" width="28" height="6" fill="#d6302a"/>`), 'Дальше нельзя никому: авария, пожар и т.п.');
  add('3.17.3', 'Контроль', 'ban', shape.ban(T('КОНТРОЛЬ', 3, 6)), 'Без остановки у поста проезжать нельзя.');
  B('3.18.1', 'Поворот направо запрещён', arrow('r', K) + slash(), 'Нельзя только направо. Прямо, налево, разворот можно.');
  B('3.18.2', 'Поворот налево запрещён', arrow('l', K) + slash(), 'Нельзя только налево. Разворот — можно, прямо и направо — можно.');
  B('3.19', 'Разворот запрещён', `<path d="M4 12 V-2 Q4 -9 -2 -9 Q-8 -9 -8 -2 V4" stroke="${K}" stroke-width="3.6" fill="none"/><path d="M-12 2 L-8 9 L-4 2Z" fill="${K}"/>${slash()}`, 'Нельзя разворачиваться. Налево можно!');
  B('3.20', 'Обгон запрещён', `<g transform="translate(-7,0) scale(.6)">${P.car('#d6302a')}</g><g transform="translate(7,0) scale(.6)">${P.car()}</g>`, 'Нельзя обгонять, кроме одиночных тихоходов (медленнее 30 км/ч).');
  add('3.21', 'Конец зоны запрещения обгона', 'end', shape.end(`<g transform="translate(-7,0) scale(.6)">${P.car()}</g><g transform="translate(7,0) scale(.6)">${P.car()}</g>`), 'Обгонять снова можно.');
  B('3.22', 'Обгон грузовым автомобилям запрещён', `<g transform="translate(-7,0) scale(.55)">${P.truck()}</g><g transform="translate(7,0) scale(.55)">${P.car()}</g>`, 'Грузовикам тяжелее 3,5 т обгонять нельзя.');
  add('3.23', 'Конец зоны запрещения обгона грузовым', 'end', shape.end(`<g transform="translate(-7,0) scale(.55)">${P.truck()}</g><g transform="translate(7,0) scale(.55)">${P.car()}</g>`), 'Грузовикам снова можно обгонять.');
  B('3.24', 'Ограничение максимальной скорости', num('40'), 'Быстрее указанного нельзя.');
  add('3.25', 'Конец ограничения максимальной скорости', 'end', shape.end(num('40', '#777')), 'Ограничение закончилось: действуют обычные скорости.');
  B('3.26', 'Подача звукового сигнала запрещена', `<path d="M-8 -4 h5 l7 -6 v20 l-7 -6 h-5z" fill="${K}"/>${slash()}`, 'Не сигналь, только если спасаешь от ДТП.');
  add('3.27', 'Остановка запрещена', 'ban', shape.banBlue(`<path d="M-13 -13 L13 13 M13 -13 L-13 13" stroke="#d6302a" stroke-width="4"/>`), 'Нельзя ни остановиться, ни стоять.');
  add('3.28', 'Стоянка запрещена', 'ban', shape.banBlue(`<path d="M-13 13 L13 -13" stroke="#d6302a" stroke-width="4"/>`), 'Стоять больше 5 минут нельзя. Остановиться — можно.');
  add('3.29', 'Стоянка запрещена по нечётным числам', 'ban', shape.banBlue(`<path d="M-13 13 L13 -13" stroke="#d6302a" stroke-width="4"/><rect x="-2" y="-8" width="4" height="16" fill="#fff"/>`), 'Одна палочка = нечётные дни (1, 3, 5…).');
  add('3.30', 'Стоянка запрещена по чётным числам', 'ban', shape.banBlue(`<path d="M-13 13 L13 -13" stroke="#d6302a" stroke-width="4"/><rect x="-6" y="-8" width="4" height="16" fill="#fff"/><rect x="2" y="-8" width="4" height="16" fill="#fff"/>`), 'Две палочки = чётные дни (2, 4, 6…).');
  add('3.31', 'Конец зоны всех ограничений', 'end', shape.end(''), 'Отменяет сразу несколько знаков: обгон, скорость, остановку и др.');
  B('3.32', 'Движение ТС с опасными грузами запрещено', `<rect x="-11" y="-7" width="22" height="14" fill="#f39a1f" stroke="${K}" stroke-width="1.5"/>`, 'Нельзя машинам с табличкой «Опасный груз».');
  B('3.33', 'Движение ТС со взрывчатыми грузами запрещено', `<path d="M0 -12 L3 -3 L11 -6 L5 2 L11 9 L1 6 L-3 13 L-4 4 L-12 4 L-6 -2 L-10 -10 L-2 -5Z" fill="${K}"/>`, 'Нельзя возить взрывчатку и легковоспламеняющееся.');

  /* 4. Mandatory */
  const M = (c, n, pic, m) => add(c, n, 'must', shape.must(pic), m);
  M('4.1.1', 'Движение прямо', arrow('s'), 'Только прямо (во двор направо — можно).');
  M('4.1.2', 'Движение направо', arrow('r'), 'Только направо.');
  M('4.1.3', 'Движение налево', arrow('l'), 'Только налево. Разворот тоже можно!');
  M('4.1.4', 'Движение прямо или направо', arrow('sr'), 'Прямо или направо.');
  M('4.1.5', 'Движение прямо или налево', arrow('sl'), 'Прямо или налево (и разворот).');
  M('4.1.6', 'Движение направо или налево', arrow('rl'), 'Направо или налево (и разворот).');
  M('4.2.1', 'Объезд препятствия справа', `<path d="M-8 -8 L6 6" stroke="#fff" stroke-width="4"/><path d="M8 -1 L8 8 L-1 8" stroke="#fff" stroke-width="4" fill="none"/>`, 'Объезжай только справа.');
  M('4.2.2', 'Объезд препятствия слева', `<path d="M8 -8 L-6 6" stroke="#fff" stroke-width="4"/><path d="M-8 -1 L-8 8 L1 8" stroke="#fff" stroke-width="4" fill="none"/>`, 'Объезжай только слева.');
  M('4.2.3', 'Объезд препятствия справа или слева', `<path d="M0 -12 V0 L-8 9 M0 0 L8 9" stroke="#fff" stroke-width="4" fill="none"/>`, 'Объезжай с любой стороны.');
  M('4.3', 'Круговое движение', `<path d="M0 -10 A10 10 0 1 1 -10 0" stroke="#fff" stroke-width="3.4" fill="none"/><path d="M-14 -2 L-10 5 L-6 -2Z M6 -14 L0 -10 L5 -6Z M10 6 L6 11 L3 6Z" fill="#fff"/>`, 'Езжай по кругу против часовой стрелки.');
  M('4.4', 'Движение легковых автомобилей', P.car('#fff'), 'Здесь можно только легковым (и грузовикам до 3,5 т, автобусам, мотоциклам).');
  M('4.5', 'Велосипедная дорожка', P.bike().replaceAll(K, '#fff'), 'Только для велосипедов и мопедов.');
  M('4.6', 'Пешеходная дорожка', P.person('#fff'), 'Только для пешеходов.');
  M('4.7', 'Ограничение минимальной скорости', num('50', '#fff'), 'Медленнее указанного нельзя.');
  add('4.8', 'Конец ограничения минимальной скорости', 'must', shape.must(num('50', '#fff')) + `<path d="M-14 14 L14 -14" stroke="#d6302a" stroke-width="4"/>`, 'Можно ехать медленнее.');
  M('4.9.1', 'Направление движения ТС с опасными грузами', arrow('s') + `<rect x="-6" y="2" width="12" height="7" fill="#f39a1f"/>`, 'Машинам с опасным грузом — только по стрелке.');

  /* 5. Information / special */
  const I = (c, n, pic, m, col) => add(c, n, 'info', shape.info(pic, col), m);
  I('5.1', 'Автомагистраль', `<path d="M-9 14 L-3 -12 M9 14 L3 -12 M0 14 V-12" stroke="#fff" stroke-width="2.4" fill="none"/><path d="M-14 -6 h28" stroke="#fff" stroke-width="2.4"/>`, 'Начало автомагистрали: свои строгие правила (раздел 16).', '#1f8a4c');
  add('5.2', 'Конец автомагистрали', 'info', shape.info(`<path d="M-9 14 L-3 -12 M9 14 L3 -12 M0 14 V-12" stroke="#fff" stroke-width="2.4" fill="none"/><path d="M-14 14 L14 -14" stroke="#d6302a" stroke-width="4"/>`, '#1f8a4c'), 'Автомагистраль закончилась.');
  I('5.3', 'Дорога для автомобилей', P.car('#fff'), 'Как автомагистраль по правилам, но без строгих требований к постройке.');
  I('5.5', 'Дорога с односторонним движением', P.arrowUp('#fff'), 'Все едут в одну сторону.');
  I('5.8.1', 'Направления движения по полосам', `<g transform="translate(-8,0) scale(.6)">${arrow('l')}</g><g transform="scale(.6)">${arrow('s')}</g><g transform="translate(8,0) scale(.6)">${arrow('sr')}</g>`, 'Какая полоса куда едет. Действует на весь перекрёсток.');
  I('5.8.3', 'Начало полосы', `<path d="M-6 14 V-12 M-10 -6 L-6 -13 L-2 -6 M6 14 V4 Q6 -2 10 -6" stroke="#fff" stroke-width="2.6" fill="none"/>`, 'Справа появилась дополнительная полоса.');
  I('5.8.5', 'Конец полосы', `<path d="M-6 14 V-12 M-10 -6 L-6 -13 L-2 -6 M6 14 V2 Q6 -4 -2 -8" stroke="#fff" stroke-width="2.6" fill="none"/>`, 'Полоса кончается: перестройся влево, уступая.');
  I('5.9', 'Полоса для маршрутных ТС', `<g transform="scale(.75) translate(0,-4)">${P.bus().replaceAll(K, '#fff').replaceAll('fill="#fff"/><rect', 'fill="#2b6cc4"/><rect')}</g><path d="M0 14 V8" stroke="#fff" stroke-width="2"/>`, 'Полоса для автобусов и троллейбусов, другим нельзя.');
  I('5.11', 'Место для разворота', `<path d="M5 12 V-2 Q5 -9 -1 -9 Q-7 -9 -7 -2 V4" stroke="#fff" stroke-width="3.4" fill="none"/><path d="M-11 2 L-7 9 L-3 2Z" fill="#fff"/>`, 'Здесь можно развернуться. Налево — нельзя!');
  I('5.15', 'Парковка (парковочное место)', T('P', 9, 26, '#fff'), 'Здесь можно поставить машину.');
  I('5.16', 'Место остановки автобуса и (или) троллейбуса', `<rect x="-15" y="-15" width="30" height="30" rx="2" fill="#fff"/><g transform="scale(.9)">${P.bus()}</g>`, 'Остановка общественного транспорта.');
  I('5.17.1', 'Подземный пешеходный переход', `<g transform="translate(0,-2)">${P.person('#fff')}</g><path d="M-14 12 h28" stroke="#fff" stroke-width="2"/><path d="M-12 4 L-6 12 M12 4 L6 12" stroke="#fff" stroke-width="2"/>`, 'Здесь переход под землёй.');
  I('5.19', 'Тупик', `<path d="M0 14 V-8" stroke="#fff" stroke-width="6"/><rect x="-10" y="-14" width="20" height="6" fill="#d6302a"/>`, 'Сквозного проезда нет.');
  add('5.22', 'Начало населённого пункта', 'town', shape.infoW(T('Алматы', 4, 9)), 'Белый знак: начинаются городские правила (60 км/ч и др.).');
  add('5.23', 'Конец населённого пункта', 'town', shape.infoW(T('Алматы', 4, 9) + `<path d="M-19 12 L19 -12" stroke="#d6302a" stroke-width="2.4"/>`), 'Городские правила закончились.');
  add('5.24', 'Начало населённого пункта (синий)', 'town', `<rect x="-21" y="-14" width="42" height="28" rx="2" fill="#2b6cc4" stroke="#fff" stroke-width="1.5"/>${T('Талгар', 4, 9, '#fff')}`, 'Синий знак: только название, городские правила НЕ действуют.');
  add('5.25', 'Конец населённого пункта (синий)', 'town', `<rect x="-21" y="-14" width="42" height="28" rx="2" fill="#2b6cc4" stroke="#fff" stroke-width="1.5"/>${T('Талгар', 4, 9, '#fff')}<path d="M-19 12 L19 -12" stroke="#d6302a" stroke-width="2.4"/>`, 'Синий знак конца: ничего не меняется.');
  I('5.33', 'Стоп-линия', `<path d="M-12 8 h24" stroke="#fff" stroke-width="4"/><g transform="translate(0,-4) scale(.6)">${P.car('#fff')}</g>`, 'Место, где останавливаться на красный.');
  I('5.38', 'Жилая зона', `<path d="M-12 12 V0 L-5 -6 L2 0 V12Z" fill="#fff"/><g transform="translate(8,2) scale(.55)">${P.person('#fff')}</g>`, 'Двор: не быстрее 20 км/ч, пешеход главный.');
  add('5.39', 'Конец жилой зоны', 'info', shape.info(`<path d="M-12 12 V0 L-5 -6 L2 0 V12Z" fill="#fff"/><path d="M-15 15 L15 -15" stroke="#d6302a" stroke-width="3.4"/>`), 'Жилая зона закончилась: при выезде уступи всем.');

  /* 6. Service */
  const S = (c, n, pic, m) => add(c, n, 'serv', `<rect x="-17" y="-21" width="34" height="42" rx="2" fill="#2b6cc4" stroke="#fff" stroke-width="1.5"/><rect x="-12" y="-16" width="24" height="24" fill="#fff"/><g transform="translate(0,-4) scale(.75)">${pic}</g>`, m);
  S('6.1', 'Пункт медицинской помощи', `<path d="M-4 -12 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8z" fill="#d6302a"/>`, 'Первая медицинская помощь.');
  S('6.3', 'Автозаправочная станция', `<rect x="-8" y="-12" width="12" height="22" fill="${K}"/><rect x="-6" y="-9" width="8" height="6" fill="#fff"/><path d="M4 -6 h4 v12" stroke="${K}" stroke-width="2" fill="none"/>`, 'АЗС.');
  S('6.4', 'Техническое обслуживание', `<path d="M-10 10 L4 -4 M2 -10 a6 6 0 1 0 8 8" stroke="${K}" stroke-width="3.6" fill="none"/>`, 'Ремонт машин.');
  S('6.7', 'Пункт питания', `<path d="M-7 -12 v10 M-10 -12 v6 a3 3 0 0 0 6 0 v-6 M-7 -2 v14 M6 -12 v24 M6 -12 q5 4 0 12" stroke="${K}" stroke-width="2.2" fill="none"/>`, 'Кафе.');
  S('6.11', 'Место отдыха', `<path d="M0 -13 L-9 3 H9Z M0 3 V12" stroke="${K}" stroke-width="2.4" fill="${K}"/>`, 'Площадка для отдыха.');
  S('6.12', 'Пост дорожной полиции', T('ДП', 5, 12), 'Стационарный пост полиции.');

  /* 7. Plates */
  const PL = (c, n, pic, m) => add(c, n, 'plate', shape.plate(pic), m);
  PL('7.1.1', 'Расстояние до объекта', T('150 м', 4, 10), 'Сколько метров до опасного места или запрета.');
  PL('7.2.1', 'Зона действия', `<path d="M-14 -5 V5 M14 -5 V5 M-14 0 H14" stroke="${K}" stroke-width="1.5"/>${T('500 м', -1, 8)}`, 'Длина опасного участка.');
  PL('7.2.2', 'Зона действия (вперёд)', `<path d="M0 8 V-8 M-4 -4 L0 -9 L4 -4" stroke="${K}" stroke-width="1.8" fill="none"/>${T('50м', 4, 7).replace('x="0"', 'x="11"')}`, 'Запрет остановки/стоянки действует столько метров вперёд.');
  PL('7.2.3', 'Зона действия (конец)', `<path d="M0 -8 V8 M-4 4 L0 9 L4 4" stroke="${K}" stroke-width="1.8" fill="none"/>`, 'Стрелка вниз: здесь зона запрета заканчивается.');
  PL('7.2.4', 'Зона действия (вы в зоне)', `<path d="M0 -9 V9 M-4 -4 L0 -9 L4 -4 M-4 4 L0 9 L4 4" stroke="${K}" stroke-width="1.8" fill="none"/>`, 'Ты всё ещё в зоне запрета.');
  PL('7.3.1', 'Направление действия', `<path d="M-12 0 H12 M-8 -4 L-13 0 L-8 4 M8 -4 L13 0 L8 4" stroke="${K}" stroke-width="2" fill="none"/>`, 'Знак действует в стороны, куда смотрят стрелки.');
  PL('7.4.1', 'Вид ТС: грузовые', `<g transform="scale(.7)">${P.truck()}</g>`, 'Знак — только для грузовиков.');
  PL('7.5.1', 'Субботние, воскресные и праздничные дни', `<path d="M0 -8 V8 M-7 -4 L7 4 M7 -4 L-7 4" stroke="#d6302a" stroke-width="2.4"/>`, 'Знак работает только в выходные и праздники.');
  PL('7.5.2', 'Рабочие дни', `<path d="M-9 -6 h18 v12 h-18z M-9 -2 h18" stroke="${K}" stroke-width="1.6" fill="none"/>`, 'Знак работает только в рабочие дни.');
  PL('7.5.4', 'Время действия', T('8.00–17.30', 4, 8), 'Знак работает только в это время.');
  PL('7.12', 'Опасная обочина', `<path d="M-14 6 L-2 6 L4 -2 L14 -2" stroke="${K}" stroke-width="2" fill="none"/>`, 'Съезд на обочину опасен.');
  PL('7.13', 'Направление главной дороги', `<path d="M0 9 V0 H10" stroke="${K}" stroke-width="3.4" fill="none"/><path d="M-10 0 H0 V-9" stroke="${K}" stroke-width="1.2" fill="none"/>`, 'Жирная линия показывает, куда поворачивает главная.');
  PL('7.15', 'Слепые пешеходы', `<g transform="scale(.6)">${P.person()}</g><path d="M4 -2 L9 8" stroke="${K}" stroke-width="1.5"/>`, 'Здесь переходят незрячие люди.');
  PL('7.16', 'Влажное покрытие', `<path d="M-8 -6 q2 4 0 6 M0 -6 q2 4 0 6 M8 -6 q2 4 0 6 M-12 6 h24" stroke="${K}" stroke-width="1.6" fill="none"/>`, 'Знак действует, только когда дорога мокрая.');
  PL('7.17', 'Инвалиды', `<circle cx="-1" cy="-7" r="2" fill="${K}"/><path d="M-1 -4 v6 h6 l2 5 M3 2 a5 5 0 1 1 -8 -2" stroke="${K}" stroke-width="1.8" fill="none"/>`, 'Место только для машин со знаком «Инвалид».');
  PL('7.18', 'Кроме инвалидов', T('кроме', -1, 7) + `<g transform="translate(10,3) scale(.6)"><circle cx="-1" cy="-7" r="2" fill="${K}"/><path d="M-1 -4 v6 h6" stroke="${K}" stroke-width="1.8" fill="none"/></g>`, 'На машины со знаком «Инвалид» знак не действует.');

  const map = {}; L.forEach(s => map[s.c] = s);
  window.SIGNS = {
    list: L, get: c => map[c],
    svg: c => (map[c] ? map[c].svg : `<circle r="20" fill="#eee"/>${T(c, 4, 10)}`),
    html: (c, size) => `<svg class="sg" viewBox="-24 -24 48 48" width="${size || 56}" height="${size || 56}" role="img" aria-label="Знак ${c} ${map[c] ? map[c].n : ''}">${(map[c] ? map[c].svg : '')}</svg>`,
    fam: { warn: 'Предупреждающие', prio: 'Приоритета', ban: 'Запрещающие', end: 'Запрещающие', must: 'Предписывающие', info: 'Особых предписаний и информационные', town: 'Особых предписаний и информационные', serv: 'Сервиса', plate: 'Таблички' }
  };
})();
