const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path class="sc-pop" d="M74 88L180 172L286 88" fill="none" stroke="var(--cb-accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M74 88L180 172L286 88" fill="none" stroke="var(--sc-dim)" stroke-width="1.5" stroke-dasharray="4 6" opacity=".5"/>
    <path d="M48 174H312" fill="none" stroke="var(--sc-line)" stroke-width="3" opacity=".75"/>
    <path d="M76 192H284M112 210H248" fill="none" stroke="var(--sc-dim)" stroke-width="1.8" opacity=".5"/>
    <circle class="sc-pop" cx="180" cy="172" r="9" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2.5" style="animation-delay:-.4s"/>
    <g class="sc-pop" style="animation-delay:-.7s" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5">
      <path d="M180 184l-16 44h32z"/>
      <path d="M180 184v44" stroke-width="1.5" opacity=".5"/>
    </g>
    <g fill="var(--sc-line)" opacity=".35">
      <circle cx="118" cy="186" r="3"/><circle cx="242" cy="186" r="3"/>
      <circle cx="148" cy="204" r="2.5"/><circle cx="212" cy="204" r="2.5"/>
    </g>
    ${chip(80, 56, L1(L, 0, '折返'))}${link(96, 70, 150, 110)}
    ${chip(288, 236, L1(L, 1, '映照'))}${link(272, 222, 208, 196)}`;
