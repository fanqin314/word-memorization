const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M56 108q22-22 44 0t44 0t44 0t44 0t44 0t44 0" fill="none" stroke="var(--sc-dim)" stroke-width="2" stroke-dasharray="6 7" opacity=".7"/>
    <g class="sc-pop" style="animation-delay:-.5s">
      <rect x="96" y="92" width="30" height="18" rx="3" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5" transform="rotate(-12 111 101)"/>
      <rect x="230" y="90" width="26" height="20" rx="3" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="2.5" transform="rotate(10 243 100)"/>
    </g>
    <path d="M56 176H304" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".25"/>
    <path d="M56 176H290" fill="none" stroke="var(--cb-accent)" stroke-width="4" stroke-linecap="round" class="sc-pop"/>
    <path d="M286 164l20 12-20 12" fill="none" stroke="var(--cb-accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="sc-pop" style="animation-delay:-.4s"/>
    <path d="M92 200q22 8 44 0t44 0" fill="none" stroke="var(--sc-dim)" stroke-width="1.8" opacity=".5"/>
    ${chip(78, 62, L1(L, 0, '铺平'))}${link(90, 78, 118, 156)}
    ${chip(284, 232, L1(L, 1, '顺畅通过'))}${link(272, 216, 240, 190)}`;
