const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M180 252V192" fill="none" stroke="var(--sc-line)" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <path d="M180 192Q172 160 116 122" fill="none" stroke="var(--sc-line)" stroke-width="5" stroke-linecap="round"/>
    <path d="M180 192Q188 160 244 122" fill="none" stroke="var(--sc-line)" stroke-width="5" stroke-linecap="round" opacity=".55"/>
    <path d="M180 188Q170 158 120 126M180 188Q190 158 240 126" fill="none" stroke="var(--cb-accent)" stroke-width="1.8" stroke-dasharray="6 8"/>
    <g class="sc-pop">
      <path d="M100 78v44" stroke="var(--sc-line)" stroke-width="3"/>
      <rect x="62" y="56" width="76" height="26" rx="5" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <path d="M80 69h40" stroke="var(--sc-line)" stroke-width="2"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.5s">
      <path d="M260 78v44" stroke="var(--sc-line)" stroke-width="3"/>
      <rect x="222" y="56" width="76" height="26" rx="5" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <path d="M240 69h40" stroke="var(--sc-line)" stroke-width="2"/>
    </g>
    <g fill="var(--sc-line)" opacity=".6">
      <ellipse cx="168" cy="226" rx="4" ry="6"/><ellipse cx="192" cy="214" rx="4" ry="6"/>
      <ellipse cx="170" cy="202" rx="4" ry="6" opacity=".6"/>
    </g>
    ${chip(180, 30, L1(L, 0, '两难'))}
    ${chip(180, 264, L1(L, 1, '只能选一个'))}`;
