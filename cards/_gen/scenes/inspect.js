'use strict';
const { chip, link, L1 } = require('../scene-kit');

/* 细看：视线从眼里挤成一道锥形罩住整片方格，一格一格验到那一格 */
module.exports = L => `
    <path d="M126 118L204 82V184L126 146Z" fill="var(--cb-accent-soft)" opacity=".35"/>
    <path d="M60 130Q102 88 144 130Q102 172 60 130Z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="102" cy="130" r="22" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <circle cx="102" cy="130" r="9" fill="var(--ink)"/>
    <g stroke="var(--sc-line)" stroke-width="2.5" stroke-linecap="round" opacity=".8">
      <path d="M66 98l-9-11M92 86l-3-12M118 86l3-12M142 98l9-11"/>
    </g>
    <g fill="rgba(251,246,236,.07)" stroke="var(--sc-line)" stroke-width="2.2">
      <rect x="204" y="82" width="34" height="34"/>
      <rect x="238" y="82" width="34" height="34"/>
      <rect x="272" y="82" width="34" height="34"/>
      <rect x="204" y="116" width="34" height="34"/>
      <rect x="272" y="116" width="34" height="34"/>
      <rect x="204" y="150" width="34" height="34"/>
      <rect x="238" y="150" width="34" height="34"/>
      <rect x="272" y="150" width="34" height="34"/>
    </g>
    <rect class="sc-pop" x="238" y="116" width="34" height="34" fill="var(--cb-3-soft)" stroke="var(--cb-accent)" stroke-width="4"/>
    <path d="M244 133h22M255 122v22" stroke="var(--cb-accent)" stroke-width="1.8" opacity=".7"/>
    ${link(90, 62, 96, 88)}
    ${chip(72, 50, L1(L, 0, '逐格查看'))}
    ${link(270, 221, 270, 190)}
    ${chip(270, 232, L1(L, 1, '细看'))}`;
