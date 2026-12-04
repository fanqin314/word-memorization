const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <path d="M52 196q34 8 68 0t68 0" fill="none" stroke="var(--sc-dim)" stroke-width="2" stroke-dasharray="4 6"/>
    <path d="M52 212q34 8 68 0t68 0" fill="none" stroke="var(--sc-dim)" stroke-width="1.5" stroke-dasharray="4 6" opacity=".6"/>
    <g class="sc-pop">
      <rect x="66" y="158" width="40" height="34" rx="5" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M78 158v-6a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v6" fill="none" stroke="var(--sc-line)" stroke-width="2.5"/>
      <path d="M74 172h24" stroke="var(--sc-line)" stroke-width="2" opacity=".7"/>
    </g>
    <g fill="var(--sc-line)" opacity=".55">
      <ellipse cx="116" cy="188" rx="4" ry="6" transform="rotate(-20 116 188)"/>
      <ellipse cx="130" cy="178" rx="4" ry="6" transform="rotate(-20 130 178)"/>
      <ellipse cx="144" cy="168" rx="4" ry="6" transform="rotate(-20 144 168)"/>
    </g>
    ${link(150, 160, 224, 112)}
    <g class="sc-pop" style="animation-delay:-.6s">
      <path d="M226 116h62l-10 18h-42z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
      <path d="M256 116V74" stroke="var(--sc-line)" stroke-width="2.5"/>
      <path d="M258 76l26 30h-26z" fill="var(--cb-3-soft)" stroke="var(--sc-line)" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M212 142q14 6 28 0t28 0" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".6"/>
    </g>
    ${chip(296, 58, L1(L, 0, '撒手'))}${link(278, 72, 258, 92)}
    ${chip(74, 236, L1(L, 1, '留在岸上'))}`;
