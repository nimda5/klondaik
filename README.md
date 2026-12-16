# Klondaika — фоновый баннер для games.inbox.lv (концепты)

Демо: копия главной pre-games.inbox.lv, в `#page_top` подставляется скин, как это делает adbox.

- `skins/c1.html`, `c2.html`, `c3.html` — варианты (самодостаточные фрагменты: style + разметка + script), `skins/now.html` — текущий баннер для сравнения
- `assets/klondaika-tile.png` — оригинальный логотип Klondaika, вырезан из текущего баннера
- `index.html` собирается командой `node build.js` из снимка страницы (`snap/raw.html`, в репозиторий не входит)

Перед запуском в adbox: загрузить `klondaika-tile.png` в adbox и заменить ссылку, заменить `#klik` на ссылку клика adbox, поставить настоящую дату в таймере.
