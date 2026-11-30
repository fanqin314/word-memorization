const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <rect x="66" y="48" width="228" height="184" rx="12" fill="rgba(251,246,236,.07)" stroke="var(--sc-line)" stroke-width="3"/>
    <rect x="150" y="34" width="60" height="22" rx="7" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M164 41h32" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round"/>
    <rect x="86" y="72" width="20" height="20" rx="5" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M91 82l4 5 9-12" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="118" y="77" width="88" height="10" rx="5" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2"/>
    <rect x="86" y="116" width="20" height="20" rx="5" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M91 126l4 5 9-12" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="118" y="121" width="124" height="10" rx="5" fill="var(--cb-2)" stroke="var(--sc-line)" stroke-width="2"/>
    <rect x="86" y="160" width="20" height="20" rx="5" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M91 170l4 5 9-12" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="118" y="165" width="62" height="10" rx="5" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2"/>
    <g stroke="var(--sc-line)" stroke-width="2" stroke-linecap="round" opacity=".6">
      <path d="M248 72h12M248 96h12M248 120h12M248 144h12M248 168h12"/>
    </g>
    <path d="M86 206h132" stroke="var(--sc-dim)" stroke-width="3" stroke-linecap="round"/>
    <path d="M86 206h78" stroke="var(--cb-accent)" stroke-width="5" stroke-linecap="round"/>
    ${chip(60, 30, L1(L, 0, '打分'))}${link(76, 44, 96, 66)}
    ${chip(296, 250, L1(L, 1, '对照'))}${link(284, 240, 254, 216)}`;
