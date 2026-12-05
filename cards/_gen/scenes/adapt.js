const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M40 232H320" fill="none" stroke="var(--sc-dim)" stroke-width="2" stroke-dasharray="5 7"/>
    <g opacity=".55">
      <path d="M52 74l18 22M74 66l18 26M96 60l16 24" fill="none" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g class="sc-pop">
      <circle cx="294" cy="66" r="20" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M294 34v-10M294 108v10M262 66h-10M336 66h10M272 44l-8-8M316 44l8-8M272 88l-8 8M316 88l8 8" fill="none" stroke="var(--sc-line)" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.5s">
      <path d="M170 232V124" fill="none" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
      <path d="M170 152Q204 134 214 110Q178 114 170 152Z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
      <path d="M170 182Q208 174 218 152Q182 154 170 182Z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
      <path d="M170 206Q136 202 126 180Q160 178 170 206Z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    </g>
    <path d="M228 96Q204 82 188 92" fill="none" stroke="var(--sc-line)" stroke-width="2.2" stroke-dasharray="4 5" opacity=".7"/>
    <path d="M188 92l-12 2 8 10z" fill="var(--sc-line)" opacity=".6"/>
    ${chip(58, 108, L1(L, 0, '转个向'))}${link(84, 118, 150, 148)}
    ${chip(292, 200, L1(L, 1, '照样活'))}${link(268, 194, 214, 208)}`;
