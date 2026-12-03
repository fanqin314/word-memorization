const fs=require('fs'),path=require('path');
const root='D:/apt/英语单词';
const inject=`<style>
body{overflow-x:hidden}
.word-anim .letter{opacity:1!important;animation:none!important;}
.body-wrap{display:none!important}
.page{transform:scale(1.5);transform-origin:0 0;margin:0!important}
.progress-bar{display:none!important}
.hc-stair{stroke-dashoffset:0!important;animation:none!important}
.hc-brick{opacity:1!important;animation:none!important;transform:none!important}
.hs-swing{transform:rotate(2deg)!important;animation:none!important}
.hi-scan{animation:none!important;transform:translateY(78px)!important;opacity:.22!important}
.he-spot{animation:none!important;transform:translateX(16px)!important}
.hp-ripple{animation:none!important;opacity:.16!important}
</style>`;
for (const [w,p] of Object.entries({predict:'cards/p/predict.html',inspect:'cards/i/inspect.html',construct:'cards/c/construct.html',suspend:'cards/s/suspend.html',expose:'cards/e/expose.html'})){
  let h=fs.readFileSync(path.join(root,p),'utf8');
  h=h.replace('href="../../card-base.css"','href="file:///D:/apt/%E8%8B%B1%E8%AF%AD%E5%8D%95%E8%AF%8D/card-base.css"')
     .replace('src="../../card-base.js"','src="file:///D:/apt/%E8%8B%B1%E8%AF%AD%E5%8D%95%E8%AF%8D/card-base.js"')
     .replace('</head>',inject+'</head>');
  fs.writeFileSync(path.join(root,'_shot',w+'_zoom.html'),h,'utf8');
}
console.log('zoom ok');
