'use strict';
/* 眉头：adapt —— 换了环境，叶片重新转向，仍旧挺立。
   字母动画：每个字母先被横向压扁，再回弹到正常宽度——「把自己调成合适的形状」。 */
module.exports = {
  css: `
.ad-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-adapt{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-adapt svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.85;}
.hero-adapt .ad-env{fill:none;stroke:currentColor;stroke-width:1.1;stroke-dasharray:3 9;opacity:.26;}
.hero-adapt .ad-tick{fill:none;stroke:var(--cb-3);stroke-width:1.4;opacity:.42;}
.hero-adapt .ad-lamp{fill:var(--cb-2);fill-opacity:.28;stroke:var(--cb-2);stroke-width:1.6;}
.hero-adapt .ad-ray{fill:none;stroke:var(--cb-2);stroke-width:1.3;stroke-linecap:round;opacity:.5;animation:adRay 4.4s ease-in-out infinite;}
.hero-adapt .ad-stem{fill:none;stroke:var(--cb-accent);stroke-width:2.6;stroke-linecap:round;}
.hero-adapt .ad-leaf{fill:var(--cb-accent);fill-opacity:.22;stroke:var(--cb-accent);stroke-width:2;transform-box:fill-box;animation:adTurn 6s ease-in-out infinite;}
.hero-adapt .ad-leaf.a{transform-origin:100% 55%;animation-delay:0s;}
.hero-adapt .ad-leaf.b{transform-origin:0% 55%;animation-delay:.7s;}
.hero-adapt .ad-leaf.c{transform-origin:100% 55%;animation-delay:1.4s;}
.hero-adapt .ad-far{fill:var(--cb-3);fill-opacity:.16;stroke:var(--cb-3);stroke-width:1.4;opacity:.6;}
.hero-adapt .ad-hill{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.2;}
@keyframes adTurn{0%,100%{transform:rotate(-11deg);}50%{transform:rotate(9deg);}}
@keyframes adRay{0%,100%{opacity:.22;}50%{opacity:.62;}}
/* —— 专属字母动画：压扁 → 回弹，像把自己调成合适的形状 —— */
.word-anim .letter{opacity:0;animation:adFit .92s cubic-bezier(.2,.9,.3,1.15) forwards;}
.word-anim .l1{animation-delay:.06s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.18s;color:var(--ink);}
.word-anim .l3{animation-delay:.30s;color:var(--cb-3);}
.word-anim .l4{animation-delay:.42s;color:var(--cb-2);}
.word-anim .l5{animation-delay:.54s;color:var(--cb-accent);}
@keyframes adFit{0%{opacity:0;transform:scaleX(.35) translateY(-9px);filter:blur(5px);}58%{opacity:1;transform:scaleX(1.16) translateY(2px);filter:blur(0);}100%{opacity:1;transform:scaleX(1) translateY(0);}}
@media (max-width:640px){.hero-adapt svg{width:148%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-adapt *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="ad-band" aria-hidden="true"></div>
    <div class="hero-adapt" aria-hidden="true">
      <svg viewBox="0 0 900 190" preserveAspectRatio="none" role="presentation">
        <path class="ad-env" d="M0 40H900"/>
        <path class="ad-env" d="M0 166H900"/>
        <path class="ad-tick" d="M300 40v-9M380 40v-14M460 40v-9M540 40v-14M620 40v-9M700 40v-14M780 40v-9M860 40v-14"/>
        <path class="ad-tick" d="M300 166v9M380 166v14M460 166v9M540 166v14M620 166v9M700 166v14M780 166v9M860 166v14"/>
        <circle class="ad-lamp" cx="46" cy="40" r="13"/>
        <path class="ad-ray" d="M46 66v30M22 46l-12 9M70 46l12 9M30 22l-8-11M62 22l8-11"/>
        <path class="ad-hill" d="M480 166q50-22 96-4t92 2"/>
        <g class="ad-far">
          <path d="M742 166V132M742 144l-16-8M742 152l14-7"/>
          <path d="M812 166V140M812 150l-12-7"/>
        </g>
        <path class="ad-stem" d="M150 170V92"/>
        <path class="ad-leaf a" d="M150 108Q116 100 108 76Q146 76 150 108Z"/>
        <path class="ad-leaf b" d="M150 132Q184 122 190 98Q154 100 150 132Z"/>
        <path class="ad-leaf c" d="M150 154Q120 150 112 128Q146 128 150 154Z"/>
        <path class="ad-hill" d="M60 178h780" style="opacity:.14"/>
      </svg>
    </div>`,
  mirror: false
};
