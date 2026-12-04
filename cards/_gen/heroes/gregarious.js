'use strict';
/* 眉头：gregarious —— 一群小点彼此连成群落，几个游离的伙伴从远处归队。 */
module.exports = {
  css: `
.hero::before{display:none!important;}
.gr-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-gregarious{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-gregarious svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.75;}
.hero-gregarious .gr-cluster{transform-box:fill-box;transform-origin:center;animation:grBreath 4.6s ease-in-out infinite;}
.hero-gregarious .gr-link{fill:none;stroke:var(--cb-2);stroke-width:1.1;stroke-opacity:.3;}
.hero-gregarious .gr-ring{fill:none;stroke:currentColor;stroke-width:1;stroke-dasharray:3 7;opacity:.18;}
.hero-gregarious .gr-node{fill:var(--cb-2);fill-opacity:.68;stroke:var(--cb-2);stroke-opacity:.5;stroke-width:1;}
.hero-gregarious .gr-heart{fill:var(--cb-accent);fill-opacity:.75;stroke:var(--cb-accent);stroke-width:1.2;}
.hero-gregarious .gr-new{fill:var(--cb-3);fill-opacity:.75;stroke:var(--cb-3);stroke-width:1;animation:grJoin 7s ease-in-out infinite;}
@keyframes grBreath{0%,100%{transform:scale(1);}50%{transform:scale(1.07);}}
@keyframes grJoin{0%,14%{transform:translate(var(--fx),var(--fy));opacity:.2;}52%,78%{transform:translate(0,0);opacity:.95;}100%{transform:translate(var(--fx),var(--fy));opacity:.2;}}
@media (max-width:640px){.hero-gregarious svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-gregarious *{animation:none!important;}}
`,
  html: `    <div class="gr-band" aria-hidden="true"></div>
    <div class="hero-gregarious" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <ellipse class="gr-ring" cx="170" cy="106" rx="56" ry="36"/>
        <g class="gr-cluster">
          <path class="gr-link" d="M170 106L170 73M170 106L196 84M170 106L204 106M170 106L196 128M170 106L170 139M170 106L144 128M170 106L136 106M170 106L144 84"/>
          <path class="gr-link" d="M170 73L196 84L204 106L196 128L170 139L144 128L136 106L144 84Z"/>
          <circle class="gr-node" cx="170" cy="73" r="5.5"/>
          <circle class="gr-node" cx="196" cy="84" r="5"/>
          <circle class="gr-node" cx="204" cy="106" r="5.5"/>
          <circle class="gr-node" cx="196" cy="128" r="5"/>
          <circle class="gr-node" cx="170" cy="139" r="5.5"/>
          <circle class="gr-node" cx="144" cy="128" r="5"/>
          <circle class="gr-node" cx="136" cy="106" r="5.5"/>
          <circle class="gr-node" cx="144" cy="84" r="5"/>
          <circle class="gr-heart" cx="170" cy="106" r="8"/>
        </g>
        <circle class="gr-new" style="--fx:-150px;--fy:-40px;animation-delay:0s" cx="116" cy="78" r="4.5"/>
        <circle class="gr-new" style="--fx:160px;--fy:34px;animation-delay:1.2s" cx="224" cy="132" r="4.5"/>
        <circle class="gr-new" style="--fx:-170px;--fy:52px;animation-delay:2.6s" cx="110" cy="134" r="4"/>
        <circle class="gr-new" style="--fx:168px;--fy:-48px;animation-delay:4.1s" cx="228" cy="80" r="4"/>
      </svg>
    </div>`
};
