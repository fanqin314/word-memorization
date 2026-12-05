'use strict';
/*
 * 选词清单：按「词频 + 学段」而不是「字母序」排出该做哪些四级词。
 *
 *   node cards/_gen/plan.js          看总览
 *   node cards/_gen/plan.js 20       打印接下来该做的 20 个词
 *   node cards/_gen/plan.js --all    打印全部待做
 *   node cards/_gen/plan.js --json   输出 JSON（供脚本消费）
 *   node cards/_gen/plan.js --done   连带已做的也列出来（核对用）
 *
 * 数据源：
 *   data/cet4.txt       四级考纲词表（4528 词）
 *   data/junior.txt     初中词汇表（1827 词）
 *   data/primary.txt    小学大纲词汇（439 词）
 *   data/coca-20k.txt   COCA 词频表（20200 行，按常见度降序）
 *
 * 为什么这么选：
 *   1. 四级表里有 1682 个词是小学/初中就学过的（ability / about / accept），
 *      给它们做卡收益极低，直接划进 B 层跳过。
 *   2. 词频用 COCA 而不是 google-10000：网页语料会把 site / page / download
 *      顶到前几百，把真正的书面语词压下去。COCA 是书面+口语综合语料。
 *   3. 之前按字母序做，做出来的 103 张词频中位数在 5000 名开外，
 *      方向是偏的 —— a 开头那一段恰好缺高频词。
 *
 * 分层：
 *   B   小学/初中词 + 口语填充词（oh / okay / really）——不做卡
 *   T1  COCA ≤1000   ——必做，覆盖卷面主要词汇
 *   T2  ≤3000        ——次优先
 *   T3  ≤10000       ——可选
 *   T4  表外低频词    ——最后
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const DATA = path.join(__dirname, 'data');

const TIERS = [
  { key: 'T1', max: 1000 },
  { key: 'T2', max: 3000 },
  { key: 'T3', max: 10000 },
  { key: 'T4', max: Infinity }
];

/* 口语填充词 + 限定词/比较级：词表里偶有收录，但没有词义考点，做卡是浪费。
   注意 within / without 不在此列 —— 它们带搭配考点（within a week）。 */
const FILLER = new Set(`oh okay ok yeah yea hi hey hello hmm mm bye wow ha ah uh um huh
really quite rather pretty gonna wanna gotta yes no
better best worse worst more most less least fewer fewest many much such own same
other another every each both all any some none several enough`.split(/\s+/));

/* 派生后缀：子词能还原成更常用的父词时，标注「可并入某词族」，只是提示 */
const SUFFIX = ['ations', 'ation', 'ition', 'ions', 'ion', 'ments', 'ment', 'ness', 'lessly',
  'less', 'fully', 'ful', 'ically', 'ical', 'ally', 'able', 'ably', 'ible', 'ibly', 'ance',
  'ence', 'ancy', 'ency', 'ively', 'ive', 'ities', 'ity', 'ously', 'ous', 'al',
  'ize', 'ise', 'ized', 'ised', 'est', 'ed', 'ing', 'ers', 'er', 'ly'];

function stemsOf(w) {
  const out = new Set();
  for (const suf of SUFFIX) {
    if (!w.endsWith(suf) || w.length - suf.length < 3) continue;
    const b = w.slice(0, -suf.length);
    out.add(b);
    out.add(b + 'e');
    out.add(b + 'y');
    if (b.endsWith('i')) out.add(b.slice(0, -1) + 'y');
    if (b.length > 3 && b[b.length - 1] === b[b.length - 2]) out.add(b.slice(0, -1));
  }
  return [...out];
}

/* 读词表：每行取行首的英文词（这些文件常带释义，行首才是词条） */
function loadHead(file) {
  const p = path.join(DATA, file);
  const set = new Set();
  for (const ln of fs.readFileSync(p, 'utf8').split(/\r?\n/)) {
    const t = ln.replace(/^\uFEFF/, '').trim();
    if (!t) continue;
    const w = t.split(/[\s\t,，:：/|]+/)[0].toLowerCase().replace(/^['\-.]+|['\-.]+$/g, '');
    if (/^[a-z][a-z'-]*$/.test(w) && w.length > 1) set.add(w);
  }
  return set;
}

function loadFreq() {
  const lines = fs.readFileSync(path.join(DATA, 'coca-20k.txt'), 'utf8').split(/\r?\n/);
  const rank = new Map();
  let i = 0;
  for (const ln of lines) {
    const w = ln.trim().toLowerCase();
    if (!w) continue;
    i += 1;
    if (!rank.has(w)) rank.set(w, i);
  }
  return rank;
}

function doneSet() {
  const done = new Set();
  const base = path.join(ROOT, 'cards');
  if (!fs.existsSync(base)) return done;
  for (const d of fs.readdirSync(base)) {
    const dir = path.join(base, d);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir)) {
      if (f.endsWith('.html')) done.add(f.slice(0, -5).toLowerCase());
    }
  }
  return done;
}

function build() {
  const words = [...loadHead('cet4.txt')];
  const baseSet = new Set([...loadHead('junior.txt'), ...loadHead('primary.txt'), ...FILLER]);
  const rank = loadFreq();
  const done = doneSet();
  const rootSet = new Set(words);

  const rows = words.map(w => {
    const r = rank.get(w) || Infinity;
    const tier = baseSet.has(w) ? 'B' : (TIERS.find(t => r <= t.max) || TIERS[TIERS.length - 1]).key;
    return { word: w, rank: r === Infinity ? null : r, tier, done: done.has(w) };
  });

  const byWord = new Map(rows.map(r => [r.word, r]));
  for (const row of rows) {
    if (row.tier === 'B') continue;
    for (const s of stemsOf(row.word)) {
      if (s === row.word || !rootSet.has(s) || s.length >= row.word.length) continue;
      const parent = byWord.get(s);
      if (!parent || parent.tier === 'B') continue;
      const pr = parent.rank === null ? Infinity : parent.rank;
      const cr = row.rank === null ? Infinity : row.rank;
      if (pr < cr) { row.familyOf = s; break; }
    }
  }

  rows.sort((a, b) => {
    const ra = a.rank === null ? Infinity : a.rank;
    const rb = b.rank === null ? Infinity : b.rank;
    return ra - rb || a.word.localeCompare(b.word);
  });
  return rows;
}

function main() {
  const argv = process.argv.slice(2);
  const rows = build();

  if (argv.includes('--json')) {
    process.stdout.write(JSON.stringify(rows, null, 1));
    return;
  }

  const todo = rows.filter(r => !r.done && (argv.includes('--done') ? true : r.tier !== 'B'));

  const fmt = (r, i, w) => {
    const f = r.rank === null ? '  —  ' : String(r.rank).padStart(5);
    const tag = r.familyOf ? `  ← 可并入 ${r.familyOf}` : (r.done ? '  ✓已有' : '');
    return String(i).padStart(w) + ' ' + r.tier + ' ' + f + ' ' + r.word + tag;
  };

  if (argv.includes('--all')) {
    todo.forEach((r, i) => console.log(fmt(r, i + 1, 4)));
    return;
  }

  const n = parseInt(argv.find(a => /^\d+$/.test(a)) || '0', 10);
  if (n > 0) {
    const pick = todo.slice(0, n);
    pick.forEach((r, i) => console.log(fmt(r, i + 1, 3)));
    const c = k => pick.filter(r => r.tier === k).length;
    console.log(`\n共 ${pick.length}：T1 ${c('T1')} · T2 ${c('T2')} · T3 ${c('T3')} · T4 ${c('T4')}`);
    console.log(`可并入现有词族的派生词 ${pick.filter(r => r.familyOf).length} 个（仅提示，不强制合并）`);
    return;
  }

  console.log('四级考纲 ' + rows.length + ' 词 · 已做 ' + rows.filter(r => r.done).length);
  console.log('');
  console.log('层级   说明                  总数  已做  待做  可并入词族');
  const note = { B: '小学/初中，不做卡', T1: 'COCA≤1000，必做', T2: '≤3000，次优先', T3: '≤10000，可选', T4: '表外低频' };
  let todoSum = 0;
  for (const t of ['B', 'T1', 'T2', 'T3', 'T4']) {
    const sel = rows.filter(r => r.tier === t);
    const d = sel.filter(r => r.done).length;
    if (t !== 'B') todoSum += sel.length - d;
    console.log(t.padEnd(5) + note[t].padEnd(22) +
      String(sel.length).padStart(4) + String(d).padStart(6) +
      String(sel.length - d).padStart(6) +
      String(sel.filter(r => r.familyOf).length).padStart(10));
  }
  console.log('');
  console.log('需做的合计 ' + todoSum + ' 张（已排除 B 层）。');
  console.log('试运行：node cards/_gen/plan.js 20');
}

main();
