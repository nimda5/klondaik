// Builds site/index.html from a snapshot of pre-games.inbox.lv:
// strips all scripts (GTM, adbox, app), points assets to the real site,
// and injects the skin loader + demo toolbar.
const fs = require('fs');
const path = require('path');
const dir = __dirname;

let html = fs.readFileSync(path.join(dir, 'snap', 'raw.html'), 'utf8');

html = html.replace(/<script\b[\s\S]*?<\/script>/gi, '');
html = html.replace(/<noscript\b[\s\S]*?<\/noscript>/gi, '');
// fonts are served locally (the real site blocks them cross-origin); everything else comes from the real site
html = html.replace(/<link rel="preload"[^>]*as="font"[^>]*>/gi, '');
html = html.replace(/(href|src|srcset)="\/(?!\/|build\/styles\/fonts-)/g, '$1="https://pre-games.inbox.lv/');
html = html.replace(/<div id="page_top" style="display: none"><\/div>/, '<div id="page_top"></div>');
html = html.replace(/<div id="adblock-modal"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/i, '');

html = html.replace('href="/build/styles/fonts-', 'href="build/styles/fonts-');
html = html.replace(/<head>/i, '<head>\n<meta name="robots" content="noindex,nofollow">');

const inject = fs.readFileSync(path.join(dir, 'demo-loader.html'), 'utf8');
html = html.replace(/<\/body>/i, inject + '\n</body>');

fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log('index.html built', html.length, 'bytes');
