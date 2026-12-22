/* Всё, что меняется без верстальщика, лежит здесь. */
const CONFIG = {
  leadTelegram: 'kate_cbdo',   // кому открывается готовая заявка
  webhook: 'https://script.google.com/macros/s/AKfycbx5SDmCayEo35iqq-7kCYyrNhoyYerBqNsWbNTE87QXE8iXjcEX8wi9XtvRJlKH5ceaKA/exec', // адрес Google Apps Script (…/exec): заявка пишется в таблицу, даже если человек не нажал «Отправить»
  pixelId: '1135387395735276',               // Meta Pixel ID: PageView, Contact, Lead
  // Страны — двухбуквенные коды из countries.js, названия на трёх языках подставятся сами
  geo: {
    asia:   ['IN', 'BD', 'MY', 'LK', 'TH', 'JO', 'BH', 'SY'],
    africa: ['EG', 'DZ', 'MA', 'CI', 'BF', 'CM', 'ZM'],
    latam:  ['AR', 'BO', 'PA'],
    cis:    ['KG'],
  },
  hotGeo: ['EG', 'PA', 'BO', 'AR'],
  sources: ['Facebook Ads', 'Google {and} Bing Ads', 'UAC', 'TikTok Ads', 'Telegram Ads', 'In-app', 'iOS {and} Android', 'SEO', 'ASO', 'Push, pops, {banners}'],
  // Тексты менеджеров: [ru, uk, en]. Факты — из их Instagram, ссылки ведут на первоисточник.
  managers: [
    {
      pic: 'kate', nick: 'smetanjohnny', role: 'Managing Director',
      name: ['Катя Сметанкина', 'Катя Сметанкіна', 'Kate Smetankina'],
      bio: [
        'В iGaming 10 лет. Начинала с PPC, сегодня управляет Easy Traff. На SiGMA Rome модерировала панель Affiliate Grand Slam.',
        'В iGaming 10 років. Починала з PPC, сьогодні керує Easy Traff. На SiGMA Rome модерувала панель Affiliate Grand Slam.',
        '10 years in iGaming. She started in PPC and now runs Easy Traff. At SiGMA Rome she moderated an Affiliate Grand Slam panel.'],
      links: [
        ['yosa_live/reel/DaNu1uSopAk', 'Подкаст WITHOUT NDA на YOSA: 10 лет в iGaming и команда мечты', 'Подкаст WITHOUT NDA на YOSA: 10 років в iGaming і команда мрії', 'WITHOUT NDA podcast on YOSA: 10 years in iGaming and building a dream team'],
        ['mlln.media/p/DgxLZmptK2o', 'Million Media: как управлять командой без тотального контроля', 'Million Media: як керувати командою без тотального контролю', 'Million Media: how to run a team without controlling everything'],
        ['easy.traff/reel/Dfm2x8nOpyg', 'Итоги SiGMA Rome: 40 встреч с партнёрами и панель AGS', 'Підсумки SiGMA Rome: 40 зустрічей з партнерами і панель AGS', 'SiGMA Rome recap: 40 partner meetings and the AGS panel'],
      ],
    },
    {
      pic: 'katerina', nick: 'kate_cbdo', role: 'CBDO',
      name: ['Катерина', 'Катерина', 'Katerina'],
      bio: [
        'Отвечает за партнёрства и строит те, что работают вдолгую. Рассказывает о трафике, деньгах и управленческих решениях.',
        'Відповідає за партнерства і будує їх надовго. Розповідає про трафік, гроші та управлінські рішення.',
        'Runs partnerships and builds the ones that last. Talks about traffic, money and management decisions.'],
      links: [
        ['kate.makarchik/reel/Dg7dLxktcK5', 'Бразилия после бана: куда мигрируют бюджеты и команды', 'Бразилія після бану: куди мігрують бюджети та команди', 'Brazil after the ban: where budgets and teams are moving'],
      ],
    },
    {
      pic: 'marina', nick: 'Mari_media1', role: 'Affiliate Manager',
      name: ['Марина', 'Марина', 'Marina'],
      bio: [
        'Проводит партнёров через онбординг и оценивает качество трафика. Представляла Easy Traff на SBC Summit в Лиссабоне.',
        'Проводить партнерів через онбординг і оцінює якість трафіку. Представляла Easy Traff на SBC Summit у Лісабоні.',
        'Takes partners through onboarding and reviews traffic quality. She represented Easy Traff at SBC Summit in Lisbon.'],
      links: [
        ['easy.traff/reel/Dcv__FkKgrn', 'Как мы понимаем, что трафик качественный', 'Як ми розуміємо, що трафік якісний', 'How we tell that traffic is good'],
        ['easy.traff/reel/DdZKxVgq4Hp', 'Онбординг: что рассказать на старте, чтобы получить связку', 'Онбординг: що розповісти на старті, щоб отримати зв’язку', 'Onboarding: what to share at the start to get a working setup'],
        ['dgp.club/reel/DeO5C--tup9', 'DGP Club: как AI меняет работу медиабайера и менеджера', 'DGP Club: як AI змінює роботу медіабаєра і менеджера', 'DGP Club: how AI changes the job of buyers and managers'],
      ],
    },
    {
      pic: 'valeria', nick: 'Valeriia_Aff', role: 'Affiliate Manager',
      name: ['Валерия', 'Валерія', 'Valeria'],
      bio: [
        'Подбирает бренд и оффер под твоё гео и источник, помогает с запуском. Встречалась с партнёрами на SiGMA Rome.',
        'Підбирає бренд і офер під твоє гео і джерело, допомагає із запуском. Зустрічалася з партнерами на SiGMA Rome.',
        'Matches a brand and an offer to your GEO and source and helps with the launch. Met partners at SiGMA Rome.'],
      links: [],
    },
  ],
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

/* ---------- язык: ?lang=uk важнее сохранённого выбора, по умолчанию русский ---------- */
const LANGS = ['ru', 'uk', 'en'];
const params = new URLSearchParams(location.search);
const saved = (() => { try { return localStorage.getItem('lang'); } catch { return null; } })();
let lang = [params.get('lang'), saved].find(l => LANGS.includes(l)) || 'ru';
PAGE.ru = Object.fromEntries($$('[data-i]').map(n => [n.dataset.i, n.innerHTML]));
const L = () => LANGS.indexOf(lang);
const t = (key, x) => DYN[lang][key].replace('{x}', x ?? '');

/* ---------- страны ---------- */
const countryName = (code, l = L()) => COUNTRIES[code]?.[3 + l];
const norm = s => s.trim().toLowerCase().replace(/[’`ʼ]/g, "'").replace(/ё/g, 'е').replace(/\s+/g, ' ');
const byName = new Map();
Object.entries(COUNTRIES).forEach(([c, v]) => [3, 4, 5].forEach(i => byName.set(norm(v[i]), c)));
Object.entries(COUNTRY_ALIAS).forEach(([n, c]) => byName.set(norm(n), c));
const toCode = s => byName.get(norm(s));

/* ---------- Meta Pixel ---------- */
if (CONFIG.pixelId) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', CONFIG.pixelId);
  fbq('track', 'PageView');
}
const track = (name, data, opt) => window.fbq && fbq('track', name, data, opt);

/* ---------- чипы ---------- */
const geoIn = $('#f-geo'), tgIn = $('#f-tg'), noGeo = $('#f-nogeo');
const picked = new Set();               // индексы CONFIG.sources
const sourceName = i => CONFIG.sources[i].replace('{and}', t('and_')).replace('{banners}', t('banners'));
const chip = (key, hot) => { const b = el('button', { type: 'button', className: 'chip' + (hot ? ' chip--hot' : '') }); b.dataset.key = key; b.setAttribute('aria-pressed', 'false'); return b; };

for (const [region, codes] of Object.entries(CONFIG.geo)) {
  const h = el('h3'); h.dataset.region = region;
  $('#geo-groups').append(el('div', { className: 'geo__group' }, h, el('div', { className: 'chips' }, ...codes.map(c => chip(c, CONFIG.hotGeo.includes(c))))));
}
$('#geo-form').append(...[...new Set([...CONFIG.hotGeo, ...Object.values(CONFIG.geo).flat()])].map(c => chip(c)));
['#src-big', '#src-form'].forEach(id => $(id).append(...CONFIG.sources.map((_, i) => chip(i))));

/* Гео: поле в заявке — единственный источник правды, чипы и планета его повторяют */
const geoList = () => geoIn.value.split(/[,;\n]/).map(s => s.trim()).filter(Boolean);
const geoCodes = () => geoList().map(toCode).filter(Boolean);
const syncGeo = () => {
  const v = geoCodes();
  $$('#geo-groups .chip, #geo-form .chip').forEach(b => b.setAttribute('aria-pressed', v.includes(b.dataset.key)));
  showGeoPick();
  window.globe?.set(v);
};
/* Список гео в заявке: сам открывается, если наверху ничего не выбрали; открывшись, не прячется под рукой */
let geoOpen = false;
const showGeoPick = () => {
  const empty = !geoList().length;
  $('#geo-pick').hidden = !(empty || geoOpen);
  $('#geo-pick p').hidden = !empty;
  $('#geo-more').hidden = empty || geoOpen;
};
const toggleGeo = code => {
  const l = geoList(), i = l.findIndex(x => toCode(x) === code);
  i < 0 ? l.push(countryName(code)) : l.splice(i, 1);
  geoIn.value = l.join(', ');
  if (i < 0) noGeo.checked = false;
  syncGeo(); refresh(); recheck('geo');
  if (i < 0) window.globe?.focus(code);
};
$('#geo-groups').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) toggleGeo(b.dataset.key); });
$('#geo-form').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { geoOpen = true; toggleGeo(b.dataset.key); } });
$('#geo-more').addEventListener('click', () => { geoOpen = true; showGeoPick(); $('#geo-form .chip').focus(); });

const syncSources = () => $$('#src-big .chip, #src-form .chip').forEach(x => x.setAttribute('aria-pressed', picked.has(+x.dataset.key)));
$$('#src-big, #src-form').forEach(box => box.addEventListener('click', e => {
  const b = e.target.closest('.chip');
  if (!b) return;
  const k = +b.dataset.key;
  picked.has(k) ? picked.delete(k) : picked.add(k);
  syncSources(); refresh(); recheck('src');
}));

/* ---------- вкладки: общая логика стрелок ---------- */
const arrows = (box, pick) => box.addEventListener('keydown', e => {
  const tabs = $$('[role=tab]', box), i = tabs.indexOf(document.activeElement);
  const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (to === undefined || i < 0) return;
  e.preventDefault();
  const n = (to + tabs.length) % tabs.length;
  pick(n); $$('[role=tab]', box)[n].focus();
});

/* Соло / команда */
const whoBox = $('.who .seg'), whoTabs = $$('[role=tab]', whoBox);
const setWho = who => {
  whoTabs.forEach(x => {
    const on = x.dataset.who === who;
    x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
    $('#' + x.getAttribute('aria-controls')).hidden = !on;
  });
  $('#pic-solo').hidden = who !== 'solo';
  $('#pic-team').hidden = who !== 'team';
  $$('[name=who]').forEach(r => { r.checked = r.value === who; });
  refresh();
};
whoTabs.forEach(x => x.addEventListener('click', () => setWho(x.dataset.who)));
arrows(whoBox, n => setWho(whoTabs[n].dataset.who));
$$('[name=who]').forEach(r => r.addEventListener('change', () => setWho(r.value)));

/* Менеджеры */
let current = 0;
const teamTabs = $('#team-tabs'), teamPanel = $('#team-panel');
CONFIG.managers.forEach((m, i) => {
  const b = el('button', { type: 'button', id: 'tab-' + m.pic },
    el('img', { src: `assets/img/${m.pic}-sm.webp`, alt: '', width: 56, height: 56, loading: 'lazy' }), el('span', {}, el('b'), el('i', { textContent: m.role })));
  b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'team-panel');
  b.addEventListener('click', () => { setManager(i); teamTabs.scrollTo({ left: b.offsetLeft - teamTabs.offsetLeft - 24, behavior: 'smooth' }); });
  teamTabs.append(b);
});
function setManager(i) {
  current = i;
  const m = CONFIG.managers[i], k = L();
  $$('[role=tab]', teamTabs).forEach((b, n) => {
    b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1;
    $('b', b).textContent = CONFIG.managers[n].name[k].split(' ')[0];
  });
  teamPanel.setAttribute('aria-labelledby', 'tab-' + m.pic);
  const write = el('a', { className: 'btn btn--ink', href: 'https://t.me/' + m.nick, target: '_blank', rel: 'noopener', textContent: t('write') });
  write.dataset.tg = 'team_' + m.pic;
  const body = el('div', { className: 'team__body' },
    el('h3', { textContent: m.name[k] }), el('p', { className: 'team__role', textContent: m.role }), el('p', { className: 'lead', textContent: m.bio[k] }));
  if (m.links.length) body.append(el('h4', { textContent: t('where') }), el('ul', {}, ...m.links.map(x =>
    el('li', {}, el('a', { href: `https://www.instagram.com/${x[0]}/`, target: '_blank', rel: 'noopener', textContent: x[k + 1] })))));
  body.append(write);
  teamPanel.replaceChildren(el('img', { src: `assets/img/${m.pic}.webp`, alt: m.name[k], width: 720, height: 720, loading: 'lazy' }), body);
}
arrows(teamTabs, setManager);

/* ---------- клики в Telegram ---------- */
$$('[data-tg]').forEach(a => { if (!a.dataset.tg.startsWith('team_')) a.href = 'https://t.me/' + CONFIG.leadTelegram; });
document.addEventListener('click', e => { const a = e.target.closest('[data-tg]'); if (a) track('Contact', { content_name: a.dataset.tg }); });

/* ---------- проверка полей ---------- */
const cleanNick = s => s.trim().replace(/^(https?:\/\/)?(www\.)?(t\.me|telegram\.me)\//i, '').replace(/^@+/, '').replace(/[/?].*$/, '');
const isPhone = s => /^\+?[\d\s().-]+$/.test(s.trim()) && /\d/.test(s);
const phone = s => { const d = s.replace(/\D/g, ''); return '+' + (s.trim().startsWith('00') ? d.slice(2) : d); };

// расстояние с учётом перестановки соседних букв: «Индяи» -> «Индия»
const distance = (a, b) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const c = a[i - 1] === b[j - 1] ? 0 : 1;
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
};
const guess = s => {
  const n = norm(s);
  if (n.length < 4 || toCode(s)) return null;
  let best = null, min = n.length > 6 ? 3 : 2;
  byName.forEach((code, name) => { if (Math.abs(name.length - n.length) < min) { const d = distance(n, name); if (d < min) { min = d; best = code; } } });
  return best;
};

const RULES = {
  src: () => picked.size ? '' : t('e_src'),
  geo: () => {
    if (noGeo.checked) return '';
    const l = geoList();
    if (!l.length) return t('e_geo');
    const bad = l.find(x => !/^[\p{L}\d][\p{L}\d\s'’.()+/-]{1,40}$/u.test(x) || !/\p{L}/u.test(x));
    return bad ? t('e_geo_bad', bad.slice(0, 24)) : '';
  },
  tg: () => {
    const raw = tgIn.value.trim();
    if (!raw) return t('e_tg');
    if (isPhone(raw)) { const d = phone(raw).length - 1; return d >= 10 && d <= 15 && !/^\+0/.test(phone(raw)) ? '' : t('e_tg_phone'); }
    const n = cleanNick(raw);
    if (/[а-яёіїєґ]/i.test(n)) return t('e_tg_cyr');
    if (/[^a-z0-9_]/i.test(n)) return t('e_tg_chars');
    if (!/^[a-z]/i.test(n)) return t('e_tg_start');
    if (n.length < 4) return t('e_tg_short');
    if (n.length > 32) return t('e_tg_long');
    if (/__|_$/.test(n)) return t('e_tg_us');
    if (CONFIG.managers.some(m => m.nick.toLowerCase() === n.toLowerCase())) return t('e_tg_own');
    return '';
  },
};
const FIELD = { src: $('#fs-src'), geo: geoIn, tg: tgIn };
const shown = new Set();                // поля, где ошибку уже показали: их перепроверяем на лету
const check = k => {
  const msg = RULES[k]();
  shown.add(k);
  $('#err-' + k).textContent = msg;
  msg ? FIELD[k].setAttribute('aria-invalid', 'true') : FIELD[k].removeAttribute('aria-invalid');
  return !msg;
};
function recheck(k) { if (shown.has(k)) check(k); if (k === 'geo') suggest(); }
function suggest() {
  const box = $('#fix-geo'), l = geoList();
  // последнее слово не трогаем, пока человек его набирает
  const i = l.findIndex((x, n) => !(document.activeElement === geoIn && n === l.length - 1) && guess(x));
  box.replaceChildren();
  if (i < 0) return;
  const code = guess(l[i]), b = el('button', { type: 'button', textContent: t('fix', countryName(code)) });
  b.addEventListener('click', () => { l[i] = countryName(code); geoIn.value = l.join(', '); syncGeo(); refresh(); recheck('geo'); geoIn.focus(); });
  box.append(b);
}
geoIn.addEventListener('input', () => { geoOpen ||= !$('#geo-pick').hidden; if (geoIn.value.trim()) noGeo.checked = false; syncGeo(); refresh(); recheck('geo'); });
geoIn.addEventListener('blur', () => { if (geoIn.value.trim()) check('geo'); setTimeout(suggest); });
noGeo.addEventListener('change', () => { refresh(); noGeo.checked ? check('geo') : recheck('geo'); });
tgIn.addEventListener('input', () => { refresh(); recheck('tg'); });
tgIn.addEventListener('blur', () => {
  if (!tgIn.value.trim()) return;
  if (check('tg')) tgIn.value = isPhone(tgIn.value) ? phone(tgIn.value) : '@' + cleanNick(tgIn.value);
  refresh();
});

/* ---------- заявка ---------- */
const contact = () => { const v = tgIn.value.trim(); return !v ? '' : isPhone(v) ? phone(v) : '@' + cleanNick(v); };
const leadText = () => [
  t('m_hi'),
  `${t('m_who')}: ${t($('[name=who]:checked').value === 'team' ? 'm_team' : 'm_solo')}`,
  `${t('m_src')}: ${[...picked].map(sourceName).join(', ') || '…'}`,
  `${t('m_geo')}: ${geoList().join(', ') || (noGeo.checked ? t('m_nogeo') : '…')}`,
  `${t('m_tg')}: ${contact() || '…'}`,
].join('\n');

// пишет заявку в таблицу, при сбое пробует ещё дважды; дубли отсекает event_id на стороне скрипта
async function save(body, id) {
  for (const wait of [0, 1500, 5000]) {
    if (wait) await new Promise(r => setTimeout(r, wait)); // первая попытка — сразу, до перехода в Telegram
    try {
      const r = await (await fetch(CONFIG.webhook, { method: 'POST', body, keepalive: true })).json();
      if (r.ok) { savedId = id; showDone(); return; }
      if (r.error === 'bad_request') return;
    } catch {}
  }
}

const form = $('#lead'), sendBtn = $('#lead [type=submit]');
let lastSent = '', lastId = '', savedId = '', chat = '';
function showDone() {
  $('#done').replaceChildren(t(lastId === savedId ? 'saved' : 'done') + ' ', el('a', { href: chat, target: '_blank', rel: 'noopener', textContent: t('again') }));
  $('#insta').hidden = false;
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const bad = Object.keys(RULES).filter(k => !check(k));
  suggest();
  if (bad.length) { (bad[0] === 'src' ? $('#src-form .chip') : FIELD[bad[0]]).focus(); return; }
  if (form.website.value) return;       // ловушка для ботов

  const text = leadText();
  const url = `https://t.me/${CONFIG.leadTelegram}?text=${encodeURIComponent(text)}`;
  if (text !== lastSent) {              // повторный клик не создаёт вторую заявку
    lastSent = text;
    const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    lastId = id;
    if (CONFIG.webhook) {
      const body = new URLSearchParams({
        who: $('[name=who]:checked').value, sources: [...picked].map(sourceName).join(', '),
        geo: geoList().join(', ') || 'Не обрав, підібрати', geo_codes: geoCodes().join(','), telegram: contact(),
        lang, event_id: id,
      });
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].forEach(k => params.get(k) && body.set(k, params.get(k)));
      save(body, id);
    }
    track('Lead', { content_name: $('[name=who]:checked').value }, { eventID: id });
  }
  sendBtn.disabled = true; setTimeout(() => { sendBtn.disabled = false; }, 2000);
  chat = url; showDone();
  if (!window.open(url, '_blank')) location.href = url;
});

$('#insta-btn').addEventListener('click', () => window.fbq && fbq('trackCustom', 'InstagramClick', { content_name: 'after_lead' }));

/* ---------- нижняя кнопка на мобильном и черновик сообщения ---------- */
const dock = $('#dock');
function refresh() {
  const n = picked.size + geoList().length;
  dock.textContent = n ? t('dock', n) : PAGE[lang].cta;
  $('#draft').textContent = leadText();
}
const seen = new Map();
const io = new IntersectionObserver(es => {
  es.forEach(x => seen.set(x.target.id, x.isIntersecting));
  dock.classList.toggle('on', !seen.get('hero') && !seen.get('brief'));
});
io.observe($('#hero')); io.observe($('#brief'));

/* ---------- смена языка ---------- */
function setLang(l, save) {
  const codes = geoList().map(x => toCode(x) || x);
  lang = l;
  document.documentElement.lang = l;
  document.title = t('title');
  $$('[data-i]').forEach(n => { n.innerHTML = PAGE[l][n.dataset.i]; });
  $$('[data-region]').forEach(n => { n.textContent = t(n.dataset.region); });
  $$('#geo-groups .chip, #geo-form .chip').forEach(b => { b.textContent = countryName(b.dataset.key); });
  $$('#src-big .chip, #src-form .chip').forEach(b => { b.textContent = sourceName(+b.dataset.key); });
  $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  geoIn.placeholder = t('ph_geo'); tgIn.placeholder = t('ph_tg');
  geoIn.value = codes.map(c => countryName(c) || c).join(', ');
  if (chat) showDone();
  shown.forEach(check); suggest();
  setManager(current); syncGeo(); refresh();
  if (!save) return;
  try { localStorage.setItem('lang', l); } catch {}
  params.set('lang', l);
  history.replaceState(null, '', `?${params}${location.hash}`);
}
$('#lang').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setLang(b.dataset.lang, true); });
setLang(lang);
setWho('solo');
// переводы меняют высоту блоков, поэтому переход по якорю (#geo, #models) повторяем после загрузки
if (location.hash.length > 1) addEventListener('load', () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }));
