const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M120 66h120l-60 96z" fill="rgba(251,246,236,.10)" stroke="var(--cb-accent)" stroke-width="6" stroke-linejoin="round"/>
    <path d="M180 162v52" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M158 214h44" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 234h244" stroke="var(--sc-dim)" stroke-width="2.5" stroke-dasharray="16 12" stroke-linecap="round"/>
    <path d="M96 246v8M160 246v8M224 246v8" stroke="var(--sc-dim)" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <path d="M58 112q-20 50 22 74q26 14 70 10" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-dasharray="8 8" stroke-linecap="round"/>
    <path d="M150 196l-14-7M150 196l-14 7" fill="none" stroke="var(--cb-accent)" stroke-width="3.5" stroke-linecap="round"/>
    ${chip(74, 40, L1(L, 0, '让路'))}
    ${chip(300, 250, L1(L, 1, '屈从'))}${link(288, 240, 236, 216)}`;
