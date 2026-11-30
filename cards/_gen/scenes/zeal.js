const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <rect x="172" y="184" width="16" height="52" rx="7" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M164 186h32l-5-18h-22z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M180 58q34 44 18 86q-8 24-18 24t-18-24q-16-42 18-86z" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M180 104q14 26 6 44q-3 8-6 8t-6-8q-8-18 6-44z" fill="var(--sc-line)" opacity=".55"/>
    <g fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2">
      <circle cx="112" cy="74" r="4.5"/><circle cx="250" cy="66" r="5"/>
      <circle cx="98" cy="134" r="4"/><circle cx="264" cy="142" r="4.5"/>
    </g>
    <g fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round">
      <path d="M134 96l-16-12"/><path d="M228 102l16-14"/><path d="M230 166l20 12"/>
    </g>
    ${chip(72, 42, L1(L, 0, '热情'))}
    ${chip(298, 232, L1(L, 1, '蔓延'))}${link(286, 222, 214, 196)}`;
