'use strict';
const { chip, link, L1 } = require('../scene-kit');

/* 悬空：横梁上一根绳把方块吊在半空，脚下那条虚线地面怎么踩都够不着 */
module.exports = L => `
    <rect x="56" y="42" width="208" height="16" rx="6" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <g stroke="var(--sc-line)" stroke-width="1.8" opacity=".45">
      <path d="M84 44v12M132 44v12M180 44v12M228 44v12"/>
    </g>
    <path d="M160 58V90" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="160" cy="96" r="6" fill="none" stroke="var(--cb-accent)" stroke-width="3"/>
    <rect class="sc-float" x="126" y="102" width="68" height="56" rx="7" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M150 120v20M170 120v20" stroke="var(--cb-accent)" stroke-width="5" stroke-linecap="round"/>
    <g fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" opacity=".85">
      <path d="M118 112q-11 20 0 40"/>
      <path d="M202 112q11 20 0 40"/>
    </g>
    <path d="M160 166V206" stroke="var(--cb-accent)" stroke-width="2.5" stroke-dasharray="4 5"/>
    <path d="M160 166l-5 7M160 166l5 7M160 206l-5-7M160 206l5-7" fill="none" stroke="var(--cb-accent)" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M64 212H296" stroke="var(--sc-dim)" stroke-width="2.5" stroke-dasharray="3 8" stroke-linecap="round"/>
    <g stroke="var(--sc-line)" stroke-width="2" opacity=".4" stroke-linecap="round">
      <path d="M96 212v9M148 212v9M212 212v9M264 212v9"/>
    </g>
    ${link(84, 100, 112, 114)}
    ${chip(64, 96, L1(L, 0, '悬空'))}
    ${link(272, 152, 210, 140)}
    ${chip(292, 150, L1(L, 1, '暂挂'))}`;
