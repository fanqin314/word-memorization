const { chip, link, L1 } = require('../scene-kit');

module.exports = L => `
    <line x1="24" y1="242" x2="336" y2="242" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    <g class="sc-pop">
      <path d="M40 196h104l-10 44H50z" fill="none" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M48 226h88M54 236h76" fill="none" stroke="var(--sc-dim)" stroke-width="2"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.6s">
      <circle cx="62" cy="192" r="10" fill="var(--cb-accent)" opacity=".9"/>
      <circle cx="86" cy="186" r="9" fill="var(--cb-3)" opacity=".9"/>
      <circle cx="110" cy="192" r="10" fill="var(--cb-accent)" opacity=".9"/>
      <circle cx="132" cy="186" r="8" fill="var(--cb-3)" opacity=".9"/>
      <circle cx="74" cy="176" r="8" fill="var(--cb-accent)" opacity=".85"/>
      <circle cx="100" cy="172" r="8.5" fill="var(--cb-2)" opacity=".8"/>
      <circle cx="122" cy="176" r="7.5" fill="var(--cb-accent)" opacity=".85"/>
      <circle cx="88" cy="160" r="7" fill="var(--cb-3)" opacity=".8"/>
    </g>
    <g opacity=".4">
      <circle cx="176" cy="236" r="6" fill="var(--cb-accent)"/>
      <circle cx="198" cy="244" r="5" fill="var(--cb-3)"/>
      <circle cx="156" cy="248" r="4.5" fill="var(--cb-accent)"/>
    </g>
    <g class="sc-pop" style="animation-delay:-1.2s">
      <path d="M232 200h92l-8 40h-76z" fill="none" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M240 228h76M246 238h64" fill="none" stroke="var(--sc-dim)" stroke-width="2"/>
      <circle cx="252" cy="196" r="8" fill="var(--cb-accent)" opacity=".9"/>
      <circle cx="272" cy="190" r="7" fill="var(--cb-3)" opacity=".9"/>
      <circle cx="292" cy="196" r="8" fill="var(--cb-accent)" opacity=".9"/>
      <circle cx="310" cy="192" r="6.5" fill="var(--cb-2)" opacity=".8"/>
      <circle cx="282" cy="180" r="6.5" fill="var(--cb-accent)" opacity=".85"/>
    </g>
    <path d="M20 12q34 22 54 46M52 10q26 18 38 40" fill="none" stroke="var(--cb-2)" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
    <g opacity=".75">
      <ellipse cx="34" cy="62" rx="12" ry="5.5" transform="rotate(-26 34 62)" fill="var(--cb-2-soft)" stroke="var(--cb-2)" stroke-width="1.8"/>
      <ellipse cx="70" cy="52" rx="11" ry="5" transform="rotate(18 70 52)" fill="var(--cb-2-soft)" stroke="var(--cb-2)" stroke-width="1.8"/>
      <circle cx="48" cy="44" r="6" fill="var(--cb-accent)"/>
      <circle cx="80" cy="34" r="5.5" fill="var(--cb-3)"/>
    </g>
    ${chip(72, 118, L1(L, 0, '满到溢出'))}${link(86, 132, 92, 152)}
    ${chip(276, 152, L1(L, 1, '还装得下'))}${link(276, 166, 278, 188)}`;
