const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M28 248H336" fill="none" stroke="var(--sc-dim)" stroke-width="2" stroke-dasharray="5 7"/>
    <g class="sc-pop" style="animation-delay:-.2s">
      <rect x="44" y="188" width="76" height="46" rx="5" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <rect x="56" y="152" width="58" height="32" rx="5" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M62 188v46M100 188v46M56 168h58" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".6"/>
    </g>
    <path d="M126 182Q152 152 170 138" fill="none" stroke="var(--sc-line)" stroke-width="2.4" stroke-dasharray="6 7" opacity=".8"/>
    <path d="M126 172Q170 128 216 112" fill="none" stroke="var(--sc-line)" stroke-width="2.4" stroke-dasharray="6 7" opacity=".7"/>
    <path d="M128 200Q196 190 292 160" fill="none" stroke="var(--sc-line)" stroke-width="2.4" stroke-dasharray="6 7" opacity=".6"/>
    <g class="sc-pop" style="animation-delay:-.8s">
      <rect x="160" y="116" width="30" height="24" rx="4" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <rect x="208" y="92" width="26" height="24" rx="4" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <rect x="286" y="142" width="30" height="26" rx="4" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <rect x="298" y="200" width="24" height="22" rx="4" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    </g>
    <g fill="var(--sc-line)" opacity=".42">
      <circle cx="196" cy="52" r="4"/><circle cx="232" cy="38" r="3"/><circle cx="268" cy="58" r="3.5"/>
      <circle cx="304" cy="44" r="3"/><circle cx="332" cy="62" r="3.5"/><circle cx="160" cy="72" r="3"/>
    </g>
    ${chip(74, 100, L1(L, 0, '分开'))}${link(96, 112, 106, 148)}
    ${chip(248, 254, L1(L, 1, '各得一份'))}${link(262, 242, 276, 204)}`;
