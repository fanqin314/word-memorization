'use strict';
/* 眉头：distribute —— 左侧一摞物资，虚线把它分送到横贯画面的各个接收点，顶部散点表示分布。
   字母动画：字母从左右两侧分头落下归位，落点带一点偏移——「各得一份」。 */
module.exports = {
  css: `
.ds-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-distribute{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-distribute svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.85;}
.hero-distribute .ds-crate{fill:var(--cb-accent);fill-opacity:.18;stroke:var(--cb-accent);stroke-width:2;stroke-linejoin:round;}
.hero-distribute .ds-strap{fill:none;stroke:var(--cb-accent);stroke-width:1.3;opacity:.55;}
.hero-distribute .ds-lane{fill:none;stroke:var(--cb-3);stroke-width:1.5;stroke-dasharray:7 9;opacity:.5;animation:dsSend 4.2s linear infinite;}
.hero-distribute .ds-lane.b{animation-delay:-1.4s;}
.hero-distribute .ds-lane.c{animation-delay:-2.8s;}
.hero-distribute .ds-got{fill:var(--cb-2);fill-opacity:.26;stroke:var(--cb-2);stroke-width:1.6;}
.hero-distribute .ds-dot{fill:var(--cb-3);opacity:.34;}
.hero-distribute .ds-base{fill:none;stroke:currentColor;stroke-width:1.1;stroke-dasharray:3 8;opacity:.24;}
@keyframes dsSend{to{stroke-dashoffset:-96;}}
/* —— 专属字母动画：左右分头落下，各就各位 —— */
.word-anim .letter{opacity:0;animation:dsSplit .88s cubic-bezier(.25,.9,.35,1.14) forwards;}
.word-anim .l1{--dx:-18px;animation-delay:.05s;color:var(--cb-accent);}
.word-anim .l2{--dx:18px;animation-delay:.13s;color:var(--ink);}
.word-anim .l3{--dx:-18px;animation-delay:.21s;color:var(--cb-2);}
.word-anim .l4{--dx:18px;animation-delay:.29s;color:var(--cb-3);}
.word-anim .l5{--dx:-18px;animation-delay:.37s;color:var(--cb-accent);}
.word-anim .l6{--dx:18px;animation-delay:.45s;color:var(--ink);}
.word-anim .l7{--dx:-18px;animation-delay:.53s;color:var(--cb-2);}
.word-anim .l8{--dx:18px;animation-delay:.61s;color:var(--cb-3);}
.word-anim .l9{--dx:-18px;animation-delay:.69s;color:var(--cb-accent);}
.word-anim .l10{--dx:18px;animation-delay:.77s;color:var(--ink);}
@keyframes dsSplit{0%{opacity:0;transform:translate(calc(var(--dx) * 2),-15px) scale(.82);filter:blur(4px);}64%{opacity:1;transform:translate(calc(var(--dx) * -.12),2px) scale(1.04);filter:blur(0);}100%{opacity:1;transform:translate(0,0) scale(1);}}
@media (max-width:640px){.hero-distribute svg{width:148%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-distribute *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="ds-band" aria-hidden="true"></div>
    <div class="hero-distribute" aria-hidden="true">
      <svg viewBox="0 0 900 190" preserveAspectRatio="none" role="presentation">
        <path class="ds-base" d="M0 182H900"/>
        <path class="ds-base" d="M0 34H900" style="opacity:.14"/>
        <path class="ds-lane" d="M132 128Q330 158 420 176"/>
        <path class="ds-lane b" d="M132 112Q430 122 588 172"/>
        <path class="ds-lane c" d="M132 96Q500 78 748 166"/>
        <rect class="ds-crate" x="44" y="118" width="70" height="42" rx="4"/>
        <rect class="ds-crate" x="54" y="88" width="52" height="30" rx="4" style="fill-opacity:.12"/>
        <path class="ds-strap" d="M62 118v42M100 118v42M54 102h52"/>
        <rect class="ds-got" x="408" y="164" width="24" height="18" rx="3"/>
        <rect class="ds-got" x="576" y="160" width="22" height="18" rx="3"/>
        <rect class="ds-got" x="736" y="152" width="26" height="18" rx="3"/>
        <rect class="ds-got" x="812" y="96" width="20" height="16" rx="3" style="opacity:.5"/>
        <circle class="ds-dot" cx="330" cy="46" r="3.2"/>
        <circle class="ds-dot" cx="404" cy="62" r="2.6"/>
        <circle class="ds-dot" cx="486" cy="44" r="3"/>
        <circle class="ds-dot" cx="560" cy="58" r="2.4"/>
        <circle class="ds-dot" cx="634" cy="42" r="3.2"/>
        <circle class="ds-dot" cx="706" cy="56" r="2.6"/>
        <circle class="ds-dot" cx="778" cy="44" r="3"/>
        <circle class="ds-dot" cx="846" cy="58" r="2.4"/>
        <path class="ds-base" d="M252 100H400M300 120H540M360 140H700" style="opacity:.18"/>
      </svg>
    </div>`,
  mirror: false
};
