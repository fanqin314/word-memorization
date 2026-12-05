'use strict';
/* 一次性验证：hero-kit 的 8 个构型在真实 hero 里长什么样（.tmp 产物，看完即删） */
const fs = require('fs');
const path = require('path');
const { hero, ART } = require('../cards/_gen/hero-kit');

const ROOT = path.join(__dirname, '..');
const HERO_CSS = fs.readFileSync(path.join(ROOT, 'cards/_gen/themes/_hero.css'), 'utf8');
const THEME = fs.readFileSync(path.join(ROOT, 'cards/_gen/themes/wine.css'), 'utf8');

const WORD = 'abundant';
const LETTERS = [...WORD].map((c, i) => `<span class="letter l${i + 1}">${c}</span>`).join('');

function card(art) {
  const h = hero({ word: WORD, art, letters: { preset: 'rise' } });
  return `
<section class="hero">
${h.html}
    <div class="hero-inner">
      <div class="word-row">
        <span class="word-anim" aria-label="${WORD}">${LETTERS}</span>
        <button class="speak-btn" title="朗读">🔊</button>
      </div>
      <div class="hero-meta">
        <div class="ipa-anim">英 /əˈbʌndənt/ &nbsp;·&nbsp; 美 /əˈbʌndənt/</div>
        <div class="pos-anim">adj.</div>
      </div>
      <div class="spell-hint">${WORD} &nbsp; 丰富的 · 充裕的 · 大量的</div>
    </div>
</section>
<div class="kit-label">${art}</div>
<style>${h.css}</style>`;
}

const arts = process.argv.slice(2);
const list = arts.length ? arts : Object.keys(ART);
const html = `<!DOCTYPE html><html lang="zh"><head><meta charset="utf-8"><title>hero-kit demo</title>
<style>
${THEME}
${HERO_CSS}
*{box-sizing:border-box}
body{margin:0;background:#2b2b2b;font-family:system-ui,sans-serif;}
.card-wrap{width:900px;margin:24px auto 40px;box-shadow:0 10px 40px rgba(0,0,0,.5);}
.kit-label{background:#111;color:#9fe;font:600 13px/1 monospace;padding:8px 12px;letter-spacing:.1em;}
</style></head><body>
${list.map(a => `<div class="card-wrap">${card(a)}</div>`).join('\n')}
</body></html>`;

fs.writeFileSync(path.join(__dirname, 'kit-demo.html'), html);
console.log('written .tmp/kit-demo.html  arts=' + list.join(','));
