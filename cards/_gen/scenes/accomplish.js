const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <line x1="20" y1="238" x2="340" y2="238" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="20" y1="250" x2="340" y2="250" stroke="var(--sc-dim)" stroke-width="1.8" opacity=".3"/>
    <g class="sc-pop">
      <rect x="34" y="206" width="104" height="22" rx="2" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <rect x="48" y="190" width="76" height="14" rx="2" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.5s">
      <path d="M58 190h56l-9-14H67z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <path d="M86 176v-14" fill="none" stroke="var(--cb-2)" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g class="sc-pop" style="animation-delay:-1.3s">
      <path d="M234 238v-58q0-8 7-8h22" fill="none" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M234 200h88q6 0 6 6v32" fill="none" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M322 238v-34" fill="none" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M242 238l-8-36h44l6 36" fill="none" stroke="var(--sc-line)" stroke-width="2.6"/>
      <path d="M280 238l6-36h34l-8 36" fill="none" stroke="var(--sc-line)" stroke-width="2.6"/>
    </g>
    <g fill="none" stroke="var(--cb-accent)" stroke-width="2.2" opacity=".5">
      <path d="M242 186v-26M252 186v-26M262 186v-26M272 186v-26"/>
    </g>
    <g fill="var(--cb-3)" opacity=".45">
      <circle cx="162" cy="228" r="2.4"/><circle cx="186" cy="232" r="2"/><circle cx="206" cy="226" r="2.2"/>
    </g>
    <path d="M354 6v46" fill="none" stroke="var(--cb-accent)" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
    <path d="M346 44l8 12 8-12" fill="none" stroke="var(--cb-accent)" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>
    ${chip(60, 130, L1(L, 0, '还在开工'))}${link(74, 142, 86, 174)}
    ${chip(276, 108, L1(L, 1, '成了'))}${link(276, 122, 280, 152)}`;
