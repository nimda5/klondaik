# Klondaika — фоновый баннер для games.inbox.lv (концепты)

Демо: копия главной pre-games.inbox.lv, в `#page_top` подставляется скин, как это делает adbox.

- `skins/c3.html` (с таймером до первой игры) и `skins/c4.html` (без таймера) — варианты, утверждённые клиентом (самодостаточные фрагменты: style + разметка + script), `skins/now.html` — текущий баннер для сравнения
- `assets/klondaika-tile.png` — оригинальный логотип Klondaika, вырезан из текущего баннера
- `index.html` собирается командой `node build.js` из снимка страницы (`snap/raw.html`, в репозиторий не входит)

Перед запуском в adbox: загрузить `klondaika-tile.png` в adbox и заменить ссылку, заменить `#klik` на ссылку клика adbox, поставить настоящую дату в таймере.

## Шрифты и лицензии

Все шрифты под SIL Open Font License 1.1 (бесплатно, в том числе для коммерческого использования и рекламы).
- **Fira Sans** (весь текст баннера, по брендбуку Klondaika, начертания 400/500/700, под именем `SkinFira`): лежит в `assets/fonts/`, лицензия `assets/fonts/FiraSans-OFL.txt`. Подключается своими файлами, не с Google Fonts, поэтому IP пользователей не уходит в Google (GDPR).
- **Nunito Sans**, **Baloo 2**: шрифты самого сайта games.inbox.lv, тоже OFL.

Для adbox: загрузить `assets/fonts/nunito-*.woff2` и `assets/klondaika-tile.png` в adbox и поменять пути в `@font-face` и в стиле полосы.

## Копия сайта

pre-games.inbox.lv закрыт, поэтому стили, логотип и картинки игр сохранены в репозитории (`build/styles`, `build/games/img/logo`, `uploads/`), а ссылки ведут на games.inbox.lv. 8 картинок не сохранились и заменены заглушкой `assets/thumb-placeholder.svg`.
