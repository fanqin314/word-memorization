const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <line x1="34" y1="238" x2="326" y2="238" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    <g class="sc-pop">
      <rect x="48" y="196" width="76" height="12" rx="2" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <rect x="58" y="212" width="58" height="9" rx="2" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <rect x="70" y="182" width="44" height="8" rx="2" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    </g>
    <g fill="var(--cb-2)" opacity=".55">
      <circle cx="58" cy="164" r="3"/><circle cx="78" cy="170" r="3"/><circle cx="98" cy="160" r="3"/><circle cx="118" cy="168" r="3"/>
    </g>
    <path d="M152 206H226" fill="none" stroke="var(--cb-accent)" stroke-width="2" stroke-dasharray="5 7"/>
    <path d="M226 206l-12 -5 0 10z" fill="var(--cb-accent)" opacity=".7"/>
    <g class="sc-pop" style="animation-delay:-.5s">
      <rect x="236" y="86" width="12" height="152" rx="2" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <rect x="308" y="86" width="12" height="152" rx="2" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <rect x="248" y="112" width="60" height="8" rx="2" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <rect x="248" y="164" width="60" height="8" rx="2" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    </g>
    ${chip(62, 132, L1(L, 0, '零件'))}${link(84, 142, 106, 176)}
    ${chip(276, 58, L1(L, 1, '成器'))}${link(276, 70, 278, 84)}`;
