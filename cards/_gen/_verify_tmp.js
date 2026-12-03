const fs=require('fs'),path=require('path');
const root='cards';
const dirs=fs.readdirSync(root).filter(d=>d.length===1);
const files=[];
for(const d of dirs) for(const f of fs.readdirSync(path.join(root,d))) if(f.endsWith('.html')) files.push(path.join(root,d,f));
const gen=files.filter(f=>fs.readFileSync(f,'utf8').includes('由 _gen/build.js 生成'));
console.log('总卡片',files.length,'生成卡',gen.length,'手工卡',files.length-gen.length);
const heroWords=['predict','inspect','construct','suspend','expose'];
for(const w of heroWords){
  const p=gen.find(f=>path.basename(f,'.html')===w);
  const h=fs.readFileSync(p,'utf8');
  const layers=(h.match(new RegExp('class="hero-'+w+'"','g'))||[]).length;
  const kf=(h.match(/@keyframes (hp|hi|hc|hs|he)[A-Z]/g)||[]).length;
  const before=h.indexOf('class="hero-'+w+'"') < h.indexOf('class="hero-inner"');
  console.log(w,'装饰层',layers,'keyframes',kf,'在hero-inner之前',before);
}
const leaked=gen.filter(f=>/class="hero-(predict|inspect|construct|suspend|expose)"/.test(fs.readFileSync(f,'utf8'))).map(f=>path.basename(f));
console.log('生成卡里含新装饰的:',leaked.join(', '));
const others=gen.filter(f=>!heroWords.includes(path.basename(f,'.html')));
const bad=others.filter(f=>/\.hero-x\b|class="hero-x/.test(fs.readFileSync(f,'utf8')));
console.log('其余',others.length,'张生成卡中带 hero-x 的:',bad.length);
