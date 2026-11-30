const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <rect x="58" y="116" width="20" height="120" rx="6" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M48 236h40" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <g transform="rotate(18 68 128)">
      <rect x="68" y="120" width="182" height="16" rx="8" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M108 124v8M148 124v8M188 124v8M228 124v8" stroke="var(--sc-line)" stroke-width="3" opacity=".7"/>
    </g>
    <circle cx="252" cy="116" r="28" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M252 100v20" stroke="var(--cb-2)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="252" cy="130" r="3.5" fill="var(--cb-2)"/>
    <path d="M150 32v104M150 136l-8-13M150 136l8-13" fill="none" stroke="var(--cb-3)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M134 150l10-7M166 150l-10-7" fill="none" stroke="var(--cb-3)" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
    ${chip(72, 258, L1(L, 0, '挡住'))}
    ${chip(300, 44, L1(L, 1, '预防'))}${link(288, 58, 274, 88)}`;
