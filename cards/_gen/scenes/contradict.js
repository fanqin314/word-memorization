const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <rect x="28" y="62" width="118" height="62" rx="16" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M62 122l-10 24 26-16z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M50 93h62M112 93l-12-7M112 93l-12 7" fill="none" stroke="var(--cb-accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="214" y="62" width="118" height="62" rx="16" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M298 122l10 24-26-16z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M310 93h-62M248 93l12-7M248 93l12 7" fill="none" stroke="var(--cb-2)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M186 40l-28 58h20l-14 52l46-64h-22l16-46z" fill="var(--cb-3)" stroke="var(--sc-line)" stroke-width="2.5" stroke-linejoin="round"/>
    ${chip(88, 206, L1(L, 0, '相反'))}${link(88, 195, 88, 146)}
    ${chip(272, 206, L1(L, 1, '矛盾'))}${link(272, 195, 272, 146)}`;
