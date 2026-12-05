const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <line x1="26" y1="226" x2="334" y2="226" stroke="var(--sc-dim)" stroke-width="3" stroke-linecap="round"/>
    <g class="sc-pop">
      <circle cx="98" cy="96" r="14" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M78 186v-46q0-16 20-16t20 16v46" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M70 152l-16 10M126 150l16-11" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.5s">
      <circle cx="264" cy="98" r="14" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M244 186v-42q0-16 20-16t20 16v42" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M278 128q12-6 12-18" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round"/>
    </g>
    <rect x="146" y="138" width="52" height="34" rx="3" fill="#FFFCF5" fill-opacity=".6" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M154 148h22M154 156h16M154 164h20" fill="none" stroke="var(--cb-3)" stroke-width="2" opacity=".6"/>
    <rect x="210" y="140" width="34" height="30" rx="3" fill="var(--cb-3-soft)" fill-opacity=".6" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M218 150h12M218 158h12" fill="none" stroke="var(--cb-3)" stroke-width="2" opacity=".55"/>
    <path class="sc-float" d="M120 116h40" fill="none" stroke="var(--cb-accent)" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round"/>
    <path d="M166 116l-10-4v8z" fill="var(--cb-accent)" opacity=".75"/>
    <path class="sc-float" d="M244 122h-38" fill="none" stroke="var(--cb-2)" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round" style="animation-delay:-.6s"/>
    <path d="M200 122l10-4v8z" fill="var(--cb-2)" opacity=".75"/>
    ${chip(72, 46, L1(L, 0, '开条件'))}${link(96, 58, 98, 80)}
    ${chip(288, 46, L1(L, 1, '谈成'))}${link(280, 58, 266, 82)}`;
