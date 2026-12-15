# Easy Traff: лендинг для медиабайеров

Статика без сборки: `index.html`, `styles.css`, `main.js`, `globe.js`, `assets/`.

## Перед запуском

1. **Куда падают заявки.** `main.js`, блок `CONFIG`: `leadTelegram` (чат, где открывается готовая заявка) и `webhook` (Make.com). Без вебхука заявка не сохраняется, если человек не нажал «Отправить» в Telegram.
2. **Пиксель.** `CONFIG.pixelId`. События: `PageView`, `Contact` (клик в Telegram), `Lead` (заявка, с `eventID`; тот же id уходит в вебхук как `event_id` для CAPI).
3. **Логотип.** Заменить `assets/logo-dark.svg`, `assets/logo-light.svg`, `assets/favicon.svg` и `assets/img/og.jpg`.
4. **Менеджеры.** `CONFIG.managers`: список для проверки ника. Все, кто пишет партнёрам, должны быть здесь.
5. **Индексация.** В `index.html` стоит `noindex`, убрать при необходимости.
6. **og:image и og:url.** Сейчас указывают на GitHub Pages. После переезда на поддомен заменить адрес в `index.html`.

В вебхук уходят: `who`, `sources`, `geo`, `telegram`, `event_id`, `page`, UTM-метки и `fbclid`.

## Планета

`globe.js`: 3D-глобус на WebGL2 без библиотек. Список стран берётся из `CONFIG.geo` и `CONFIG.hotGeo`, отдельно ничего настраивать не надо. Если WebGL2 недоступен, остаётся фото `assets/img/globe.webp`. Карта: Natural Earth, Крым в составе Украины. Текстуры: NASA Blue Marble.

После правок в `styles.css`, `main.js` или `globe.js` подними `?v=` в `index.html`, иначе у людей до 10 минут будет старый кэш.
