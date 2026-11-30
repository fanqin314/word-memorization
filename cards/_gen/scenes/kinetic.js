const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M52 66L306 206v26L52 92z" fill="rgba(251,246,236,.07)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M110 118l-9 13M204 170l-9 13" stroke="var(--sc-dim)" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <g fill="none" stroke="var(--cb-2)" stroke-width="3.5" stroke-linecap="round">
      <path d="M77 69l14 8"/><path d="M137 101l22 12"/><path d="M199 135l35 19"/>
    </g>
    <g fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="3">
      <circle cx="105" cy="84" r="10"/>
      <circle cx="177" cy="123" r="10"/>
      <circle cx="257" cy="167" r="10"/>
    </g>
    ${chip(72, 40, L1(L, 0, '运动'))}
    ${chip(298, 54, L1(L, 1, '加速'))}`;
