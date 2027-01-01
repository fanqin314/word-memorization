/* 数据层：词库数据、存储键读写、复习节奏、日期与统计、队列存档 */

/* ============================================================
   数据层：全部读写与 index.html 相同的那几个 localStorage 键
   ============================================================ */
const D = window.WORDS_INDEX || window.WORDS_DATA || {};
const WORDS = (D.words || []).filter(w => w && w.word);
/* 意象/配色/题库改为按需加载：先给空对象，加载后原地填充，引用不变 */
const ART = {};
const ARTCSS = {};
const MSTCSS = {};

/* ============================================================
   按需加载：用 <script> 标签注入（file:// 下也能用），路径相对 mobile/index.html
   ============================================================ */
const scriptCache = {};
function loadScript(src){
  if(scriptCache[src]) return scriptCache[src];
  return (scriptCache[src] = new Promise(resolve => {
    const el = document.createElement('script');
    el.src = src;
    el.onload = () => resolve(true);
    /* 失败也 resolve，不能卡住界面；同时清掉缓存，允许下次重试 */
    el.onerror = () => { delete scriptCache[src]; resolve(false); };
    document.head.appendChild(el);
  }));
}
/* 样式同样按需注入：只给「不进也不影响首屏」的页用 */
const styleCache = {};
function loadStyle(href){
  if(styleCache[href]) return styleCache[href];
  return (styleCache[href] = new Promise(resolve => {
    const el = document.createElement('link');
    el.rel = 'stylesheet';
    el.href = href;
    el.onload = () => resolve(true);
    el.onerror = () => { delete styleCache[href]; resolve(false); };
    document.head.appendChild(el);
  }));
}

/* ------------------------------------------------------------
   词库筛选：词库页与刷词牌架共用，所以放在常驻的 core 里
   ------------------------------------------------------------ */
let libQuery = '';             /* 词库当前关键词 */
let libMstKind = 'all';             /* 掌握度筛选：all / '0' 未学 / '1' 学习中 / '2' 已掌握 */
/* 关键词过滤（匹配单词或释义） */
function libSearchWords(q){
  const s = (q || '').toLowerCase();
  if(!s) return WORDS.slice();
  return WORDS.filter(w => w.word.toLowerCase().includes(s) || (w.gloss || '').toLowerCase().includes(s));
}
/* 关键词 + 掌握度过滤后的全部词 */
function libMstWords(q){
  const base = libSearchWords(q);
  return libMstKind === 'all' ? base : base.filter(w => String(masteryOf(w.word)) === libMstKind);
}
/* 按掌握度、再按字母序排 */
function libSorted(list){
  return list.slice().sort((a, b) =>
    masteryOf(a.word) - masteryOf(b.word) || a.word.localeCompare(b.word));
}

/* 词库：渲染量大，脚本与样式都按需取 */
let libBundle = null;
function ensureLib(){
  if(libBundle) return libBundle;
  return (libBundle = Promise.all([
    loadStyle('css/lib.css'),
    loadScript('js/lib.js')
  ]).then(res => {
    if(!res[1]) libBundle = null;                /* 失败允许下次重试 */
    return !!res[1];
  }));
}

/* 词根图谱：只服务「词根」一页，脚本与样式都按需取 */
let rootsBundle = null;
function ensureRoots(){
  if(rootsBundle) return rootsBundle;
  return (rootsBundle = Promise.all([
    loadStyle('css/roots.css'),
    loadScript('js/roots.js')
  ]).then(res => {
    if(!res[1]) rootsBundle = null;              /* 失败允许下次重试 */
    return !!res[1];
  }));
}

/* ------------------------------------------------------------
   期末题库整包按需加载：样式 + 逻辑 + 题库数据（合计约 180 KB），
   首屏只留导航；切到「期末」页或点牌架里的期末球时才取
   ------------------------------------------------------------ */
let examInRun = false;        /* 期末答题进行中：底部导航隐藏（导航与期末页共用） */
let examBundle = null;
function ensureExam(){
  if(examBundle) return examBundle;
  /* WebView / 浏览器可能缓存旧题库；file:// 下不加查询串 */
  const v = location.protocol === 'file:' ? '' : '?v=20261230g';
  return (examBundle = Promise.all([
    loadStyle('css/exam.css' + v),
    loadScript('js/exam.js' + v)
  ]).then(res => {
    if(!res[1]) return false;                    /* 逻辑没下来：数据也不用取了 */
    return ensureExamData();
  }).then(ok => {
    if(!ok) examBundle = null;                   /* 失败允许下次重试 */
    return ok;
  }));
}

/* 把新注入分片里的意象并进 ART/ARTCSS/MSTCSS */
const palCache = {};
function mergeArtSlice(){
  const slice = window.WORDS_ART || {};
  Object.keys(slice).forEach(word => {
    const item = slice[word] || {};
    ART[word] = item.svg || '';
    if(item.css) ARTCSS[word] = item.css;
    if(item.mst) MSTCSS[word] = item.mst;
    delete palCache[word];   /* 配色取自 mst，分片到位要重新算 */
  });
}

const artPromises = {};
/* 按首字母取该词所在分片，同一分片只注入一次 */
function ensureArt(word){
  const letter = String(word || '').charAt(0).toLowerCase();
  if(!/^[a-z]$/.test(letter)) return Promise.resolve(false);
  if(ART[word]) return Promise.resolve(true);
  if(artPromises[letter]) return artPromises[letter];
  return (artPromises[letter] = loadScript('data/art/' + letter + '.js').then(ok => {
    if(ok) mergeArtSlice();
    return ok;
  }));
}

let quizPromise = null;
/* 自测打开时再取完整题库，合并回 WORDS 的 q 字段 */
function ensureQuiz(){
  if(quizPromise) return quizPromise;
  return (quizPromise = loadScript('data/quiz.js').then(ok => {
    const full = window.WORDS_QUIZ || {};
    if(ok){
      WORDS.forEach(w => {
        const list = full[w.word];
        if(list && list.length) w.q = list;
      });
    } else {
      quizPromise = null;          /* 失败允许下次点击重新取 */
    }
    return ok;
  }));
}

/* 背面用该词卡自己的配色：从卡片页 :root 收敛出的 --mst-* 里取纸色/墨色/强调色 */
function paletteOf(word){
  if(palCache[word]) return palCache[word];
  const css = MSTCSS[word] || '';
  const pick = k => {
    const m = css.match('--mst-' + k + ':\\s*([^;]+)');
    return m ? m[1].trim() : '';
  };
  const paper = pick('paper');
  const ink = pick('ink');
  const accent = pick('accent');
  const tint = tintOf(accent);
  const style = [
    paper ? '--mp:' + paper : '',
    ink ? '--mi:' + ink : '',
    accent ? '--ma:' + accent : '',
    '--ctint:' + tint
  ].filter(Boolean).join(';');
  return (palCache[word] = {paper, ink, accent, tint, style});
}

/* 纸色兑入强调色的比例：色相越鲜明兑得越多；
   近中性或很深的强调色少兑一点，避免整张卡变成一片灰 */
function tintOf(hex){
  const m = /^#([0-9a-f]{6})$/i.exec(hex || '');
  if(!m) return '16%';
  const n = parseInt(m[1], 16);
  const r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2, d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let t;
  if(s < .12) t = 4;
  else if(l < .3) t = 8;
  else t = 16 + 14 * s;
  return Math.round(t) + '%';
}

function esc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/* 把词卡页 .root-line 的文本还原成「词素胶囊 + 括号释义 + → 释义」的排版 */
function rootAtomHtml(seg, allowBare){
  const raw = String(seg).trim();
  const m = raw.match(/^([^（(]*)[（(]([^）)]*)[）)]/);
  if(!m){
    /* 只有构成部分里不带括号的单个词素（如 reverse 的 -e）做成胶囊，释义段不加 */
    return (allowBare && /^\S+$/.test(raw)) ? '<span class="' + (/-/.test(raw) ? 'affix' : 'stem') + '">' + esc(raw) + '</span>' : null;
  }
  const toks = m[1].trim().split(/\s+/).filter(Boolean);
  if(!toks.length) return null;
  const morpheme = toks.pop();          /* 括号前最后一个词是词素，前面的「古英语 / 拉丁语」等作普通文字 */
  const prefix = toks.join(' ');
  /* 括号之后的剩余文字（可能还含别的括号）原样保留，不能丢 */
  const tail = raw.slice(m[0].length).trim();
  return (prefix ? esc(prefix) + ' ' : '') +
    '<span class="' + (/-/.test(morpheme) ? 'affix' : 'stem') + '">' + esc(morpheme) + '</span>（' + esc(m[2]) + '）' +
    (tail ? ' ' + esc(tail) : '');
}
function rootLineHtml(text){
  const raw = String(text || '').trim();
  if(!raw) return '';
  const parts = raw.split(/→/);
  const head = (parts[0] || '').trim();
  const rest = parts.slice(1).map(s => s.trim()).filter(Boolean);
  const segs = head.split(/[+＋]/).map(s => s.trim());
  const atoms = segs.map(s => rootAtomHtml(s, true));
  /* 只要有一段能做成胶囊就走胶囊排版，解析失败的段原样输出（不整段退回 plain） */
  if(!atoms.some(a => a)) return '<div class="back-root plain">' + esc(raw) + '</div>';
  let html = '<div class="back-root">' + atoms.map((a, i) => a || esc(segs[i])).join('<em>+</em>');
  if(rest.length){
    html += '<span class="sep">→</span>' +
      rest.map((s, i) => {
        const a = rootAtomHtml(s);
        if(a) return a;
        return i === rest.length - 1 ? '<b>' + esc(s) + '</b>' : esc(s);
      }).join('<span class="sep">→</span>');
  }
  return html + '</div>';
}

const STORE_KEY = 'vocab_workbench_v1';
const MB_KEY = 'wc_mobile_v1';
const QUIZ_KEY = 'wc_quiz_v1';
const MST_KEY = 'vocab_mst_v1';
const REVIEW_DAYS = ['d1','d3','d7','d15'];

/* 背诵计划：刷词顺序 + 每天词数，数据页可调，存在本机 */
const PLAN_KEY = 'wc_plan_v1';
const PLAN_MIN = 1;
const PLAN_MAX = 50;
const PLAN_SEC_PER_WORD = 8;   /* 每个词大约 8 秒：看卡 + 回想 + 评分 */
const ORDER_LABEL = {smart:'智能', alpha:'字母', random:'随机'};
const PLAN = (function(){
  const raw = loadJSON(PLAN_KEY, null) || {};
  const n = parseInt(raw.goal, 10);
  return {
    goal: n >= PLAN_MIN && n <= PLAN_MAX ? n : 10,
    order: ORDER_LABEL[raw.order] ? raw.order : 'smart'
  };
})();
function savePlan(){ persist(PLAN_KEY, PLAN); }
let GOAL = PLAN.goal;

const ROOT_META = {
  vers:  {label:'vers · vert', color:'var(--indigo)'},
  un:    {label:'un · uni',    color:'var(--teal)'},
  ann:   {label:'ann',         color:'var(--amber)'},
  contra:{label:'contra',      color:'var(--clay)'},
  cor:   {label:'cor',         color:'var(--plum)'},
  other: {label:'其他词源',     color:'var(--rose)'}
};
const MST_LABEL = ['未学','学习中','已掌握'];

let store = loadJSON(STORE_KEY, {});
let mb = loadJSON(MB_KEY, {days:{}, total:0});
let mstRule = Object.assign({learnOpens:2, masterOpens:5, decayDays:14}, loadJSON(MST_KEY, {}));

function loadJSON(key, fallback){
  try{
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) || fallback) : fallback;
  }catch(e){ return fallback; }
}
function persist(key, val){
  try{ localStorage.setItem(key, JSON.stringify(val)); }
  catch(e){ toast('本机存储不可用，记录不会保存'); }
}
function rec(word){
  let r = store[word];
  if(!r) r = store[word] = {};
  if(r.fav === undefined) r.fav = false;
  if(r.mastery === undefined) r.mastery = 0;
  if(r.pin === undefined) r.pin = null;
  if(r.note === undefined) r.note = '';
  if(r.opens === undefined) r.opens = 0;
  if(r.lastOpened === undefined) r.lastOpened = 0;
  if(r.dueAt === undefined) r.dueAt = 0;   /* 0 = 从未排期，视为已到期 */
  return r;
}
function daysSince(ts){ return ts ? (Date.now() - ts) / 86400000 : Infinity; }
function masteryOf(word){
  const r = rec(word);
  const auto = r.opens >= mstRule.masterOpens ? 2 : r.opens >= mstRule.learnOpens ? 1 : 0;
  const val = (r.pin === 1 || r.pin === 2) ? r.pin : auto;
  return (val === 2 && daysSince(r.lastOpened) > mstRule.decayDays) ? 1 : val;
}

/* 复习打卡只读，汇总来自卡片页写的 <单词>_review */
let reviewCache = null;
function reviewMap(){
  if(reviewCache) return reviewCache;
  const map = {};
  try{
    for(let i = 0; i < localStorage.length; i++){
      const k = localStorage.key(i);
      if(!k || k.slice(-7) !== '_review') continue;
      const v = loadJSON(k, {});
      map[k.slice(0, -7)] = (v && typeof v === 'object') ? v : {};
    }
  }catch(e){}
  reviewCache = map;
  return map;
}
function reviewDone(word){
  const v = reviewMap()[word];
  return v ? REVIEW_DAYS.filter(k => v[k]).length : 0;
}
/* ------------------------------------------------------------
   日期与统计
   ------------------------------------------------------------ */
function keyOf(d){
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}
function todayKey(){ return keyOf(new Date()); }
function startOfDay(ts){
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
function todayCount(){ return mb.days[todayKey()] || 0; }
function streakDays(){
  const days = mb.days || {};
  const d = new Date();
  if(!days[keyOf(d)]) d.setDate(d.getDate() - 1);
  let n = 0;
  while(days[keyOf(d)]){ n++; d.setDate(d.getDate() - 1); }
  return n;
}
function bumpToday(n){
  const k = todayKey();
  mb.days = mb.days || {};
  mb.days[k] = (mb.days[k] || 0) + n;
  mb.total = (mb.total || 0) + n;
  persist(MB_KEY, mb);
}
/* 今天已经评分过的词（刷新后排在队尾，不重复出现在最前面） */
function ratedToday(){
  const set = new Set(((mb.rated || {})[todayKey()]) || []);
  return set;
}
function markRated(word){
  const k = todayKey();
  mb.rated = mb.rated || {};
  const list = mb.rated[k] || (mb.rated[k] = []);
  if(list.indexOf(word) < 0) list.push(word);
  /* 只保留最近 7 天（日期键按 YYYY-MM-DD 排序即时间序），避免记录无限增长 */
  const keys = Object.keys(mb.rated).sort();
  while(keys.length > 7) delete mb.rated[keys.shift()];
  persist(MB_KEY, mb);
}
/* 进度存档：日期 + 当前下标 + 当时的队列词序 */
function savePos(){
  if(!queue.length || deckScoped) return;
  mb.pos = {date: todayKey(), index: pos, queueWords: queue.map(w => w.word), label: deckScopeLabel};
  persist(MB_KEY, mb);
}
/* 恢复队列：优先按存档的词序重建（顺序一致，刷新后停在同一张）；没有存档再新建。
   buildQueue() 每次都 shuffle，只认下标会让刷新后的位置跳到另一个词上。 */
function restoreQueue(){
  const p = mb.pos;
  if(p && p.date === todayKey() && Array.isArray(p.queueWords) && p.queueWords.length){
    const byWord = new Map(WORDS.map(w => [w.word, w]));
    const q = p.queueWords.map(n => byWord.get(n)).filter(Boolean);
    if(q.length){
      let idx = Math.min(Math.max(0, p.index || 0), q.length);
      const curWord = p.queueWords[p.index || 0];
      if(curWord){
        const i = q.findIndex(w => w.word === curWord);
        if(i >= 0) idx = i;
      }
      return {queue: q, pos: idx, label: p.label || ''};
    }
  }
  return {queue: buildQueue(), pos: 0, label: ''};
}
