const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <g stroke="var(--sc-dim)" stroke-width="1.5" stroke-dasharray="3 6">
      <path d="M84 78L166 128"/><path d="M276 78L194 128"/>
      <path d="M84 206L166 156"/><path d="M276 206L194 156"/>
    </g>
    <g stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" class="sc-pop">
      <path d="M96 86L170 134"/><path d="M264 86L190 134"/>
      <path d="M96 198L170 150"/><path d="M264 198L190 150"/>
    </g>
    <circle cx="180" cy="142" r="34" fill="var(--cb-accent)" opacity=".18"/>
    <circle class="sc-pop" cx="180" cy="142" r="20" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <circle cx="180" cy="142" r="8" fill="var(--sc-line)"/>
    <g fill="var(--sc-dim)" opacity=".5">
      <circle cx="74" cy="142" r="2"/><circle cx="286" cy="142" r="2"/>
      <circle cx="180" cy="56" r="2"/><circle cx="180" cy="228" r="2"/>
    </g>
    ${chip(78, 48, L1(L, 0, '聚焦'))}${link(90, 62, 132, 108)}
    ${chip(282, 236, L1(L, 1, '一点'))}${link(268, 222, 214, 172)}`;
