const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <g fill="rgba(251,246,236,.07)" stroke="var(--sc-line)" stroke-width="3">
      <rect x="50" y="192" width="48" height="32"/>
      <rect x="98" y="164" width="48" height="60"/>
      <rect x="146" y="136" width="48" height="88"/>
      <rect x="194" y="108" width="48" height="116"/>
      <rect x="242" y="80" width="48" height="144"/>
    </g>
    <path d="M52 194h44M100 166h44M148 138h44M196 110h44M244 82h44" stroke="var(--cb-accent)" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 140q22-26 50-20t50-16t50-18t50-20" fill="none" stroke="var(--cb-2)" stroke-width="2.5" stroke-dasharray="7 7" stroke-linecap="round"/>
    <path d="M252 66l-12 3M252 66l1 12" fill="none" stroke="var(--cb-2)" stroke-width="2.5" stroke-linecap="round"/>
    <g stroke="var(--sc-line)" stroke-width="2.5" stroke-linecap="round">
      <path d="M64 238v20M72 238v20M80 238v20M88 238v20M62 252l28-16"/>
    </g>
    ${chip(72, 36, L1(L, 0, '不停'))}
    ${chip(300, 246, L1(L, 1, '累积'))}`;
