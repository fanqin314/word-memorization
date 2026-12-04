const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <g fill="var(--sc-line)" opacity=".28">
      <rect x="62" y="118" width="40" height="10" rx="5"/>
      <rect x="110" y="118" width="30" height="10" rx="5"/>
      <rect x="222" y="118" width="34" height="10" rx="5"/>
      <rect x="264" y="118" width="36" height="10" rx="5"/>
      <rect x="62" y="146" width="52" height="10" rx="5"/>
      <rect x="230" y="146" width="70" height="10" rx="5"/>
    </g>
    <g class="sc-pop">
      <rect x="148" y="112" width="66" height="20" rx="6" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <ellipse cx="181" cy="122" rx="46" ry="24" fill="none" stroke="var(--cb-2)" stroke-width="3.5"/>
      <path d="M140 140h82" stroke="var(--cb-2)" stroke-width="4" stroke-linecap="round"/>
    </g>
    ${chip(80, 66, L1(L, 0, '划重点'))}${link(94, 82, 142, 108)}
    ${chip(282, 214, L1(L, 1, '显眼'))}${link(268, 198, 224, 142)}`;
