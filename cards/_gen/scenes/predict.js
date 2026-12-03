'use strict';
const { chip, link, L1 } = require('../scene-kit');

/* 预言：时间轴一路向右，话先从嘴边飞出去，落在最远的那个还没发生的节点上 */
module.exports = L => `
    <path d="M52 168H170" stroke="var(--sc-line)" stroke-width="5" stroke-linecap="round" opacity=".4"/>
    <path d="M52 168H314" stroke="var(--sc-line)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="9 7"/>
    <path d="M304 160l10 8-10 8" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <g fill="var(--ink)">
      <circle cx="86" cy="168" r="7"/>
      <circle cx="126" cy="168" r="7"/>
      <circle cx="166" cy="168" r="7"/>
    </g>
    <g fill="none" stroke="var(--sc-dim)" stroke-width="2.5" stroke-dasharray="3 5">
      <circle cx="212" cy="168" r="7"/>
      <circle cx="248" cy="168" r="7"/>
      <circle cx="284" cy="168" r="7"/>
    </g>
    <g class="sc-pop">
      <rect x="54" y="96" width="18" height="30" rx="7" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M72 96l32-20v68l-32-20z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    </g>
    <path class="sc-link" d="M106 100Q214 74 282 144" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round"/>
    <path d="M282 144l-11-3M282 144l-3-11" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${link(290, 66, 284, 136)}
    ${chip(292, 54, L1(L, 0, '预言'))}
    ${link(82, 211, 84, 178)}
    ${chip(80, 222, L1(L, 1, '尚未发生'))}`;
