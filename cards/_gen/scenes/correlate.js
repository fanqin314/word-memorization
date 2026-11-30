const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M52 50v176h254" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M78 212L272 100" fill="none" stroke="var(--cb-2)" stroke-width="2.5" stroke-dasharray="7 7" stroke-linecap="round" opacity=".9"/>
    <path d="M178 158H52M178 158v68" fill="none" stroke="var(--sc-dim)" stroke-width="1.8" stroke-dasharray="3 5"/>
    <g fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2.5">
      <circle cx="96" cy="204" r="5.5"/><circle cx="124" cy="186" r="5.5"/>
      <circle cx="150" cy="176" r="5.5"/><circle cx="178" cy="158" r="6.5"/>
      <circle cx="206" cy="142" r="5.5"/><circle cx="236" cy="120" r="5.5"/>
      <circle cx="262" cy="108" r="5.5"/>
    </g>
    ${chip(292, 60, L1(L, 0, '同向'))}${link(280, 70, 258, 100)}
    ${chip(78, 246, L1(L, 1, '非因果'))}${link(90, 234, 132, 226)}`;
