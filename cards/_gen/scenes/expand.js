const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <rect x="96" y="58" width="168" height="164" rx="18" fill="none" stroke="var(--sc-line)" stroke-width="2.5" opacity=".55"/>
    <rect x="124" y="86" width="112" height="108" rx="14" fill="none" stroke="var(--sc-line)" stroke-width="3" opacity=".8"/>
    <rect x="152" y="114" width="56" height="52" rx="10" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <g fill="var(--cb-3)" opacity=".85">
      <circle cx="76" cy="140" r="3.2"/><circle cx="284" cy="140" r="3.2"/>
    </g>
    <g fill="none" stroke="var(--cb-accent)" stroke-width="3.5" stroke-linecap="round">
      <path d="M90 52l-18-18M72 34h13M72 34v13"/>
      <path d="M270 52l18-18M288 34h-13M288 34v13"/>
      <path d="M90 228l-18 18M72 246h13M72 246v-13"/>
      <path d="M270 228l18 18M288 246h-13M288 246v-13"/>
    </g>
    ${chip(180, 26, L1(L, 0, '扩散'))}
    ${chip(180, 254, L1(L, 1, '扩大'))}`;
