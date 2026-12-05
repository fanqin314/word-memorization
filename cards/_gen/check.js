/* 内容体检：重复词、失效卡片、重复意象。
   用法：node cards/_gen/check.js   （有重复时退出码 1） */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.resolve(__dirname, '../..');

function loadWords() {
  const src = fs.readFileSync(path.join(root, 'words-data.js'), 'utf8');
  const window = {};
  new Function('window', src)(window);
  return (window.WORDS_DATA && window.WORDS_DATA.words) || [];
}

const words = loadWords();
const seen = new Map();
const dupWords = [];
for (const w of words) {
  if (seen.has(w.word)) dupWords.push(w.word);
  seen.set(w.word, 1);
}

const missing = words.filter(w => !fs.existsSync(path.join(root, w.file))).map(w => w.word + ' → ' + w.file);

const hashes = new Map();
for (const w of words) {
  const p = path.join(root, w.file);
  if (!fs.existsSync(p)) continue;
  const html = fs.readFileSync(p, 'utf8');
  const i = html.indexOf('<div class="image-card');
  if (i < 0) continue;
  const seg = html.slice(i, i + 12000)
    .replace(/<text[\s\S]*?<\/text>/g, '')
    .replace(/<span[\s\S]*?<\/span>/g, '')
    .replace(/<p [\s\S]*?<\/p>/g, '');
  /* 换成照片插画的卡没有场景 SVG，用图片路径当签名，避免被当成重复 */
  const photo = (seg.match(/<img src="([^"]+)"/) || [])[1];
  const svg = photo || (seg.match(/<svg[\s\S]*?<\/svg>/g) || []).join('|').replace(/\s+/g, ' ');
  const k = crypto.createHash('md5').update(svg).digest('hex').slice(0, 8);
  if (!hashes.has(k)) hashes.set(k, []);
  hashes.get(k).push(w.word);
}
const dupScenes = [...hashes.values()].filter(v => v.length > 1);

console.log('words: ' + words.length + ' · unique scenes: ' + hashes.size);
if (dupWords.length) console.log('duplicate words: ' + dupWords.join(', '));
if (missing.length) console.log('missing files: ' + missing.join(', '));
if (dupScenes.length) dupScenes.forEach(g => console.log('duplicate scene: ' + g.join(' / ')));

const bad = dupWords.length + missing.length + dupScenes.length;
if (!bad) console.log('OK');
process.exit(bad ? 1 : 0);
