const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M56 238h248" fill="none" stroke="var(--sc-dim)" stroke-width="2" stroke-dasharray="4 7"/>
    <path class="sc-pop" d="M92 218Q128 122 216 148" fill="none" stroke="var(--cb-accent)" stroke-width="6" stroke-linecap="round"/>
    <g fill="var(--sc-line)" opacity=".5">
      <circle cx="112" cy="192" r="2"/><circle cx="132" cy="168" r="2"/>
      <circle cx="154" cy="150" r="2"/><circle cx="178" cy="142" r="2"/>
    </g>
    <rect class="sc-pop" x="208" y="134" width="20" height="20" rx="4" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3" style="animation-delay:-.4s"/>
    <g class="sc-pop" style="animation-delay:-.7s" stroke="var(--cb-2)" stroke-width="2.5" stroke-linecap="round" fill="none">
      <path d="M258 76l14 12-14 12M290 76l14 12-14 12"/>
      <path d="M276 88h12"/>
    </g>
    <g fill="var(--sc-line)" opacity=".45">
      <path d="M96 238v-12M140 238v-10M184 238v-8"/>
    </g>
    ${chip(82, 60, L1(L, 0, '能弯'))}${link(102, 76, 128, 154)}
    ${chip(292, 216, L1(L, 1, '变通'))}${link(274, 202, 232, 162)}`;
