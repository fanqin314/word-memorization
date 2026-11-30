const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M252 52v182" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M234 234h36" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M252 56Q198 62 148 74q-10 12 4 20q-14 8-2 18Q208 116 252 124z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M250 70q-48 10-90 16M250 110q-46-10-86-6" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".45"/>
    <g stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" fill="none">
      <path d="M156 140q-30 4-58-2M98 138l12-5M98 138l11 6"/>
      <path d="M150 164q-32 6-62-2M88 162l12-5M88 162l11 6"/>
      <path d="M156 188q-30 4-58-2M98 186l12-5M98 186l11 6"/>
    </g>
    <path d="M92 216h108" stroke="var(--cb-2)" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round"/>
    <path d="M200 216l-12-6M200 216l-12 6" fill="none" stroke="var(--cb-2)" stroke-width="3" stroke-linecap="round"/>
    ${chip(70, 58, L1(L, 0, '逆风'))}
    ${chip(300, 214, L1(L, 1, '受阻'))}${link(288, 204, 210, 214)}`;
