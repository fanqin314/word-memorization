const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M152 244h56" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M180 244V92" stroke="var(--sc-line)" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M104 84L256 96" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="180" cy="90" r="7" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M104 84L88 114M104 84l16 30" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".8"/>
    <path d="M76 114h56a28 20 0 0 1-56 0z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <rect x="92" y="96" width="24" height="18" rx="4" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M256 96l-16 30M256 96l16 30" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".8"/>
    <path d="M228 126h56a28 20 0 0 1-56 0z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <rect x="244" y="106" width="24" height="20" rx="4" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M140 252h80" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    ${chip(74, 46, L1(L, 0, '权衡'))}${link(90, 58, 108, 80)}
    ${chip(300, 62, L1(L, 1, '慎断'))}${link(288, 74, 264, 94)}`;
