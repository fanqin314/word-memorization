const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <line x1="16" y1="240" x2="344" y2="240" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    <g fill="none" stroke="var(--sc-dim)" stroke-width="1.8" stroke-linecap="round" opacity=".45">
      <path d="M24 240v-10M44 240v-6M64 240v-10M84 240v-6M104 240v-10M124 240v-6M144 240v-10M164 240v-6M184 240v-10M204 240v-6M224 240v-10M244 240v-6M264 240v-10M284 240v-6M304 240v-10M324 240v-6"/>
    </g>
    <g class="sc-pop">
      <path d="M64 236h124v-14H64z" fill="var(--cb-accent)" opacity=".35" stroke="var(--sc-line)" stroke-width="2.5"/>
      <path d="M126 222v-56" fill="none" stroke="var(--sc-line)" stroke-width="3"/>
    </g>
    <path class="sc-pop" d="M56 160h140" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round" style="animation-delay:-.4s"/>
    <path d="M126 164v32" fill="none" stroke="var(--cb-2)" stroke-width="2.6" stroke-linecap="round"/>
    <g class="sc-pop" style="animation-delay:-.9s">
      <path d="M56 164l-20 30h40z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
      <path d="M196 164l-20 30h40z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    </g>
    <path d="M32 206h32l-4 16H36z" fill="var(--cb-2)" opacity=".5"/>
    <g class="sc-pop" style="animation-delay:-1.6s">
      <rect x="182" y="190" width="18" height="14" rx="1" fill="var(--cb-3)" opacity=".55" stroke="var(--sc-line)" stroke-width="2"/>
      <rect x="204" y="196" width="12" height="8" rx="1" fill="var(--cb-3)" opacity=".55" stroke="var(--sc-line)" stroke-width="2"/>
    </g>
    <g opacity=".6">
      <rect x="252" y="212" width="24" height="20" rx="1" fill="var(--cb-3)" stroke="var(--sc-line)" stroke-width="2"/>
      <rect x="282" y="218" width="16" height="14" rx="1" fill="var(--cb-3)" stroke="var(--sc-line)" stroke-width="2"/>
      <rect x="304" y="222" width="11" height="10" rx="1" fill="var(--cb-3)" stroke="var(--sc-line)" stroke-width="2"/>
    </g>
    <path d="M296 130v66" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M252 130h44" fill="none" stroke="var(--cb-accent)" stroke-width="1.8" opacity=".35"/>
    ${chip(56, 96, L1(L, 0, '添到齐'))}${link(70, 108, 92, 156)}
    ${chip(232, 96, L1(L, 1, '回正'))}${link(258, 108, 278, 124)}`;
