const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M124 84V216q0 12 12 12h88q12 0 12-12V84" fill="rgba(251,246,236,.07)" stroke="var(--sc-line)" stroke-width="3"/>
    <path class="sc-pop" d="M130 132h100v80q0 6-6 6h-88q-6 0-6-6z" fill="var(--cb-accent)" opacity=".48"/>
    <path d="M124 132h-18M124 108h-12M136 228h88" fill="none" stroke="var(--cb-2)" stroke-width="2.5"/>
    <g class="sc-pop" style="animation-delay:-.5s" fill="var(--cb-accent)" opacity=".8">
      <circle cx="164" cy="104" r="5"/><circle cx="188" cy="96" r="4"/><circle cx="208" cy="108" r="3.5"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.9s">
      <path d="M262 120h-14v92h14z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <path d="M256 138l8 10 14-16" fill="none" stroke="var(--cb-2)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M256 166l8 10 14-16" fill="none" stroke="var(--cb-2)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
      <path d="M256 194l8 10 14-16" fill="none" stroke="var(--cb-2)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity=".35"/>
    </g>
    ${chip(72, 76, L1(L, 0, '足量'))}${link(98, 90, 122, 124)}
    ${chip(292, 66, L1(L, 1, '有余'))}${link(274, 80, 244, 96)}`;
