const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M52 158H308" fill="none" stroke="var(--sc-dim)" stroke-width="2" stroke-dasharray="5 7"/>
    <path d="M196 158a64 64 0 0 1 128 0" fill="var(--cb-accent)" opacity=".2"/>
    <circle class="sc-pop" cx="260" cy="146" r="24" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <g stroke="var(--cb-accent)" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".7">
      <path d="M260 110V98M226 122l-9-9M294 122l9-9M212 154h-10"/>
    </g>
    <path d="M62 234q40-26 84-38t78-10" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".4" stroke-dasharray="4 6"/>
    <g class="sc-pop" style="animation-delay:-.5s" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M124 186q8-18 20-18t20 18M144 168v-16M132 158l12-8 12 8"/>
      <path d="M138 152h26" stroke="var(--cb-2)" stroke-width="3.5"/>
    </g>
    <g fill="var(--sc-line)" opacity=".5">
      <ellipse cx="86" cy="222" rx="4" ry="6" transform="rotate(-25 86 222)"/>
      <ellipse cx="104" cy="214" rx="4" ry="6" transform="rotate(-25 104 214)"/>
    </g>
    ${chip(294, 62, L1(L, 0, '向前'))}${link(280, 76, 264, 112)}
    ${chip(76, 246, L1(L, 1, '望见'))}${link(100, 232, 122, 196)}`;
