const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <line x1="20" y1="244" x2="340" y2="244" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M24 244L212 152" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <path d="M24 236L206 146" fill="none" stroke="var(--sc-dim)" stroke-width="2" stroke-dasharray="6 8"/>
    <g class="sc-pop">
      <circle cx="84" cy="204" r="15" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <circle cx="84" cy="204" r="4" fill="var(--cb-accent)"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.7s">
      <circle cx="152" cy="170" r="15" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <circle cx="152" cy="170" r="4" fill="var(--cb-accent)"/>
    </g>
    <g class="sc-pop" style="animation-delay:-1.4s">
      <circle cx="224" cy="136" r="16" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <circle cx="224" cy="136" r="4.5" fill="var(--cb-accent)"/>
    </g>
    <g fill="none" stroke="var(--cb-accent)" stroke-width="2.6" stroke-linecap="round" opacity=".55">
      <path d="M96 196h34"/><path d="M112 210h58"/><path d="M164 162h30"/><path d="M186 176h54"/>
      <path d="M240 128h46"/><path d="M252 144h60"/><path d="M262 112h38"/>
    </g>
    <g fill="none" stroke="var(--cb-3)" stroke-width="1.8" stroke-linecap="round" opacity=".35">
      <path d="M24 190h30"/><path d="M40 176h22"/><path d="M276 88h44"/><path d="M292 76h30"/>
    </g>
    <g opacity=".6">
      <path d="M300 214h36" stroke="var(--cb-2)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M312 226h24" stroke="var(--cb-2)" stroke-width="2" stroke-linecap="round"/>
    </g>
    <path d="M22 40h44" fill="none" stroke="var(--cb-3)" stroke-width="2.2" stroke-linecap="round" opacity=".45"/>
    <path d="M34 26h32" fill="none" stroke="var(--cb-3)" stroke-width="2" stroke-linecap="round" opacity=".35"/>
    ${chip(126, 96, L1(L, 0, '越滚越快'))}${link(126, 108, 132, 126)}
    ${chip(268, 176, L1(L, 1, '糊成一片'))}${link(268, 162, 246, 148)}`;
