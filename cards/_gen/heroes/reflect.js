'use strict';
/* 眉头：reflect —— 光斜射入水面折返，水中映出倒影。
   字母动画：字母像从水面被「镜像翻上来」，带着倒影的对称感。 */
module.exports = {
  css: `
.rf-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-reflect{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-reflect svg{position:absolute;left:0;right:0;bottom:2px;width:100%;height:auto;opacity:.85;}
.hero-reflect .rf-water{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;opacity:.32;}
.hero-reflect .rf-beam{fill:none;stroke:var(--cb-accent);stroke-width:2.4;stroke-linecap:round;opacity:.75;stroke-dasharray:220;stroke-dashoffset:220;animation:rfDraw 5s ease-in-out infinite;}
.hero-reflect .rf-beam-static{fill:none;stroke:var(--cb-accent);stroke-width:1.2;stroke-linecap:round;opacity:.28;}
.hero-reflect .rf-mirror{fill:var(--cb-accent);fill-opacity:.14;stroke:var(--cb-accent);stroke-width:2;}
.hero-reflect .rf-ripple{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.3;animation:rfRipple 4s ease-out infinite;}
@keyframes rfDraw{0%,8%{stroke-dashoffset:220;}45%,75%{stroke-dashoffset:0;}100%{stroke-dashoffset:220;}}
@keyframes rfRipple{0%{opacity:.4;transform:scale(.7);}100%{opacity:0;transform:scale(1.25);}}
/* —— 专属字母动画：镜像翻转浮上来 —— */
.word-anim .letter{opacity:0;animation:rfFlip 1.1s cubic-bezier(.25,.9,.35,1) forwards;}
.word-anim .l1{animation-delay:.08s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.18s;color:var(--ink);}
.word-anim .l3{animation-delay:.28s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.38s;color:var(--ink);}
.word-anim .l5{animation-delay:.48s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.58s;color:var(--ink);}
.word-anim .l7{animation-delay:.68s;color:var(--cb-accent);}
@keyframes rfFlip{0%{opacity:0;transform:scaleY(-1) translateY(-16px);}55%{opacity:1;transform:scaleY(-1) translateY(2px);}100%{opacity:1;transform:scaleY(1) translateY(0);}}
@media (max-width:640px){.hero-reflect svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-reflect *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="rf-band" aria-hidden="true"></div>
    <div class="hero-reflect" aria-hidden="true">
      <svg viewBox="0 0 900 210" preserveAspectRatio="none" role="presentation">
        <path class="rf-water" d="M20 154H880M60 172H840M140 190H760"/>
        <path class="rf-beam-static" d="M82 62L176 154L268 62"/>
        <path class="rf-beam" d="M82 62L176 154L268 62"/>
        <circle class="rf-mirror" cx="176" cy="154" r="10"/>
        <ellipse class="rf-ripple" cx="176" cy="154" rx="30" ry="9"/>
        <path class="rf-water" d="M150 186q26 10 52 0M540 168h74M660 184h96M780 170h60" style="opacity:.2"/>
      </svg>
    </div>`,
  mirror: false
};
