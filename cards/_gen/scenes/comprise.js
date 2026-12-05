const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <g class="sc-pop" style="animation-delay:-.2s">
      <path d="M56 150L70 234H186L200 150Z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
      <path d="M48 150H208" fill="none" stroke="var(--sc-line)" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="80" y="184" width="30" height="26" rx="3" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <rect x="116" y="170" width="26" height="40" rx="3" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <rect x="148" y="190" width="22" height="22" rx="3" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.9s">
      <rect x="94" y="92" width="28" height="22" rx="3" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <path d="M108 120V142" fill="none" stroke="var(--sc-line)" stroke-width="2.2" stroke-dasharray="5 5"/>
      <path d="M108 148l-6-9h12z" fill="var(--sc-line)" opacity=".75"/>
    </g>
    <path d="M208 154h30M238 154V232" fill="none" stroke="var(--sc-line)" stroke-width="2.2" stroke-dasharray="5 6" opacity=".6"/>
    <path d="M238 166h14M238 198h14M238 226h14" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".5"/>
    <g class="sc-pop" style="animation-delay:-1.4s">
      <rect x="256" y="154" width="26" height="22" rx="3" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <rect x="256" y="186" width="20" height="24" rx="3" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <rect x="256" y="216" width="24" height="20" rx="3" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    </g>
    ${chip(100, 58, L1(L, 0, '全收进来'))}${link(120, 70, 130, 84)}
    ${chip(304, 254, L1(L, 1, '凑成整机'))}${link(288, 244, 276, 214)}`;
