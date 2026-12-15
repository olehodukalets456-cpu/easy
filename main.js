/* Всё, что меняется без верстальщика, лежит здесь. */
const CONFIG = {
  leadTelegram: 'kate_cbdo',   // кому открывается готовая заявка
  webhook: '',                 // Make.com webhook: заявка сохранится, даже если человек не нажал «Отправить»
  pixelId: '',                 // Meta Pixel ID: PageView, Contact, Lead
  managers: [
    { name: 'Kate',     role: 'Managing Director', nick: 'smetanjohnny',     pic: 'kate' },
    { name: 'Katerina', role: 'CBDO',              nick: 'kate_cbdo',        pic: 'katerina' },
    { name: 'Marina',   role: 'Affiliate Manager', nick: 'Mari_media1',      pic: 'marina' },
    { name: 'Valeria',  role: 'Affiliate Manager', nick: 'Valeriia_Aff',     pic: 'valeria' },
    { name: 'Elena',    role: 'Affiliate Manager', nick: 'Elena_aff_1' },
    { name: 'Eva',      role: 'Affiliate Manager', nick: 'Eva_affiliate_1x' },
  ],
  geo: {
    'Азия':   ['Индия', 'Бангладеш', 'Малайзия', 'Шри-Ланка', 'Таиланд', 'Иордания', 'Бахрейн', 'Сирия'],
    'Африка': ['Египет', 'Алжир', 'Марокко', 'Кот-д’Ивуар', 'Буркина-Фасо', 'Камерун', 'Замбия'],
    'ЛатАм':  ['Аргентина', 'Боливия', 'Панама'],
    'СНГ':    ['Кыргызстан'],
  },
  hotGeo: ['Египет', 'Панама', 'Боливия', 'Аргентина'],
  sources: ['Facebook Ads', 'Google и Bing Ads', 'UAC', 'TikTok Ads', 'Telegram Ads', 'In-app', 'iOS и Android', 'SEO', 'ASO', 'Push, pops, баннеры'],
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const geoIn = $('#f-geo');
const picked = new Set();

/* Meta Pixel */
if (CONFIG.pixelId) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', CONFIG.pixelId);
  fbq('track', 'PageView');
}
const track = (name, data, opt) => window.fbq && fbq('track', name, data, opt);

/* Чипы */
const chip = (text, hot) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip' + (hot ? ' chip--hot' : '');
  b.textContent = text;
  b.setAttribute('aria-pressed', 'false');
  return b;
};

for (const [region, list] of Object.entries(CONFIG.geo)) {
  const g = document.createElement('div');
  g.className = 'geo__group';
  const h = document.createElement('h3');
  h.textContent = region;
  const c = document.createElement('div');
  c.className = 'chips';
  list.forEach(n => c.append(chip(n, CONFIG.hotGeo.includes(n))));
  g.append(h, c);
  $('#geo-groups').append(g);
}
['#src-big', '#src-form'].forEach(id => CONFIG.sources.forEach(s => $(id).append(chip(s))));

/* Гео: поле в заявке — единственный источник правды, чипы его повторяют */
const geoList = () => geoIn.value.split(',').map(s => s.trim()).filter(Boolean);
const syncGeo = () => {
  const v = geoList().map(s => s.toLowerCase());
  $$('#geo-groups .chip').forEach(b => b.setAttribute('aria-pressed', v.includes(b.textContent.toLowerCase())));
  window.globe?.set(geoList());
};
const toggleGeo = n => {
  const l = geoList(), i = l.findIndex(x => x.toLowerCase() === n.toLowerCase());
  i < 0 ? l.push(n) : l.splice(i, 1);
  geoIn.value = l.join(', ');
  syncGeo(); dockText();
  if (i < 0) window.globe?.focus(n);
};
$('#geo-groups').addEventListener('click', e => {
  const b = e.target.closest('.chip');
  if (b) toggleGeo(b.textContent);
});
geoIn.addEventListener('input', () => { syncGeo(); dockText(); });

/* Источники: две группы чипов, одно состояние */
$$('#src-big, #src-form').forEach(box => box.addEventListener('click', e => {
  const b = e.target.closest('.chip');
  if (!b) return;
  const n = b.textContent;
  picked.has(n) ? picked.delete(n) : picked.add(n);
  $$('#src-big .chip, #src-form .chip').forEach(x => x.setAttribute('aria-pressed', picked.has(x.textContent)));
  $('#err-src').textContent = '';
  dockText();
}));

/* Соло / команда */
const tabs = $$('[role=tab]');
const setWho = who => {
  tabs.forEach(t => {
    const on = t.dataset.who === who;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    $('#' + t.getAttribute('aria-controls')).hidden = !on;
  });
  $('#pic-solo').hidden = who !== 'Соло';
  $('#pic-team').hidden = who !== 'Команда';
  $$('[name=who]').forEach(r => { r.checked = r.value === who; });
  dockText();
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => setWho(t.dataset.who));
  t.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = tabs[1 - i];
    setWho(n.dataset.who); n.focus();
  });
});
$$('[name=who]').forEach(r => r.addEventListener('change', () => setWho(r.value)));

/* Менеджеры и проверка ника */
CONFIG.managers.forEach(m => {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.href = 'https://t.me/' + m.nick; a.target = '_blank'; a.rel = 'noopener'; a.dataset.tg = 'team';
  const i = document.createElement('img');
  i.src = m.pic ? `assets/img/${m.pic}.webp` : 'assets/favicon.svg';
  i.alt = ''; i.width = i.height = 96; i.loading = 'lazy';
  if (!m.pic) i.className = 'nopic';
  const d = document.createElement('div');
  [['strong', m.name], ['span', m.role], ['em', '@' + m.nick]].forEach(([t, x]) => {
    const n = document.createElement(t); n.textContent = x; d.append(n);
  });
  a.append(i, d); li.append(a); $('#team-list').append(li);
});
const cleanNick = s => s.trim().replace(/^(https?:\/\/)?(t\.me|telegram\.me)\//i, '').replace(/^@/, '').replace(/[/?].*$/, '');
$('#check').addEventListener('submit', e => {
  e.preventDefault();
  const n = cleanNick($('#check-in').value), out = $('#check-out');
  out.className = '';
  if (!n) { out.textContent = 'Вставь ник, например @kate_cbdo.'; return; }
  const m = CONFIG.managers.find(x => x.nick.toLowerCase() === n.toLowerCase());
  out.className = m ? 'ok' : 'no';
  out.textContent = m
    ? `Это наш менеджер: ${m.name}, ${m.role}.`
    : `Ника @${n} в этом списке нет. Уточни у @${CONFIG.managers[0].nick}, прежде чем передавать данные.`;
});

/* Клики в Telegram */
$$('[data-tg]').forEach(a => {
  if (a.dataset.tg !== 'team') a.href = 'https://t.me/' + CONFIG.leadTelegram;
  a.addEventListener('click', () => track('Contact', { content_name: a.dataset.tg }));
});

/* Заявка */
const readLead = () => ({
  who: $('[name=who]:checked').value,
  sources: [...picked].join(', '),
  geo: geoList().join(', ') || 'подскажите',
  telegram: '@' + cleanNick($('#f-tg').value),
});
const leadText = l => `Привет! Хочу оффер от Easy Traff.\nЛью: ${l.who === 'Соло' ? 'соло' : 'с командой'}\nИсточники: ${l.sources}\nГео: ${l.geo}\nМой Telegram: ${l.telegram}`;
const params = new URLSearchParams(location.search);
$('#f-tg').addEventListener('input', () => { dockText(); $('#err-tg').textContent = ''; $('#f-tg').removeAttribute('aria-invalid'); });
$('#lead').addEventListener('submit', e => {
  e.preventDefault();
  const tg = cleanNick($('#f-tg').value);
  const badTg = !/^[a-z][a-z0-9_]{3,31}$/i.test(tg);
  $('#err-src').textContent = picked.size ? '' : 'Отметь хотя бы один источник.';
  $('#err-tg').textContent = badTg ? 'Нужен ник в Telegram: латиница, от 4 символов, например @username.' : '';
  badTg ? $('#f-tg').setAttribute('aria-invalid', 'true') : $('#f-tg').removeAttribute('aria-invalid');
  if (!picked.size) return $('#src-form .chip').focus();
  if (badTg) return $('#f-tg').focus();

  const lead = readLead();
  const text = leadText(lead);
  const url = `https://t.me/${CONFIG.leadTelegram}?text=${encodeURIComponent(text)}`;
  const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());

  if (CONFIG.webhook) {
    const body = new URLSearchParams({ ...lead, event_id: id, page: location.origin + location.pathname });
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].forEach(k => params.get(k) && body.set(k, params.get(k)));
    fetch(CONFIG.webhook, { method: 'POST', mode: 'no-cors', keepalive: true, body }).catch(() => {});
  }
  track('Lead', { content_name: lead.who }, { eventID: id });

  const done = $('#done');
  done.textContent = 'Заявка собрана. Нажми «Отправить» в Telegram. ';
  const a = document.createElement('a');
  a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Открыть чат ещё раз';
  done.append(a);
  if (!window.open(url, '_blank')) location.href = url;
});

/* Нижняя кнопка на мобильном */
const dock = $('#dock');
function dockText() { // вызывается при каждом изменении заявки
  const l = readLead();
  $('#draft').textContent = leadText({ ...l, sources: l.sources || '…', telegram: l.telegram === '@' ? '…' : l.telegram });
  const n = picked.size + geoList().length;
  dock.textContent = n ? `Получить оффер (выбрано: ${n})` : 'Получить оффер';
}
const seen = new Map();
const io = new IntersectionObserver(es => {
  es.forEach(x => seen.set(x.target.id, x.isIntersecting));
  dock.classList.toggle('on', !seen.get('hero') && !seen.get('brief'));
});
io.observe($('#hero')); io.observe($('#brief'));
setWho('Соло'); syncGeo();
