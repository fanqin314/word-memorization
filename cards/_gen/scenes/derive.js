const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <g class="sc-pop" style="animation-delay:-.2s">
      <path d="M28 84q26-10 52 0t52 0t52 0t52 0t52 0t52 0" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <path d="M28 110q26 10 52 0t52 0t52 0t52 0t52 0t52 0" fill="none" stroke="var(--sc-line)" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.7s">
      <path d="M262 104Q216 122 194 152T148 186" fill="none" stroke="var(--sc-line)" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M262 108Q220 126 200 154T154 190" fill="none" stroke="var(--sc-line)" stroke-width="2" stroke-dasharray="5 8" opacity=".6"/>
    </g>
    <g opacity=".8">
      <path d="M48 200H176M48 218H176M48 236H150" fill="none" stroke="var(--sc-line)" stroke-width="2.4" stroke-dasharray="7 6"/>
      <path d="M56 188H186" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".55"/>
    </g>
    <g class="sc-pop" style="animation-delay:-1.2s">
      <circle cx="286" cy="58" r="16" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M286 32V22M286 84v10M260 58h-10M312 58h10" fill="none" stroke="var(--sc-line)" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    ${chip(300, 132, L1(L, 0, '引一支'))}${link(280, 122, 246, 114)}
    ${chip(78, 46, L1(L, 1, '源自上游'))}${link(104, 56, 130, 80)}`;
