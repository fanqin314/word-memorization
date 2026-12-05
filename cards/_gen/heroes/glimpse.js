'use strict';
/* 眉头：glimpse —— 车窗框横贯画面，窗外右侧一只鹿立在林间、左侧远山与湖面。
   字母动画：每个字母像被飞驰的车窗「扫」过，先糊后清、向左一顿才定格。 */
module.exports = {
  css: `
.gl-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-glimpse{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-glimpse svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.9;}
.hero-glimpse .gl-frame{fill:none;stroke:var(--ink);stroke-width:2.6;opacity:.5;}
.hero-glimpse .gl-frame.thin{stroke-width:1.4;opacity:.22;}
.hero-glimpse .gl-hill{fill:none;stroke:var(--cb-3);stroke-width:1.8;opacity:.5;}
.hero-glimpse .gl-water{fill:none;stroke:var(--cb-3);stroke-width:1.3;stroke-dasharray:6 8;opacity:.45;animation:glWater 7s linear infinite;}
.hero-glimpse .gl-tree{fill:none;stroke:var(--cb-accent);stroke-width:1.8;opacity:.45;}
.hero-glimpse .gl-deer{fill:none;stroke:var(--cb-2);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;opacity:.85;}
.hero-glimpse .gl-deer.dim{stroke:var(--cb-3);opacity:.4;}
.hero-glimpse .gl-streak{fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;opacity:.18;animation:glStreak 4.5s linear infinite;}
.hero-glimpse .gl-shine{fill:none;stroke:var(--cb-2);stroke-width:1.2;opacity:.2;}
@keyframes glWater{to{stroke-dashoffset:-70;}}
@keyframes glStreak{0%{opacity:.06;transform:translateX(16px);}60%{opacity:.26;}100%{opacity:.06;transform:translateX(-16px);}}
/* —— 专属字母动画：被车窗扫过，糊 → 清 → 向左顿住 —— */
.word-anim .letter{opacity:0;animation:glPeek 1s cubic-bezier(.22,.9,.28,1) forwards;}
.word-anim .l1{animation-delay:.02s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.10s;color:var(--ink);}
.word-anim .l3{animation-delay:.18s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.26s;color:var(--ink);}
.word-anim .l5{animation-delay:.34s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.42s;color:var(--cb-accent);}
.word-anim .l7{animation-delay:.50s;color:var(--ink);}
@keyframes glPeek{0%{opacity:0;transform:translateX(34px) scale(1.12);filter:blur(8px);}42%{opacity:1;filter:blur(.6px);transform:translateX(0) scale(1.02);}62%{opacity:1;filter:blur(0);transform:translateX(-2px) scale(1);}100%{opacity:1;transform:translateX(0) scale(1);}}
@media (max-width:640px){.hero-glimpse svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-glimpse *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="gl-band" aria-hidden="true"></div>
    <div class="hero-glimpse" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="gl-streak" d="M40 48H276"/><path class="gl-streak" d="M632 34H864" style="animation-delay:-1.6s"/>
        <path class="gl-hill" d="M24 132q56-42 114-6 46-32 88 6"/>
        <path class="gl-water" d="M26 156h186"/>
        <g class="gl-tree dim"><path d="M236 172v-38M236 150l-11-9M236 159l11-8"/></g>
        <g class="gl-tree">
          <path d="M866 190v-64M866 144l-14-12M866 160l15-13"/>
          <path d="M836 192v-30M836 174l-9-7"/>
        </g>
        <g class="gl-deer">
          <path d="M700 132q0-11 11-11h36q11 0 11 11v16h-58z"/>
          <path d="M758 140l18-24 14 8-14 24"/>
          <circle cx="792" cy="112" r="6.4"/>
          <path d="M792 105l4-13M796 92l-6-4M796 92l6-3"/>
          <path d="M706 148v40M724 148v40M744 148v40M760 148v40"/>
          <path d="M702 188h10M720 188h10M740 188h10M756 188h10"/>
        </g>
        <path class="gl-frame" d="M0 190H900"/>
        <path class="gl-frame thin" d="M0 197H900"/>
        <path class="gl-frame" d="M9 0v192M891 0v192"/>
        <path class="gl-shine" d="M152 0l-38 188M624 0l-36 188"/>
      </svg>
    </div>`,
  mirror: false
};
