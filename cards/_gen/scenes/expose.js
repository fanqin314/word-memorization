'use strict';
const { chip, link, L1 } = require('../scene-kit');

/* 暴露：抽屉被拉开一半，里面的东西竖起，灯从上面压下一道光柱把它照到明处 */
module.exports = L => `
    <rect x="186" y="92" width="120" height="104" rx="8" fill="rgba(251,246,236,.06)" stroke="var(--sc-line)" stroke-width="3"/>
    <rect x="194" y="100" width="104" height="88" fill="var(--ink)" opacity=".16"/>
    <rect x="98" y="138" width="126" height="54" rx="6" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <rect x="106" y="146" width="110" height="38" fill="var(--ink)" opacity=".14"/>
    <rect x="86" y="130" width="16" height="70" rx="5" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M94 156v18" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round"/>
    <path d="M150 34H198L238 186H112Z" fill="var(--cb-accent-soft)" opacity=".4"/>
    <path d="M150 34L112 186M198 34L238 186" fill="none" stroke="var(--cb-accent)" stroke-width="2" stroke-dasharray="8 7" opacity=".7"/>
    <rect x="148" y="20" width="52" height="14" rx="7" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <g class="sc-pop">
      <rect x="146" y="88" width="30" height="86" rx="12" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M146 114h30" stroke="var(--cb-accent)" stroke-width="2.5"/>
      <circle cx="154" cy="100" r="3" fill="var(--ink)" opacity=".3"/>
    </g>
    <rect x="106" y="146" width="14" height="38" fill="var(--ink)" opacity=".18"/>
    ${link(100, 64, 134, 96)}
    ${chip(72, 52, L1(L, 0, '摆到明处'))}
    ${link(272, 224, 244, 196)}
    ${chip(288, 236, L1(L, 1, '藏不住'))}`;
