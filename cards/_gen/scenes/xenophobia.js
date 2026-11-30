const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <rect x="104" y="58" width="164" height="170" rx="6" fill="rgba(251,246,236,.07)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M104 96h164M104 134h164M104 172h164M104 210h164" stroke="var(--sc-dim)" stroke-width="1.8"/>
    <path d="M140 58v38M196 58v38M252 58v38M118 96v38M170 96v38M226 96v38M140 134v38M196 134v38M118 172v38M170 172v38M226 172v38" stroke="var(--sc-dim)" stroke-width="1.8"/>
    <rect x="152" y="128" width="68" height="100" rx="4" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M169 134v88M186 134v88M203 134v88" stroke="var(--sc-line)" stroke-width="2" opacity=".55"/>
    <circle cx="180" cy="182" r="4" fill="var(--cb-2)"/>
    <g fill="var(--cb-accent)">
      <circle cx="66" cy="132" r="5.5" opacity=".55"/><circle cx="66" cy="156" r="5.5" opacity=".7"/>
      <circle cx="66" cy="180" r="5.5" opacity=".5"/><circle cx="66" cy="204" r="5.5" opacity=".65"/>
    </g>
    <path d="M40 112h56M96 112l-11-6M96 112l-11 6" fill="none" stroke="var(--cb-accent)" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M98 120l-40-32" fill="none" stroke="var(--cb-2)" stroke-width="2.5" stroke-dasharray="6 6" stroke-linecap="round"/>
    <path d="M58 88l13 2M58 88l1 13" fill="none" stroke="var(--cb-2)" stroke-width="2.5" stroke-linecap="round"/>
    ${chip(70, 40, L1(L, 0, '外来'))}
    ${chip(300, 246, L1(L, 1, '排斥'))}${link(288, 236, 268, 220)}`;
