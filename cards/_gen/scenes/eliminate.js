const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M28 240H336" fill="none" stroke="var(--sc-dim)" stroke-width="2" stroke-dasharray="5 7"/>
    <g class="sc-pop" style="animation-delay:-.2s">
      <path d="M56 62h104M56 94h104M56 126h104" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round" opacity=".62"/>
      <circle cx="40" cy="62" r="5" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <circle cx="40" cy="94" r="5" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <circle cx="40" cy="126" r="5" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    </g>
    <path d="M70 84l24 20M94 84l-24 20" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round"/>
    <path d="M70 84l24 20M94 84l-24 20" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round" opacity=".45" transform="translate(52 0)"/>
    <path d="M178 46V240" fill="none" stroke="var(--sc-line)" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>
    <path d="M188 46V240" fill="none" stroke="var(--sc-line)" stroke-width="1.6" opacity=".4"/>
    <g class="sc-pop" style="animation-delay:-.9s">
      <circle cx="216" cy="106" r="9" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <path d="M216 115v22M216 122l-10 8M216 122l10 8M216 137l-8 14M216 137l8 14" fill="none" stroke="var(--sc-line)" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M200 110h-10M196 124h-12M200 138h-9" fill="none" stroke="var(--sc-line)" stroke-width="1.8" stroke-dasharray="3 4" opacity=".45"/>
    </g>
    <g class="sc-pop" style="animation-delay:-1.3s">
      <path d="M244 66h86M244 92h58M244 118h72" fill="none" stroke="var(--sc-line)" stroke-width="2.6" stroke-linecap="round" opacity=".4"/>
      <circle cx="232" cy="66" r="3.5" fill="var(--sc-line)" opacity=".5"/>
      <circle cx="232" cy="92" r="3.5" fill="var(--sc-line)" opacity=".5"/>
    </g>
    <path d="M232 170h68v40h-68z" fill="none" stroke="var(--sc-line)" stroke-width="2.4" stroke-dasharray="6 6" opacity=".6"/>
    <path d="M248 186l16 8M264 186l-16 8" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".25"/>
    ${chip(112, 42, L1(L, 0, '划掉'))}${link(128, 54, 134, 84)}
    ${chip(280, 236, L1(L, 1, '请出门外'))}${link(256, 226, 216, 150)}`;
