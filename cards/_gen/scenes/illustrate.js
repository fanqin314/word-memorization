const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <line x1="30" y1="234" x2="330" y2="234" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    <g class="sc-pop">
      <path d="M44 96h56v34a10 10 0 0 1-10 10H54a10 10 0 0 1-10-10z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M100 104h12l12-14" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round"/>
    </g>
    <path class="sc-float" d="M124 90q8 18 6 34" fill="none" stroke="var(--cb-2)" stroke-width="3" stroke-dasharray="10 7" stroke-linecap="round"/>
    <g class="sc-pop" style="animation-delay:-.4s">
      <path d="M112 128h36l-4 34h-28z" fill="none" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M116 148h28l-2 12h-24z" fill="var(--cb-2)" fill-opacity=".26" stroke="none"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.7s">
      <rect x="204" y="72" width="126" height="112" rx="4" fill="var(--cb-2-soft)" fill-opacity=".45" stroke="var(--sc-line)" stroke-width="3.5"/>
      <rect x="216" y="86" width="22" height="16" rx="2" fill="none" stroke="var(--cb-accent)" stroke-width="2"/>
      <rect x="216" y="116" width="22" height="16" rx="2" fill="none" stroke="var(--cb-accent)" stroke-width="2"/>
      <rect x="216" y="146" width="22" height="16" rx="2" fill="none" stroke="var(--cb-accent)" stroke-width="2"/>
      <path d="M246 94h18v22h-18M246 124h18v22h-18" fill="none" stroke="var(--cb-2)" stroke-width="2"/>
      <path d="M272 94h44M272 124h34M272 154h48" fill="none" stroke="var(--cb-accent)" stroke-width="2" opacity=".55"/>
    </g>
    <circle cx="158" cy="58" r="2.6" fill="var(--cb-2)" opacity=".5"/>
    <circle cx="172" cy="48" r="2.2" fill="var(--cb-2)" opacity=".4"/>
    ${chip(58, 190, L1(L, 0, '演示'))}${link(80, 180, 100, 166)}
    ${chip(268, 218, L1(L, 1, '讲清'))}${link(268, 206, 268, 188)}`;
