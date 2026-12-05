#!/usr/bin/env node
/* ==========================================================================
   手机端数据拆分 split-data.js —— 把 words-data.js 拆成首屏轻量索引 + 按需分片
   --------------------------------------------------------------------------
   生成：
     mobile/data/index.js        window.WORDS_INDEX（词表，q 只留第 1 条）
     mobile/data/art/<字母>.js   window.WORDS_ART（意象 svg + css + mst，按首字母分片）
     mobile/data/quiz.js         window.WORDS_QUIZ（每个词的全部 q）
   可重复执行：同样的 words-data.js 一定得到同样的输出（不写时间戳）。
   用法：node cards/_gen/split-data.js
   ========================================================================== */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const SRC = path.join(ROOT, 'words-data.js');
const OUT = path.join(ROOT, 'mobile', 'data');
const OUT_ART = path.join(OUT, 'art');

/* 文件头注释，标明是生成物 */
const banner = '/* 由 cards/_gen/split-data.js 从 words-data.js 生成，请勿手工编辑。 */\n';

function die(msg){
  console.error('拆分失败：' + msg);
  process.exit(1);
}

/* 读 words-data.js：在沙箱里执行，拿到 window.WORDS_DATA */
function loadData(file){
  if(!fs.existsSync(file)) die('找不到 ' + file);
  const code = fs.readFileSync(file, 'utf8');
  const sandbox = {window: {}};
  vm.createContext(sandbox);
  try{ vm.runInContext(code, sandbox, {filename: file}); }
  catch(e){ die('words-data.js 解析失败：' + e.message); }
  const D = sandbox.window.WORDS_DATA;
  if(!D || !Array.isArray(D.words)) die('words-data.js 里没有 WORDS_DATA.words');
  return D;
}

/* 统一写 UTF-8 无 BOM，换行用 \n，保证跨平台内容一致 */
function writeFile(file, text){
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, text, 'utf8');
}
function kb(n){ return (n / 1024).toFixed(1); }

/* 期末题库的小数字（组数 / 空数 / 翻译段数）写进首屏索引：
   牌架上的期末球要显示空数，但不值得为此先下载 45 KB 的题库正文 */
function examMeta(){
  const file = path.join(OUT, 'exam.js');
  if(!fs.existsSync(file)) return null;
  const sandbox = {window: {}};
  vm.createContext(sandbox);
  try{ vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, {filename: file}); }
  catch(e){ console.warn('exam.js 解析失败，期末球不显示空数：' + e.message); return null; }
  const d = sandbox.window.EXAM_DATA;
  if(!d || !Array.isArray(d.groups)) return null;
  return {
    groups: d.groups.length,
    blanks: d.groups.reduce((n, g) => n + ((g.items && g.items.length) || 0), 0),
    trans: Array.isArray(d.trans) ? d.trans.length : 0
  };
}

/* 首屏音频清单：只有真存在 mp3 的词才让 deck 预取。
   否则每翻一张卡白跑两个 404，而 GitHub Pages 的 404 页自带 9 KB 正文明细，
   比很多 mp3 本身还大，在高延迟链路上等于白烧一次往返 */
function audioWords(){
  const dir = path.join(ROOT, 'mobile', 'audio');
  if(!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => /\.mp3$/i.test(f))
    .map(f => f.replace(/\.mp3$/i, ''))
    .sort();
}

/* 有插画的词：扫 mobile/img/atlas 自己认，别再手工维护白名单。
   原来手机端硬编码了 93 个词，新增的卡即使有插画也走不进去，白画了一张；
   这里和 build.js「有图就用图」用同一个判据（文件在不在），永远不会对不上 */
function imgWords(keep){
  const dir = path.join(ROOT, 'mobile', 'img', 'atlas');
  if(!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => /\.webp$/i.test(f))
    .map(f => f.replace(/\.webp$/i, ''))
    .filter(w => !keep || keep.has(w))
    .sort();
}

function main(){
  const D = loadData(SRC);
  const words = (D.words || []).filter(w => w && w.word);
  const art = D.art || {};
  const artCss = D.artCss || {};
  const mst = D.mst || {};

  fs.mkdirSync(OUT_ART, {recursive: true});

  /* ---------- 1. 首屏索引：只留展示字段，q 只留第 1 条（deck 背面例句） ---------- */
  const indexWords = words.map(w => {
    const q = Array.isArray(w.q) ? w.q.slice(0, 1) : [];
    return {
      word: w.word,
      gloss: w.gloss,
      ipa: w.ipa,
      pos: w.pos,
      file: w.file,
      roots: w.roots,
      morph: w.morph,
      scene: w.scene,
      q: q
    };
  });
  const indexJs = banner +
    'window.WORDS_INDEX = ' + JSON.stringify({generated: D.generated || '', exam: examMeta(), audio: audioWords(), img: imgWords(new Set(indexWords.map(w => w.word))), words: indexWords}) + ';\n';
  const indexPath = path.join(OUT, 'index.js');
  const prevIndexSize = fs.existsSync(indexPath) ? fs.statSync(indexPath).size : 0;
  writeFile(indexPath, indexJs);

  /* ---------- 2. 意象分片：每个首字母一个文件，没有意象的词跳过 ---------- */
  const shards = {};
  words.forEach(w => {
    /* 没有 svg 但有 mst 的词也要进分片：卡片配色就装在 mst 里，
       全部 93 个插画词都靠它，不能因为换了插画就丢配色 */
    if(!art[w.word] && !mst[w.word]) return;
    const letter = w.word.charAt(0).toLowerCase();
    if(!/^[a-z]$/.test(letter)) return;
    (shards[letter] = shards[letter] || {})[w.word] = {
      svg: art[w.word],
      css: artCss[w.word] || '',
      mst: mst[w.word] || ''
    };
  });
  let artBytes = 0;
  const letters = Object.keys(shards).sort();
  letters.forEach(letter => {
    const js = banner +
      'window.WORDS_ART = Object.assign(window.WORDS_ART || {}, ' + JSON.stringify(shards[letter]) + ');\n';
    artBytes += Buffer.byteLength(js, 'utf8');
    writeFile(path.join(OUT_ART, letter + '.js'), js);
  });
  /* 清掉不再需要的旧分片，避免字母墙边角上残留过期文件 */
  fs.readdirSync(OUT_ART).forEach(name => {
    const m = /^([a-z])\.js$/.exec(name);
    if(m && letters.indexOf(m[1]) < 0) fs.unlinkSync(path.join(OUT_ART, name));
  });

  /* ---------- 3. 题库：每个词的全部 q，自测打开时才加载 ---------- */
  const quizMap = {};
  words.forEach(w => {
    if(Array.isArray(w.q) && w.q.length) quizMap[w.word] = w.q;
  });
  const quizJs = banner + 'window.WORDS_QUIZ = ' + JSON.stringify(quizMap) + ';\n';
  writeFile(path.join(OUT, 'quiz.js'), quizJs);

  /* ---------- 报告 ---------- */
  const srcSize = fs.statSync(SRC).size;
  const indexSize = Buffer.byteLength(indexJs, 'utf8');
  const quizSize = Buffer.byteLength(quizJs, 'utf8');
  const delta = indexSize - prevIndexSize;
  console.log('已拆分 -> ' + path.relative(ROOT, OUT));
  console.log('  index.js  ' + kb(indexSize) + ' KB（较上次 ' + (delta >= 0 ? '+' : '') + (delta / 1024).toFixed(2) + ' KB）');
  console.log('  quiz.js   ' + kb(quizSize) + ' KB');
  console.log('  art/      ' + letters.length + ' 个文件，共 ' + kb(artBytes) + ' KB（字母：' + letters.join('') + '）');
  console.log('  原文件    ' + kb(srcSize) + ' KB；首屏体积 ' + kb(indexSize) + ' KB（省 ' +
    (100 - indexSize / srcSize * 100).toFixed(0) + '%）');
}

main();
