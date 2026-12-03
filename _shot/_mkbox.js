const fs=require('fs'),path=require('path');
const root='D:/apt/英语单词';
const inject=`<style>
.word-anim .letter{opacity:1!important;animation:none!important;}
.body-wrap{display:none!important}
.page{transform:scale(1.5);transform-origin:0 0;margin:0!important}
.progress-bar{display:none!important}
.hero-expose svg{background:rgba(255,0,0,.35)!important;outline:2px solid red!important}
.hero-suspend svg{background:rgba(0,255,0,.35)!important;outline:2px solid lime!important}
</style>`;
for (const [w,p] of Object.entries({suspend:'cards/s/suspend.html',expose:'cards/e/expose.html'})){
  let h=fs.readFileSync(path.join(root,p),'utf8');
  h=h.replace('href="../../card-base.css"','href="file:///D:/apt/%E8%8B%B1%E8%AF%AD%E5%8D%95%E8%AF%8D/card-base.css"')
     .replace('src="../../card-base.js"','src="file:///D:/apt/%E8%8B%B1%E8%AF%AD%E5%8D%95%E8%AF%8D/card-base.js"')
     .replace('</head>',inject+'</head>');
  fs.writeFileSync(path.join(root,'_shot',w+'_box.html'),h,'utf8');
}
console.log('box probe ok');
