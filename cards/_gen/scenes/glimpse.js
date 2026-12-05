const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <rect x="26" y="42" width="308" height="176" rx="6" fill="none" stroke="var(--sc-line)" stroke-width="4"/>
    <rect x="40" y="56" width="280" height="148" rx="3" fill="var(--cb-3-soft)" fill-opacity=".35" stroke="none"/>
    <path d="M48 176q46-38 96-4 40-30 84 6" fill="none" stroke="var(--cb-3)" stroke-width="2.4" opacity=".55"/>
    <path d="M56 192h100" fill="none" stroke="var(--cb-3)" stroke-width="2" stroke-dasharray="6 7" opacity=".5"/>
    <g class="sc-pop" fill="none" stroke="var(--cb-2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M222 152q0-8 8-8h24q8 0 8 8v10h-40z"/>
      <path d="M262 158l12-18 10 4-9 16"/>
      <circle cx="286" cy="140" r="4.6"/>
      <path d="M286 134l3-10M289 124l-4-4M289 124l5-2"/>
      <path d="M228 176v16M242 176v16M258 176v16M272 176v16"/>
    </g>
    <g fill="none" stroke="var(--cb-accent)" stroke-width="2.2" opacity=".45">
      <path d="M304 200v-56M304 164l-12-10M304 180l13-11"/>
    </g>
    <path d="M226 62l-16 12M226 62l-4 20" fill="none" stroke="var(--cb-2)" stroke-width="2" opacity=".3"/>
    ${chip(84, 236, L1(L, 0, '车窗'))}${link(126, 226, 176, 208)}
    ${chip(288, 236, L1(L, 1, '一瞬'))}${link(258, 226, 246, 200)}`;
