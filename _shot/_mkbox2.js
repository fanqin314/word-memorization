const fs=require('fs'),path=require('path');
const root='D:/apt/英语单词';
const inject=`<style>
.word-anim .letter{opacity:1!important;animation:none!important;}
.body-wrap{display:none!important}
.page{transform:scale(1.5);transform-origin:0 0;margin:0!important}
.progress-bar{display:none!important}
.hero-expose{background:rgba(255,0,0,.4)!important;outline:2px solid red!important}
.hero-expose svg{background:rgba(0,0,255,.4)!important}
</style>`;
let h=fs.readFileSync(path.join(root,'cards/e/expose.html'),'utf8');
h=h.replace('href="../../card-base.css"','href="file:///D:/apt/%E8%8B%B1%E8%AF%AD%E5%8D%95%E8%AF%8D/card-base.css"')
   .replace('src="../../card-base.js"','src="file:///D:/apt/%E8%8B%B1%E8%AF%AD%E5%8D%95%E8%AF%8D/card-base.js"')
   .replace('</head>',inject+'</head>');
fs.writeFileSync(path.join(root,'_shot','expose_box2.html'),h,'utf8');
console.log('ok');
