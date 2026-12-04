const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M52 150H308" fill="none" stroke="var(--sc-dim)" stroke-width="2" stroke-dasharray="5 7"/>
    <path d="M180 150a58 58 0 0 1 116 0" fill="var(--cb-accent)" opacity=".12"/>
    <path d="M226 150a34 34 0 0 1 68 0" fill="var(--cb-accent)" opacity=".28"/>
    <g class="sc-pop">
      <circle cx="260" cy="140" r="22" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    </g>
    <g stroke="var(--cb-accent)" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".7">
      <path d="M260 108V96M228 118l-9-9M292 118l9-9M214 148h-10M306 148h10"/>
    </g>
    <path d="M70 196q28-12 56-22t56-8" fill="none" stroke="var(--sc-dim)" stroke-width="2" stroke-dasharray="3 7"/>
    <g class="sc-pop" style="animation-delay:-.5s">
      <path d="M158 178q7-16 18-16t18 16M176 162v-16M164 152l12-8 12 8" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M172 146h26" stroke="var(--cb-2)" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g fill="var(--sc-line)" opacity=".5">
      <ellipse cx="112" cy="190" rx="4" ry="6" transform="rotate(-25 112 190)"/>
      <ellipse cx="132" cy="184" rx="4" ry="6" transform="rotate(-25 132 184)"/>
    </g>
    ${chip(292, 62, L1(L, 0, '提前'))}${link(280, 76, 262, 108)}
    ${chip(72, 232, L1(L, 1, '望见'))}${link(96, 218, 140, 182)}`;
