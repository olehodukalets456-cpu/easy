# Easy Traff: лендинг для медиабайеров

Статика без сборки: `index.html`, `styles.css`, `main.js`, `globe.js`, `i18n.js`, `countries.js`, `assets/`.

## Перед запуском

1. **Куда падают заявки.** `main.js`, блок `CONFIG`: `leadTelegram` (чат, где открывается готовая заявка) и `webhook` (адрес веб-приложения Google Apps Script, пишет заявки в Google Таблицу). Без него заявка не сохраняется, если человек не нажал «Отправить» в Telegram.
2. **Пиксель.** `CONFIG.pixelId` и `<noscript>` в `index.html` (id менять в двух местах). События: `PageView`, `InstagramClick` (своё, клик по Instagram после заявки), `Contact` (клик в Telegram), `Lead` (заявка, с `eventID`; тот же id уходит в вебхук как `event_id` для CAPI).
3. **Логотип.** Заменить `assets/logo-dark.svg`, `assets/logo-light.svg`, `assets/favicon.svg` и `assets/img/og.jpg`.
4. **Менеджеры.** `CONFIG.managers`: фото (`assets/img/<pic>.webp` и `<pic>-sm.webp`), роль, ник, текст и ссылки на трёх языках.
5. **Индексация.** В `index.html` стоит `noindex`, убрать при необходимости.
6. **og:image и og:url.** Сейчас указывают на GitHub Pages. После переезда на поддомен заменить адрес в `index.html`.

В вебхук уходят: `who`, `sources`, `geo`, `geo_codes`, `telegram`, `lang`, `event_id`, UTM-метки и `fbclid`.

## Планета

`globe.js`: 3D-глобус на WebGL2 без библиотек. Список стран берётся из `CONFIG.geo` и `CONFIG.hotGeo`, отдельно ничего настраивать не надо. Если WebGL2 недоступен, остаётся фото `assets/img/globe.webp`. Карта: Natural Earth, Крым в составе Украины. Текстуры: NASA Blue Marble.

После правок в `styles.css`, `main.js` или `globe.js` подними `?v=` в `index.html`, иначе у людей до 10 минут будет старый кэш.

## Языки

Русский по умолчанию, украинский и английский переключаются в шапке. Для рекламы можно вести сразу на нужный язык: `?lang=uk`, `?lang=en`. Выбор запоминается в браузере. Русский текст лежит в `index.html`, переводы и тексты ошибок в `i18n.js`.

## Проверка формы

Источник обязателен, гео обязательно или галочка «Ещё не выбрал». Telegram: ник по правилам Telegram или телефон с кодом страны. Опечатки в странах подсказываются. Существует ли ник на самом деле, страница проверить не может.
