'use strict';
const { chip, link, L1 } = require('../scene-kit');

/* 建造：方砖一级级码成台阶，吊钩把最后一块放到最高那一级的虚线落点上 */
module.exports = L => `
    <path d="M48 232H248" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <g class="sc-pop">
      <rect x="56" y="196" width="182" height="36" rx="5" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M56 214h182M98 196v18M140 196v18M182 196v18M76 214v18M118 214v18M160 214v18M202 214v18" stroke="var(--sc-line)" stroke-width="1.8" opacity=".45"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.3s">
      <rect x="116" y="160" width="122" height="36" rx="5" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M116 178h122M146 160v18M178 160v18M210 160v18M132 178v18M164 178v18M196 178v18M228 178v18" stroke="var(--sc-line)" stroke-width="1.8" opacity=".45"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.6s">
      <rect x="176" y="124" width="62" height="36" rx="5" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M176 142h62M208 124v18M192 142v18M224 142v18" stroke="var(--sc-line)" stroke-width="1.8" opacity=".45"/>
    </g>
    <rect x="304" y="34" width="10" height="120" rx="4" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M296 154h26" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M309 42H206" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M309 56L272 42" stroke="var(--sc-line)" stroke-width="2.2" opacity=".55"/>
    <path d="M206 42V72" stroke="var(--sc-line)" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M206 72v8M206 80c0 9-13 9-13 1" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round"/>
    <g class="sc-float">
      <rect x="178" y="86" width="54" height="22" rx="4" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M205 86v22" stroke="var(--sc-line)" stroke-width="2" opacity=".45"/>
    </g>
    <rect x="176" y="110" width="58" height="14" rx="3" fill="none" stroke="var(--cb-accent)" stroke-width="2.5" stroke-dasharray="5 6"/>
    ${link(68, 62, 60, 190)}
    ${chip(70, 50, L1(L, 0, '堆起来'))}
    ${link(262, 228, 242, 208)}
    ${chip(280, 236, L1(L, 1, '拼合'))}`;
