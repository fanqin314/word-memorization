const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <rect x="104" y="56" width="58" height="168" rx="29" fill="rgba(251,246,236,.08)" stroke="var(--sc-line)" stroke-width="3"/>
    <rect class="sc-float" x="110" y="104" width="46" height="112" rx="23" fill="var(--cb-accent)"/>
    <path d="M96 98h84" stroke="var(--cb-3)" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round"/>
    <circle cx="96" cy="98" r="3.5" fill="var(--cb-3)"/>
    <g stroke="var(--sc-dim)" stroke-width="2" stroke-linecap="round">
      <path d="M92 130h10M92 160h10M92 190h10"/>
    </g>
    <path d="M256 132v16" stroke="var(--cb-2)" stroke-width="2.5" stroke-dasharray="5 5" stroke-linecap="round"/>
    <g stroke="var(--sc-line)" stroke-width="2.5">
      <ellipse cx="256" cy="164" rx="26" ry="10" fill="var(--cb-accent-soft)"/>
      <ellipse cx="256" cy="186" rx="26" ry="10" fill="var(--cb-2-soft)"/>
      <ellipse cx="256" cy="208" rx="26" ry="10" fill="var(--cb-accent-soft)"/>
    </g>
    <path d="M92 232h82" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    ${chip(70, 72, L1(L, 0, '上限'))}${link(84, 84, 96, 96)}
    ${chip(300, 250, L1(L, 1, '定额'))}${link(288, 240, 282, 218)}`;
