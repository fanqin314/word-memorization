const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <line x1="20" y1="246" x2="340" y2="246" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M18 258h324" fill="none" stroke="var(--sc-dim)" stroke-width="1.8" stroke-dasharray="10 12" opacity=".5"/>
    <g class="sc-pop">
      <circle cx="104" cy="150" r="13" fill="var(--cb-accent)" opacity=".9"/>
      <path d="M88 246v-64q0-20 16-20t16 20v64z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.8s">
      <circle cx="164" cy="140" r="12.5" fill="var(--cb-3)" opacity=".85"/>
      <path d="M148 246v-60q0-19 16-19t16 19v60z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    </g>
    <path d="M114 186q14 10 28 4" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round"/>
    <path d="M178 246v-58" fill="none" stroke="var(--cb-3)" stroke-width="2.6" stroke-linecap="round"/>
    <g class="sc-pop" style="animation-delay:-1.6s">
      <path d="M62 214h22l3 26H58z" fill="var(--cb-2)" opacity=".55"/>
    </g>
    <g opacity=".55">
      <path d="M240 246v-46" fill="none" stroke="var(--cb-2)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M240 208l-14-10M240 218l15-11" fill="none" stroke="var(--cb-2)" stroke-width="2.2" stroke-linecap="round"/>
    </g>
    <g class="sc-pop" style="animation-delay:-2.2s">
      <rect x="298" y="176" width="34" height="70" rx="4" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <path d="M315 176v70" stroke="var(--cb-3)" stroke-width="2"/>
      <circle cx="308" cy="212" r="2.2" fill="var(--cb-accent)"/>
    </g>
    <ellipse cx="316" cy="150" rx="20" ry="7" fill="var(--cb-3)" opacity=".45"/>
    ${chip(64, 108, L1(L, 0, '同走一段'))}${link(78, 120, 92, 136)}
    ${chip(216, 92, L1(L, 1, '远处有灯'))}${link(240, 104, 292, 142)}`;
