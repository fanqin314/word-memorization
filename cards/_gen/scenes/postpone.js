const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <g fill="none" stroke="var(--cb-3)" stroke-width="2" stroke-linecap="round" opacity=".45">
      <path d="M46 18l-5 16M86 30l-5 16M126 12l-5 16M166 26l-5 16M206 14l-5 16M246 30l-5 16M286 16l-5 16"/>
    </g>
    <g class="sc-pop">
      <rect x="34" y="150" width="58" height="42" rx="4" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <rect x="104" y="150" width="58" height="42" rx="4" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <rect x="174" y="150" width="58" height="42" rx="4" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <rect x="244" y="150" width="58" height="42" rx="4" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    </g>
    <path d="M52 168h22M122 168h22M192 168h22M262 168h22" fill="none" stroke="var(--sc-dim)" stroke-width="2.5"/>
    <rect x="180" y="142" width="46" height="58" rx="6" fill="none" stroke="var(--cb-accent)" stroke-width="4"/>
    <path class="sc-float" d="M196 128q26-32 66-30" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-dasharray="6 7" stroke-linecap="round"/>
    <path d="M262 98l14 0-7 12z" fill="var(--cb-accent)" opacity=".8"/>
    <g class="sc-pop" style="animation-delay:-.6s">
      <path d="M298 186v-52q34-22 34 0v52z" fill="var(--cb-accent-soft)" fill-opacity=".55" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M332 158v30q0 8-8 8" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round"/>
    </g>
    ${chip(62, 230, L1(L, 0, '放到后'))}${link(92, 220, 116, 196)}
    ${chip(296, 230, L1(L, 1, '改期'))}${link(296, 218, 296, 200)}`;
