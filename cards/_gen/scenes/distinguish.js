const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <line x1="34" y1="242" x2="326" y2="242" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M180 52V238" fill="none" stroke="var(--cb-3)" stroke-width="2" stroke-dasharray="5 8" opacity=".5"/>
    <g class="sc-pop">
      <path d="M104 236C68 200 62 148 104 112C146 148 140 200 104 236Z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3.5"/>
      <path d="M104 236V118" fill="none" stroke="var(--cb-accent)" stroke-width="2.4"/>
      <path d="M104 198Q84 184 76 164M104 166Q124 152 130 132" fill="none" stroke="var(--cb-accent)" stroke-width="2" opacity=".7"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.5s">
      <path d="M256 236C220 200 214 148 256 112C298 148 292 200 256 236Z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3.5"/>
      <path d="M256 236V118" fill="none" stroke="var(--cb-2)" stroke-width="2.4"/>
      <path d="M256 210Q238 198 232 186M256 194Q274 182 280 170M256 176Q238 164 232 152M256 160Q274 148 280 136M256 144Q240 134 235 122" fill="none" stroke="var(--cb-2)" stroke-width="1.9" opacity=".75"/>
    </g>
    <path d="M144 104l20-6M144 114l20 6M224 104l-20-6M224 114l-20 6" fill="none" stroke="var(--cb-accent)" stroke-width="2.2" opacity=".55"/>
    ${chip(78, 76, L1(L, 0, '对照'))}${link(104, 88, 106, 108)}
    ${chip(282, 76, L1(L, 1, '辨出'))}${link(264, 88, 258, 108)}`;
