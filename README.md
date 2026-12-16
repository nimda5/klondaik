# Klondaika — фоновый баннер для games.inbox.lv (концепты)

Демо: копия главной pre-games.inbox.lv, в `#page_top` подставляется скин, как это делает adbox.

- `skins/c1.html`, `c2.html`, `c3.html` — варианты (самодостаточные фрагменты: style + разметка + script), `skins/now.html` — текущий баннер для сравнения
- `assets/klondaika-tile.png` — оригинальный логотип Klondaika, вырезан из текущего баннера
- `index.html` собирается командой `node build.js` из снимка страницы (`snap/raw.html`, в репозиторий не входит)

Перед запуском в adbox: загрузить `klondaika-tile.png` в adbox и заменить ссылку, заменить `#klik` на ссылку клика adbox, поставить настоящую дату в таймере.

## Шрифты и лицензии

Все шрифты под SIL Open Font License 1.1 (бесплатно, в том числе для коммерческого использования и рекламы).
- **Nunito** (заголовки баннера, под именем `SkinNunito`): лежит в `assets/fonts/`, лицензия `assets/fonts/Nunito-OFL.txt`. Fredoka и Baloo 2 не подходят: в них нет нормальных латышских ā ē ī ū ģ ķ ļ ņ. Подключается своими файлами, не с Google Fonts, поэтому IP пользователей не уходит в Google (GDPR).
- **Nunito Sans**, **Baloo 2**: шрифты самого сайта games.inbox.lv, тоже OFL.

Для adbox: загрузить `assets/fonts/nunito-*.woff2` и `assets/klondaika-tile.png` в adbox и поменять пути в `@font-face` и в стиле полосы.

## Копия сайта

pre-games.inbox.lv закрыт, поэтому стили, логотип и картинки игр сохранены в репозитории (`build/styles`, `build/games/img/logo`, `uploads/`), а ссылки ведут на games.inbox.lv. 8 картинок не сохранились и заменены заглушкой `assets/thumb-placeholder.svg`.
