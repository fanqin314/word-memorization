'use strict';
/* 眉头：sufficient —— 容器注满溢出，液面到刻度线之上。
   字母动画：字母像被液体一个个灌满、从底部浮起——「量足有余」的质感。 */
module.exports = {
  css: `
.sf-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-sufficient{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-sufficient svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.85;}
.hero-sufficient .sf-vessel{fill:none;stroke:currentColor;stroke-width:2;opacity:.55;}
.hero-sufficient .sf-fill{fill:var(--cb-accent);fill-opacity:.3;stroke:none;transform-box:fill-box;transform-origin:bottom;animation:sfFill 5s ease-in-out infinite;}
.hero-sufficient .sf-mark{fill:none;stroke:var(--cb-2);stroke-width:1.6;opacity:.7;}
.hero-sufficient .sf-drop{fill:var(--cb-accent);opacity:.6;animation:sfDrop 3s ease-in infinite;}
@keyframes sfFill{0%,12%{transform:scaleY(.45);}55%,85%{transform:scaleY(1);}100%{transform:scaleY(.45);}}
@keyframes sfDrop{0%{opacity:0;transform:translateY(0);}40%{opacity:.7;}100%{opacity:0;transform:translateY(26px);}}
/* —— 专属字母动画：逐字母被注满、从底浮起 —— */
.word-anim .letter{opacity:0;animation:sfFloat 1s cubic-bezier(.2,.85,.3,1) forwards;}
.word-anim .l1{animation-delay:.08s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.18s;color:var(--ink);}
.word-anim .l3{animation-delay:.28s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.38s;color:var(--ink);}
.word-anim .l5{animation-delay:.48s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.58s;color:var(--ink);}
.word-anim .l7{animation-delay:.68s;color:var(--cb-accent);}
.word-anim .l8{animation-delay:.78s;color:var(--ink);}
.word-anim .l9{animation-delay:.88s;color:var(--cb-2);}
@keyframes sfFloat{0%{opacity:0;transform:translateY(18px) scaleY(.6);}60%{opacity:1;transform:translateY(-2px) scaleY(1.04);}100%{opacity:1;transform:translate(0,0) scaleY(1);}}
@media (max-width:640px){.hero-sufficient svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-sufficient *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="sf-band" aria-hidden="true"></div>
    <div class="hero-sufficient" aria-hidden="true">
      <svg viewBox="0 0 900 210" preserveAspectRatio="none" role="presentation">
        <path class="sf-vessel" d="M120 78V186q0 12 12 12h96q12 0 12-12V78"/>
        <path class="sf-fill" d="M126 118h108v74q0 6-6 6h-96q-6 0-6-6z"/>
        <path class="sf-mark" d="M120 118h-14M120 96h-10M132 190h96"/>
        <circle class="sf-drop" cx="180" cy="80" r="4"/>
        <circle class="sf-drop" cx="204" cy="86" r="3" style="animation-delay:1s"/>
        <path class="sf-mark" d="M268 120l10 10 18-22" stroke-width="2.4"/>
        <path class="sf-mark" d="M470 190H860" style="stroke:var(--ink);opacity:.28"/>
        <path class="sf-mark" d="M520 190v-9M572 190v-14M624 190v-9M676 190v-14M728 190v-9M780 190v-14M832 190v-9" style="stroke:var(--ink);opacity:.34"/>
      </svg>
    </div>`,
  mirror: false
};
