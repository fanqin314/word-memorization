const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <circle cx="168" cy="140" r="17" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <circle cx="168" cy="140" r="5" fill="var(--cb-accent)"/>
    <g fill="none" stroke="var(--cb-accent)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M52 140h88M140 140l-12-7M140 140l-12 7"/>
      <path d="M168 52v62M168 114l-7-12M168 114l7-12"/>
      <path d="M168 228v-64M168 164l-7 12M168 164l7 12"/>
      <path d="M74 82l60 38M134 120l-3-12M134 120l-12 3"/>
    </g>
    <path d="M196 128h84v-15l32 27-32 27v-15h-84z" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    ${chip(72, 42, L1(L, 0, '统一'))}
    ${chip(298, 236, L1(L, 1, '同转'))}${link(286, 226, 234, 168)}`;
