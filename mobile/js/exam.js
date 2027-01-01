/* 期末题库：题库数据、首页、记忆库、汉译英、答题与结果 */

/* ============================================================
   期末题库：新视野读写 3 · Unit 1–4 的「3 Words in use」与「6 Expressions in use」
   题面与选项逐题照抄自 新视野读写3_期末题库.md
   ============================================================ */
const EXAM_KEY = 'wc_exam_v1';
const EXAM_UNITS = {
  1:'The digital age: Are we ready?',
  2:'Life stories',
  3:'Let\'s go',
  4:'When work is a pleasure'
};

/* ============================================================
   题库数据按需加载：约 60 KB 的题库正文放在 data/exam.js，
   首屏不再下载，切到「期末」页或点牌架里的期末球时才取
   ============================================================ */
let EXAM_GROUPS = null;
let EXAM_ZH = null;
let EXAM_TRANS = null;
let EXAM_TRANS_SEG = null;
let EXAM_MEMO = null;
let EXAM_MUST = null;
let examDataPromise = null;
function examDataReady(){
  const d = window.EXAM_DATA;
  if(!d) return false;
  EXAM_GROUPS = d.groups || [];
  EXAM_ZH = d.zh || {};
  EXAM_TRANS = d.trans || [];
  EXAM_TRANS_SEG = d.transSeg || [];
  EXAM_MEMO = d.memo || [];
  EXAM_MUST = d.must || [];
  return true;
}
function ensureExamData(){
  if(EXAM_GROUPS) return Promise.resolve(true);
  if(examDataPromise) return examDataPromise;
  const v = location.protocol === 'file:' ? '' : '?v=20261230g';
  return (examDataPromise = loadScript('data/exam.js' + v).then(ok => {
    if(ok && examDataReady()) return true;
    examDataPromise = null;      /* 加载失败允许下次重试，不把界面永久卡在空题库 */
    return false;
  }));
}
function examSentZh(gid, q){ return (EXAM_ZH || {})[gid + ':' + q] || ''; }


let examState = loadJSON(EXAM_KEY, {groups:{}});
if(!examState || typeof examState !== 'object' || Array.isArray(examState)) examState = {groups:{}};
if(!examState.groups || typeof examState.groups !== 'object' || Array.isArray(examState.groups)) examState.groups = {};
if(!examState.trans || typeof examState.trans !== 'object' || Array.isArray(examState.trans)) examState.trans = {};
/* SM-2 调度：key 与 examKey 一致，值为 { ease, interval, due } */
if(!examState.sched || typeof examState.sched !== 'object' || Array.isArray(examState.sched)) examState.sched = {};
const examTransLvSaved = Number(examState.transLv);
if(examTransLvSaved !== 1 && examTransLvSaved !== 2 && examTransLvSaved !== 3 && examTransLvSaved !== 4) examState.transLv = 2;

/* 一轮的临时状态：items 里每项是一空 {gid, item} */
const examRun = {
  mode:'group', gid:'', title:'',
  items:[], idx:0, right:0, wrong:[], answers:{},
  /* group 内连对空数；剩余题目队列（初始 = 全部空，答错会追加到末尾） */
  combo:0, groupPool:[],
  /* 翻面卡片模式：card=true 时一屏一张卡，flipped 记录当前是否已翻到背面 */
  card:false, flipped:false,
  /* 从选题页带过来的自选清单：再来一轮时沿用同一批题 */
  pick:null
};

/* 答题时收起底部导航，并压一条历史记录：
   手机返回键先回到题库首页，而不是把整个页面退掉 */
/* examInRun 声明在 core.js：导航切页时要读它，那时本文件可能还没加载 */
function examChrome(on){
  const app = document.querySelector('.app');
  if(app) app.classList.toggle('exam-run', on);
}
/* 进题前题库列表滚到哪：返回时滚回原位，不从第一条重新看起 */
let examListScroll = 0;
/* 刚点进去的那一项：返回时闪一下，让人知道自己落在哪一行 */
let examLastEntry = '';
function examEnterRun(){
  /* 只在自己还没进题时记录：答题页内部再进一轮，不能拿答题页的滚动位置覆盖它 */
  if(!examInRun){
    const main = document.querySelector('.main');
    if(main) examListScroll = main.scrollTop || 0;
  }
  examInRun = true;
  examChrome(true);
  sfxPlay('panelOpen');
  /* 每次开新的一轮都退回「选项答题」，卡片模式由 examStartMix(true) 单独打开 */
  examRun.card = false;
  examRun.flipped = false;
  if(!history.state || !history.state.examRun) history.pushState({examRun:1}, '');
}
/* 列表重建后画面会跳回顶部，这里把它送回进题前的位置 */
function examRestoreListScroll(){
  const main = document.querySelector('.main');
  if(main) main.scrollTop = examListScroll;
}
/* 回来时让刚才那一项闪一下阴影：滚动位置对了，但眼睛还需要一个落点 */
function examFlashEntry(){
  if(!examLastEntry) return;
  const el = document.querySelector(examLastEntry);
  if(!el) return;
  /* 等滚动落定再亮：两者同时发生会像画面在抖 */
  setTimeout(() => {
    el.classList.remove('flash');
    void el.offsetWidth;        /* 先清掉再加，动画才会重新播一遍 */
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 1100);
  }, 70);
}
function examLeaveRun(){
  examInRun = false;
  examChrome(false);
  renderExam();
  examRestoreListScroll();
  examFlashEntry();
  /* 退掉自己压的那条记录；popstate 里 examInRun 已是 false，不会再多绘一次 */
  if(history.state && history.state.examRun) history.back();
}

/* ---------------- 读写小工具 ---------------- */
function examGroup(id){
  return EXAM_GROUPS.find(g => g.id === id) || null;
}
/* 复习范围必考清单：key 为 gid:q，双空题也只记一次 */
function examIsMust(gid, q){
  return (EXAM_MUST || []).indexOf(gid + ':' + q) >= 0;
}
/* 按复习范围文档顺序展开必考空，双空题会展开成两条 */
function examMustItems(){
  const out = [];
  (EXAM_MUST || []).forEach(key => {
    const parts = String(key).split(':');
    const gid = parts[0];
    const q = Number(parts[1]);
    const g = examGroup(gid);
    if(!g) return;
    g.items.filter(it => it.q === q).forEach(it => out.push({ gid:gid, item:it }));
  });
  return out;
}
function examKey(item, gid){
  return gid + ':' + item.q + ':' + item.b;
}
/* 今天（或 N 天后）的本地日期，YYYY-MM-DD，字符串比较即日期比较 */
function examDay(offset){
  const d = new Date();
  d.setDate(d.getDate() + (Number(offset) || 0));
  return d.getFullYear() + '-' +
    ('0' + (d.getMonth() + 1)).slice(-2) + '-' +
    ('0' + d.getDate()).slice(-2);
}
/* 判分后更新 SM-2：答对拉长间隔，答错回到 1 天 */
function examSchedUpdate(gid, item, ok){
  const key = examKey(item, gid);
  let s = examState.sched[key];
  if(!s || typeof s !== 'object') s = examState.sched[key] = {};
  if(typeof s.ease !== 'number') s.ease = 2.5;
  if(typeof s.interval !== 'number') s.interval = 0;
  if(ok){
    s.ease = Math.min(3.0, s.ease + 0.1);
    s.interval = s.interval === 0 ? 1 : Math.min(365, Math.round(s.interval * s.ease));
    s.due = examDay(s.interval);
  } else {
    s.ease = Math.max(1.3, s.ease - 0.2);
    s.interval = 1;
    s.due = examDay(1);
  }
  return s;
}
/* 所有到期题（due <= 今天），按 due 升序；从没排过期的视为今天到期 */
function examDueList(){
  const today = examDay(0);
  const out = [];
  EXAM_GROUPS.forEach(g => {
    g.items.forEach(item => {
      const s = examState.sched[examKey(item, g.id)];
      const due = (s && typeof s.due === 'string') ? s.due : '';
      if(!due || due <= today) out.push({ gid:g.id, item:item, due:due });
    });
  });
  out.sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : 0));
  return out.map(x => ({ gid:x.gid, item:x.item }));
}
/* 只读视图：不往 examState 里塞默认值 */
function examInfo(gid){
  const r = examState.groups[gid];
  const o = (r && typeof r === 'object') ? r : {};
  return {
    seen: typeof o.seen === 'number' ? o.seen : 0,
    right: typeof o.right === 'number' ? o.right : 0,
    best: typeof o.best === 'number' ? o.best : -1,
    wrong: Array.isArray(o.wrong) ? o.wrong : []
  };
}
/* 写之前先补齐字段，返回真实引用 */
function examRec(gid){
  let r = examState.groups[gid];
  if(!r || typeof r !== 'object') r = examState.groups[gid] = {};
  if(typeof r.seen !== 'number') r.seen = 0;
  if(typeof r.right !== 'number') r.right = 0;
  if(typeof r.best !== 'number') r.best = -1;
  if(!Array.isArray(r.wrong)) r.wrong = [];
  return r;
}
/* 跨组汇总错题，反查回题目；组不存在就忽略 */
function examWrongList(){
  const out = [];
  EXAM_GROUPS.forEach(g => {
    examInfo(g.id).wrong.forEach(k => {
      const it = g.items.find(x => examKey(x, g.id) === k);
      if(it) out.push({gid:g.id, item:it});
    });
  });
  return out;
}
/* 题干里的空位统一交给回调渲染 */
function examBlankStem(s, fn){
  return esc(s).replace(/___\((\d)\)|___/g, (m, num) => fn(num ? Number(num) : 1));
}

/* ---------------- 原句里的搭配着色 ---------------- */
/* 只拿实词当锚点：the/for 这类会把高亮拉到离谱的位置 */
const EX_CUE_STOP = ['the','for','with','and','into','of','to','in','on','at','a','an','be','is','are','that','this','his','her','its','their','from'];
/* 取命中词的第一个到最后一个，中间整段（含空位）一起标，读起来才是完整搭配 */
function examCueRange(raw, cue){
  const toks = (String(cue || '').toLowerCase().match(/[a-z]+/g) || [])
    .filter(t => t.length >= 3 && EX_CUE_STOP.indexOf(t) < 0);
  if(!toks.length) return null;
  const words = [];
  const re = /[A-Za-z][A-Za-z'-]*/g;
  let m;
  while((m = re.exec(raw))) words.push({ w:m[0].toLowerCase(), s:m.index, e:m.index + m[0].length });
  let a = -1, b = -1;
  toks.forEach(t => {
    /* 双向前缀匹配：company / companies、maintain / maintains 都算命中 */
    const hit = words.find(x => x.w === t || x.w.indexOf(t) === 0 || t.indexOf(x.w) === 0);
    if(!hit) return;
    if(a < 0 || hit.s < a) a = hit.s;
    if(hit.e > b) b = hit.e;
  });
  return (a < 0 || b <= a) ? null : [a, b];
}
/* 区间内包一层钢蓝，区间外原样转义 */
function examCueWrap(text, offset, r){
  if(!text) return '';
  const a = offset, b = offset + text.length;
  if(b <= r[0] || a >= r[1]) return esc(text);
  const s1 = Math.max(0, r[0] - a), e1 = Math.min(text.length, r[1] - a);
  return esc(text.slice(0, s1)) + '<span class="ex-cue-hl">' + esc(text.slice(s1, e1)) + '</span>' + esc(text.slice(e1));
}
/* 记忆条用 ==..== 标出的变形部分，在答案里的字符下标（用于原句里给同一批字母上色） */
function examCueHlRange(memo, answer){
  const raw = String((memo && memo.w) || '');
  const re = /==([^=]+)==/g;
  let at = -1, part = '', pos = 0, last = 0, m;
  while((m = re.exec(raw))){
    pos += raw.slice(last, m.index).length;
    if(at < 0){ at = pos; part = m[1]; }
    pos += m[1].length;
    last = re.lastIndex;
  }
  const plain = raw.replace(/==/g, '');
  const a = String(answer || '');
  if(at < 0 || !part || !a) return null;
  const lp = plain.toLowerCase(), la = a.toLowerCase(), lpart = part.toLowerCase();
  /* 词形一致时直接用记忆条里的位置；否则退到首尾对齐判断，避免把 scenario 开头的 s 标红 */
  if(lp === la) return [at, at + lpart.length];
  if(lp.endsWith(lpart) && la.endsWith(lpart)) return [la.length - lpart.length, la.length];
  if(lp.startsWith(lpart) && la.startsWith(lpart)) return [0, lpart.length];
  const k = la.indexOf(lpart);
  return k < 0 ? null : [k, k + lpart.length];
}
function examStemCue(s, cue, fn){
  const raw = String(s || '');
  const r = examCueRange(raw, cue);
  if(!r) return examBlankStem(raw, fn);
  const re = /___\((\d)\)|___/g;
  let out = '', last = 0, m;
  while((m = re.exec(raw))){
    out += examCueWrap(raw.slice(last, m.index), last, r);
    const blank = fn(m[1] ? Number(m[1]) : 1);
    out += (m.index >= r[0] && re.lastIndex <= r[1]) ? '<span class="ex-cue-hl">' + blank + '</span>' : blank;
    last = re.lastIndex;
  }
  return out + examCueWrap(raw.slice(last), last, r);
}

/* ---------------- 记忆库：取条目与渲染小工具 ---------------- */
/* 按组 + 题号取记忆；双空题两空共用同一条 */
function memoFor(gid, q){
  const g = EXAM_MEMO.find(x => x.id === gid);
  return g ? (g.items.find(m => m.q === q) || null) : null;
}
/* 按组 + 题号取原题；双空题取第一空即可，句子本身两空都在 */
function examGroupItem(gid, q){
  const g = examGroup(gid);
  return g ? (g.items.find(x => x.q === q) || null) : null;
}
/* 记忆库总条数 */
function examMemoCount(){
  return EXAM_MEMO.reduce((n, g) => n + g.items.length, 0);
}
/* w 里的 ==..== 渲染成加粗词形，其余文字转义 */
function examMemoW(w){
  return String(w || '').split(/(==[^=]+==)/).map(seg => {
    const m = seg.match(/^==([^=]+)==$/);
    return m ? '<b class="ex-memo-hl">' + esc(m[1]) + '</b>' : esc(seg);
  }).join('');
}
/* zh 里的 **..** 渲染成加粗，其余文字转义 */
function examMemoZh(zh){
  return String(zh || '').split(/(\*\*[^*]+\*\*)/).map(seg => {
    const m = seg.match(/^\*\*([^*]+)\*\*$/);
    return m ? '<b>' + esc(m[1]) + '</b>' : esc(seg);
  }).join('');
}
/* 答题解析与结果页共用的一行记忆 */
function examMemoLine(gid, q){
  const m = memoFor(gid, q);
  if(!m) return '';
  return '<div class="ex-memo">' +
      '<span class="ex-memo-k">搭配</span>' +
      '<span class="ex-memo-w">' + examMemoW(m.w) + '</span>' +
      '<span class="ex-memo-cue">' + esc(m.cue) + '</span>' +
      '<span class="ex-memo-zh">' + examMemoZh(m.zh) + '</span>' +
    '</div>';
}
/* 遮住英文：字母逐个换成 •，____ 与标点保留 */
function examMemoMask(w){
  return String(w || '').replace(/==/g, '').replace(/[A-Za-z]/g, '•');
}

/* ---------------- 汉译英：取题、存档、覆盖率 ---------------- */
function examTrans(id){
  return EXAM_TRANS.find(t => t.id === id) || null;
}
/* 只读视图：与 examInfo 一致，没做过 best 记 -1 */
function examTransInfo(id){
  const r = examState.trans[id];
  const o = (r && typeof r === 'object') ? r : {};
  return {
    seen: typeof o.seen === 'number' ? o.seen : 0,
    right: typeof o.right === 'number' ? o.right : 0,
    best: typeof o.best === 'number' ? o.best : -1,
    last: typeof o.last === 'number' ? o.last : -1
  };
}
/* 写之前先补齐字段，返回真实引用 */
function examTransRec(id){
  let r = examState.trans[id];
  if(!r || typeof r !== 'object') r = examState.trans[id] = {};
  if(typeof r.seen !== 'number') r.seen = 0;
  if(typeof r.right !== 'number') r.right = 0;
  if(typeof r.best !== 'number') r.best = 0;
  if(typeof r.last !== 'number') r.last = 0;
  return r;
}

/* 覆盖率用的停用词：只保留实词 */
const TR_STOP = new Set(['a','an','the','of','to','in','on','at','for','with','and','or','but','is','are','was','were','be','been','being','has','have','had','do','does','did','it','its','this','that','these','those','as','by','from','not','so','than','then','when','which','who','whom','whose','will','would','can','could','may','might','must','i','you','he','she','we','they','them','him','her','his','our','their','my','me','us','your','also','more','most','some','any','all','one','two','first','into','about','such','other','there','what','how','if','up','out','over','only','both','each','very']);
/* 中英文标点一起当分隔符 */
const TR_SPLIT = /[\s,.;:!?“”"'’()（）\-—、，。！？；：]+/;
function trTokens(s){
  return String(s || '').toLowerCase().split(TR_SPLIT).filter(Boolean);
}
/* 参考词：长度 ≥3 且不是停用词，去重后保留原顺序 */
function trRefWords(en){
  const seen = {};
  const out = [];
  trTokens(en).forEach(w => {
    if(w.length < 3 || TR_STOP.has(w) || seen[w]) return;
    seen[w] = 1;
    out.push(w);
  });
  return out;
}
/* 完全相同，或前 5 个字母相同（容忍时态/复数） */
function trHit(ref, words){
  return words.some(w => w === ref || w.slice(0, 5) === ref.slice(0, 5));
}
function trCoverage(en, input){
  const refs = trRefWords(en);
  const words = trTokens(input);
  const missed = [];
  let hits = 0;
  refs.forEach(w => {
    if(trHit(w, words)) hits++;
    else missed.push(w);
  });
  const pct = refs.length ? Math.round(hits / refs.length * 100) : 0;
  return { pct:pct, total:refs.length, hits:hits, missed:missed.slice(0, 12) };
}

/* ---------------- 题库首页 ---------------- */
function renderExam(){
  const view = document.getElementById('view-exam');
  if(!view) return;
  /* 回到题库首页就是离开答题态：底部导航回来 */
  examInRun = false;
  examPickState = null;
  view.classList.remove('exam-card-on');
  examChrome(false);
  const blanks = EXAM_GROUPS.reduce((n, g) => n + g.items.length, 0);
  const qs = EXAM_GROUPS.reduce((n, g) => n + new Set(g.items.map(x => x.q)).size, 0);
  const wrongList = examWrongList();
  const memoTotal = examMemoCount();
  const mustQs = (EXAM_MUST || []).length;
  const mustBlanks = examMustItems().length;

  let html = '<div class="ex-wrap">' +
      '<div class="ex-head">' +
        '<span class="ex-kicker">新视野读写 3 · 期末题库</span>' +
        '<span class="ex-count">' + EXAM_GROUPS.length + ' 组 · ' + qs + ' 题 · ' + blanks + ' 空 · ' + EXAM_TRANS.length + ' 段翻译</span>' +
      '</div>' +
      (mustQs ? '<button class="ex-must" type="button" data-ex-must>' +
        '<span class="ex-must-k">必考</span>' +
        '<span class="ex-must-main">' +
          '<span class="ex-must-t">复习范围 · ' + mustQs + ' 题</span>' +
          '<span class="ex-must-s">按单元分类 · ' + mustBlanks + ' 空</span>' +
        '</span>' +
        '<span class="ex-must-go">开始</span>' +
      '</button>' : '') +
      '<div class="ex-picks">' +
        '<button class="ex-pick" type="button" data-ex-mix>全部混合</button>' +
        '<button class="ex-pick ghost" type="button" data-ex-wrong' + (wrongList.length ? '' : ' disabled') + '>错题练习 ' + wrongList.length + '</button>' +
      '</div>';

  [1, 2, 3, 4].forEach(u => {
    html += '<div class="ex-unit"><div class="ex-unit-head">' +
      '<i class="ex-unit-no">0' + u + '</i>' +
      '<span>UNIT ' + u + ' · ' + esc(EXAM_UNITS[u]) + '</span>' +
      '</div>';
    EXAM_GROUPS.filter(g => g.unit === u).forEach(g => {
      const info = examInfo(g.id);
      const hasBest = info.best >= 0;
      const pct = hasBest ? Math.max(0, Math.min(100, info.best)) : 0;
      const isWord = g.kind === 'word';
      const mustQN = new Set(g.items.filter(it => examIsMust(g.id, it.q)).map(it => it.q)).size;
      html += '<button class="ex-row" type="button" data-ex-group="' + g.id + '">' +
          '<span class="ex-row-tag' + (isWord ? '' : ' ghost') + '">' + (isWord ? 'W' : 'E') + '</span>' +
          '<span class="ex-row-main">' +
            '<span class="ex-row-t">' + (isWord ? 'Words in use · 单词填空' : 'Expressions in use · 短语填空') + '</span>' +
            '<span class="ex-row-s">' + esc(g.ref) + (mustQN ? ' · 必考 ' + mustQN : '') + '</span>' +
          '</span>' +
          '<span class="ex-row-side">' +
            '<span class="ex-row-n">' + g.items.length + ' 空</span>' +
            '<span class="ex-row-r">' + (hasBest ? info.best + '%' : '—') + '</span>' +
            '<span class="ex-row-bar"><i style="width:' + pct + '%;"></i></span>' +
            (info.wrong.length ? '<span class="ex-row-w">错 ' + info.wrong.length + '</span>' : '') +
          '</span>' +
        '</button>';
    });
    html += '</div>';
  });

  /* 汉译英：单独一块，不进「全部混合」与「只刷错题」 */
  html += '<div class="ex-unit"><div class="ex-unit-head ex-tr-head">' +
      '<span>SECTION C · TRANSLATION · 复习范围</span>' +
      '<span class="ex-count">' + EXAM_TRANS.length + ' 段 · 必考 15 句</span>' +
    '</div>';
  EXAM_TRANS.forEach(t => {
    const info = examTransInfo(t.id);
    const hasBest = info.best >= 0;
    html += '<button class="ex-row" type="button" data-ex-tr="' + t.id + '">' +
        '<span class="ex-row-tag ghost">译</span>' +
        '<span class="ex-row-main">' +
          '<span class="ex-row-t">Unit ' + t.unit + ' · 汉译英</span>' +
          '<span class="ex-row-s">' + esc(t.ref.replace(' · Translation', '')) + '</span>' +
        '</span>' +
        '<span class="ex-row-side">' +
          '<span class="ex-row-n">1 段</span>' +
          '<span class="ex-row-r">' + (hasBest ? '最好 ' + info.best + '%' : '—') + '</span>' +
          '<span class="ex-row-bar"><i style="width:' + (hasBest ? Math.max(0, Math.min(100, info.best)) : 0) + '%;"></i></span>' +
        '</span>' +
      '</button>';
  });
  html += '</div>';

  /* 记忆库：只读背诵版，不进「全部混合」「只刷错题」，也不写存档 */
  html += '<div class="ex-unit"><div class="ex-unit-head ex-tr-head">' +
      '<span>MEMORY · 记忆库</span>' +
      '<span class="ex-count">' + memoTotal + ' 条 · 背诵版</span>' +
    '</div>' +
    '<button class="ex-row" type="button" data-ex-mm="all">' +
      '<span class="ex-row-tag ghost">背</span>' +
      '<span class="ex-row-main">' +
        '<span class="ex-row-t">第 3/6 题 · 全部词条</span>' +
        '<span class="ex-row-s">词形 + 搭配 + 中文</span>' +
      '</span>' +
      '<span class="ex-row-side">' +
        '<span class="ex-row-n">' + memoTotal + ' 条</span>' +
      '</span>' +
    '</button>' +
  '</div>';

  view.innerHTML = html + '</div>';
}

/* ---------------- 记忆库页：默认遮住英文，点一下看词 ---------------- */
let examMemoOpen = {};                    /* 0/未记录=打码 · 1=看词 · 2=看句（原句+译文） */
function examOpenMemo(){
  examEnterRun();
  examMemoOpen = {};
  renderExamMemo();
  /* 从题库首页进来时不一定在顶部，记忆库从第一条开始看 */
  const main = document.querySelector('.main');
  if(main) main.scrollTop = 0;
}
/* 行的键 → 数据：单行重绘时要把同一份数据取回来 */
const examMemoIndex = {};
/* 一行 HTML：整页重绘与单行重绘共用，避免两处各写一份走样 */
function examMemoRowHtml(key){
  const r = examMemoIndex[key];
  if(!r) return '';
  const g = r.g, m = r.m, i = r.i, accent = r.accent;
  const stage = examMemoOpen[key] || 0;   /* 0 打码 · 1 看词 · 2 看句 */
  const seen = stage >= 1;
  const open = stage >= 2;
  /* 看句时给完整原句：把空填上答案，再配一句译文 */
  let stem = '', zh = '';
  if(open){
    const it = examGroupItem(g.id, m.q);
    if(it){
      const ans = String((it.o && it.o[it.a]) || '');
      stem = examStemCue(it.s, m.cue, () => '<b class="ex-mm-fill">' + esc(ans) + '</b>');
    }
    zh = examSentZh(g.id, m.q);
  }
  return '<button class="ex-mm-row' + (seen ? ' seen' : '') + (open ? ' open' : '') + '" type="button" data-ex-mm-row="' + key + '" style="--mm-accent:' + accent + '">' +
      '<span class="ex-mm-idx">' + ('0' + (i + 1)).slice(-2) + '</span>' +
      '<span class="ex-mm-main">' +
        '<span class="ex-mm-wordline">' +
          '<span class="ex-mm-p">' + (seen ? examMemoW(m.w) : esc(examMemoMask(m.w))) + '</span>' +
          '<span class="ex-mm-tag" role="button" tabindex="0" data-ex-mm-tag="' + key + '" aria-label="' + (open ? '收起原句' : '看原句') + '" title="' + (open ? '收起原句' : '看原句') + '">' +
            (open
              /* 已展开：向上的折角，点一下收回去 */
              ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>'
              /* 未展开：三行文字，表示这里能看整句 */
              : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14"/><path d="M5 12h14"/><path d="M5 17h8"/></svg>') +
          '</span>' +
        '</span>' +
        '<span class="ex-mm-meta">' +
          '<span class="ex-mm-cue">' + esc(m.cue) + '</span>' +
          '<span class="ex-mm-zh">' + examMemoZh(m.zh) + '</span>' +
        '</span>' +
        /* 原句跟在词条下面一起长高，不再浮在下一行上面 */
        (open ? '<span class="ex-mm-detail">' +
          (stem ? '<span class="ex-mm-detail-k">原句</span>' +
            '<span class="ex-mm-stem">' + stem + '</span>' : '') +
          (zh ? '<span class="ex-mm-detail-k">译文</span>' +
            '<span class="ex-mm-trans">' + esc(zh) + '</span>' : '') +
        '</span>' : '') +
      '</span>' +
    '</button>';
}
/* 只换掉被点的那一行：整页重绘会让 .main 闪一下黑，手机上看着就是「一闪一闪」 */
function examMemoRepaintRow(key){
  const rows = document.querySelectorAll('[data-ex-mm-row]');
  for(let k = 0; k < rows.length; k++){
    if(rows[k].getAttribute('data-ex-mm-row') === key){
      rows[k].outerHTML = examMemoRowHtml(key);
      return;
    }
  }
}
/* 点整行：只揭示被遮住的词；再点收起 */
function examMemoToggle(key){
  if(examMemoOpen[key]) delete examMemoOpen[key];
  else examMemoOpen[key] = 1;
  examMemoRepaintRow(key);
}
/* 点「看句」：才展开完整原句与译文；再点回到只看词 */
function examMemoToggleLine(key){
  examMemoOpen[key] = (examMemoOpen[key] >= 2) ? 1 : 2;
  examMemoRepaintRow(key);
}
function renderExamMemo(){
  const view = document.getElementById('view-exam');
  if(!view) return;
  view.classList.remove('exam-card-on');
  let html = '<div class="ex-wrap">' +
      '<div class="ex-bar ex-bar-stick">' +
        '<button class="ex-back" type="button" data-ex-back aria-label="返回题库" title="返回题库"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>' +
        '<span class="ex-bar-mid">记忆库</span>' +
        '<span class="ex-bar-prog">' + examMemoCount() + ' 条</span>' +
      '</div>';
  [1, 2, 3, 4].forEach(u => {
    const groups = EXAM_MEMO.filter(g => g.unit === u);
    if(!groups.length) return;
    /* 每个 Unit 一种强调色，编号、展开卡片的左边线都用它 */
    const accent = ['var(--rose)', 'var(--amber)', 'var(--moss)', 'var(--ac)'][u - 1] || 'var(--ink)';
    html += '<div class="ex-mm-unit">' +
      '<div class="ex-mm-unit-head">UNIT ' + u + ' · ' + esc(EXAM_UNITS[u] || '') + '</div>';
    groups.forEach(g => {
      html += '<div class="ex-mm-sec">' + (g.kind === 'word' ? '3 · Words in use' : '6 · Expressions in use') + '</div>';
      g.items.forEach((m, i) => {
        const key = g.id + ':' + m.q;
        examMemoIndex[key] = {g, m, i, accent};
        html += examMemoRowHtml(key);
      });
    });
    html += '</div>';
  });
  view.innerHTML = html + '</div>';
}

/* ---------------- 开一轮 ---------------- */
function examStartGroup(gid){
  const g = examGroup(gid);
  if(!g) return;
  examEnterRun();
  examRun.pick = null;
  examRun.mode = 'group';
  examRun.gid = gid;
  examRun.title = g.title;
  /* 到期的排前面（due 升序），其余按原顺序 */
  const today = examDay(0);
  const due = [];
  const rest = [];
  g.items.forEach(it => {
    const s = examState.sched[examKey(it, gid)];
    const d = (s && typeof s.due === 'string') ? s.due : '';
    if(d && d <= today) due.push({ gid:gid, item:it, due:d });
    else rest.push({ gid:gid, item:it });
  });
  due.sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : 0));
  examRun.items = due.map(x => ({ gid:x.gid, item:x.item })).concat(rest);
  examRun.groupPool = examRun.items.slice();
  examRun.combo = 0;
  examRun.idx = 0;
  examRun.right = 0;
  examRun.wrong = [];
  examRun.answers = {};
  renderExamRun();
}
/* 只刷复习范围里的 40 题：按文档顺序，双空题展开成两空 */
function examStartMust(){
  const items = examMustItems();
  if(!items.length){ toast('必考清单为空'); renderExam(); return; }
  examEnterRun();
  examPickState = null;
  examRun.pick = null;
  examRun.mode = 'must';
  examRun.gid = '';
  examRun.title = '必考 40 题';
  examRun.items = items;
  examRun.groupPool = items.slice();
  examRun.combo = 0;
  examRun.idx = 0;
  examRun.right = 0;
  examRun.wrong = [];
  examRun.answers = {};
  examRun.card = false;
  examRun.flipped = false;
  renderExamRun();
}
function examStartMix(card){  /* 先出全部到期题，再从未到期的里随机补足到 20 空 */
  examEnterRun();
  examPickState = null;
  examRun.pick = null;
  examRun.mode = 'mix';
  examRun.gid = '';
  examRun.title = '全部混合';
  examRun.items = examMixItems();
  examRun.groupPool = examRun.items.slice();
  examRun.combo = 0;
  examRun.idx = 0;
  examRun.right = 0;
  examRun.wrong = [];
  examRun.answers = {};
  /* 翻面卡片模式：不判分、不写调度，只一屏一张卡看原题与答案 */
  examRun.card = !!card;
  examRun.flipped = false;
  renderExamRun();
}
/* 「全部混合」的题目清单：到期的先出，不足 20 空随机补 */
function examMixItems(){
  const due = examDueList();
  const dueKeys = new Map();
  due.forEach(x => dueKeys.set(examKey(x.item, x.gid), true));
  const rest = [];
  EXAM_GROUPS.forEach(g => g.items.forEach(it => {
    if(!dueKeys.has(examKey(it, g.id))) rest.push({gid:g.id, item:it});
  }));
  const fill = due.length >= 20 ? [] : shuffle(rest).slice(0, 20 - due.length);
  return due.concat(fill);
}
function examStartWrong(){
  const list = examWrongList();
  if(!list.length){ toast('还没有错题'); renderExam(); return; }
  examEnterRun();
  examPickState = null;
  examRun.pick = null;
  examRun.mode = 'wrong';
  examRun.gid = '';
  examRun.title = '错题练习';
  examRun.items = shuffle(list);
  examRun.groupPool = examRun.items.slice();
  examRun.combo = 0;
  examRun.idx = 0;
  examRun.right = 0;
  examRun.wrong = [];
  examRun.answers = {};
  renderExamRun();
}

/* ---------------- 单元切换页：必考 / 错题按单元切换 ---------------- */
let examPickState = null;      /* { kind:'must'|'wrong', unit:1..4 } */
/* 题目清单：一个题号一行（双空题只列一行，开始时自动带上它的两空） */
function examPickEntries(kind){
  const out = [];
  const seen = {};
  const add = x => {
    const k = x.gid + ':' + x.item.q;
    if(seen[k]) return;
    seen[k] = 1;
    const g = examGroup(x.gid);
    out.push({ gid:x.gid, item:x.item, key:k, unit:g ? g.unit : 1 });
  };
  if(kind === 'must'){
    examMustItems().forEach(add);       /* 按复习范围文档顺序 */
  } else {
    examWrongList().forEach(add);
    const gorder = {};
    EXAM_GROUPS.forEach((g, i) => gorder[g.id] = i);
    out.sort((a, b) => gorder[a.gid] - gorder[b.gid] || a.item.q - b.item.q);
  }
  return out;
}
function examOpenPick(kind){
  const entries = examPickEntries(kind);
  if(!entries.length){ toast(kind === 'must' ? '必考清单为空' : '还没有错题'); renderExam(); return; }
  let unit = 1;
  for(let u = 1; u <= 4; u++){
    if(entries.some(e => e.unit === u)){ unit = u; break; }
  }
  examEnterRun();
  examMemoOpen = {};                    /* 每次进来先全部遮住，点开才显示答案 */
  examPickState = { kind:kind, unit:unit };
  renderExamPick();
}
function renderExamPick(){
  const view = document.getElementById('view-exam');
  const st = examPickState;
  if(!view || !st) return;
  const kind = st.kind;
  const entries = examPickEntries(kind);
  if(!entries.length){ renderExam(); return; }
  const units = [1, 2, 3, 4].filter(u => entries.some(e => e.unit === u));
  if(units.indexOf(st.unit) < 0) st.unit = units[0];
  const list = entries.filter(e => e.unit === st.unit);
  const blanks = list.reduce((n, e) => {
    const g = examGroup(e.gid);
    return n + (g ? g.items.filter(x => x.q === e.item.q).length : 1);
  }, 0);

  let html = '<div class="ex-wrap ex-pickpage">' +
      '<div class="ex-bar">' +
        '<button class="ex-back" type="button" data-ex-back aria-label="返回题库" title="返回题库"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>' +
        '<span class="ex-bar-mid">' + (kind === 'must' ? '必考 · 按单元' : '错题 · 按单元') + '</span>' +
        '<span class="ex-bar-prog">' + entries.length + ' 题</span>' +
      '</div>' +
      '<div class="ex-pick-tabs" role="tablist" aria-label="切换单元">' +
        units.map(u => {
          const n = entries.filter(e => e.unit === u).length;
          const on = u === st.unit;
          return '<button class="ex-pick-tab' + (on ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" data-ex-pick-tab="' + u + '">' +
              '<b>Unit ' + u + '</b><i>' + n + ' 题</i></button>';
        }).join('') +
      '</div>' +
      '<div class="ex-pick-unit-head">' +
        '<i class="ex-unit-no">0' + st.unit + '</i>' +
        '<span>UNIT ' + st.unit + ' · ' + esc(EXAM_UNITS[st.unit]) + '</span>' +
      '</div>';

  /* 每个单元下面直接复用记忆库的背诵行：默认遮住答案，点词条看词，点右侧图标看原句 */
  const accent = ['var(--rose)', 'var(--amber)', 'var(--moss)', 'var(--ac)'][st.unit - 1] || 'var(--ink)';
  html += '<p class="ex-pick-tip">点词条显示答案 · 点右侧图标看原句与译文</p>';
  let curGid = '';
  let gIdx = 0;
  list.forEach(e => {
    if(e.gid !== curGid){
      curGid = e.gid;
      gIdx = 0;
      const gg = examGroup(e.gid);
      html += '<div class="ex-mm-sec">' + (gg && gg.kind === 'word' ? '3 · Words in use' : '6 · Expressions in use') + '</div>';
    }
    const mg = EXAM_MEMO.find(x => x.id === e.gid) || { id:e.gid, unit:st.unit, kind:'word', items:[] };
    const m = memoFor(e.gid, e.item.q) ||
      { q:e.item.q, w:String(e.item.o[e.item.a] || ''), cue:'', zh:examSentZh(e.gid, e.item.q) || '' };
    examMemoIndex[e.key] = { g:mg, m:m, i:gIdx++, accent:accent };
    html += examMemoRowHtml(e.key);
  });

  html += '<div class="ex-pick-foot">' +
      '<span class="ex-pick-sum">UNIT ' + st.unit + ' · ' + list.length + ' 题 · ' + blanks + ' 空</span>' +
      '<button class="ex-btn" type="button" data-ex-pick-start>开始本单元</button>' +
    '</div></div>';
  view.innerHTML = html;
}
/* 按清单开刷；kind 决定从必考清单还是错题清单里取题 */
function examStartPicked(kind, keys, unit){
  const set = {};
  (keys || []).forEach(k => set[k] = true);
  let items = [];
  if(kind === 'must'){
    items = examMustItems().filter(x => set[x.gid + ':' + x.item.q]);
  } else {
    items = examWrongList().filter(x => set[x.gid + ':' + x.item.q]);
  }
  if(!items.length){ toast(kind === 'must' ? '没有可刷的必考题' : '没有可刷的错题'); renderExamPick(); return; }
  examEnterRun();
  examPickState = null;
  examRun.pick = { kind:kind, keys:keys.slice(), unit:unit || 0 };
  examRun.mode = kind;
  examRun.gid = '';
  examRun.title = (kind === 'must' ? '必考' : '错题') + (unit ? ' · Unit ' + unit : '') + ' · ' + items.length + ' 空';
  examRun.items = items;
  examRun.groupPool = items.slice();
  examRun.combo = 0;
  examRun.idx = 0;
  examRun.right = 0;
  examRun.wrong = [];
  examRun.answers = {};
  examRun.card = false;
  examRun.flipped = false;
  renderExamRun();
}

/* ---------------- 汉译英：四档记忆（排序 / 全提示 / 首字母 / 回忆） ---------------- */
/* 存档键只存句子级状态：level / idx / inputs / currentWord / checked / covers / missed，
   L1 额外存 orderPicks / shuffled，回放额外存 phase */
const TRANS_KEY = 'trans_final_v1';
const examTransRun = {
  id:'', parts:[], refs:[], cues:[], level:2, idx:0, phase:'write',
  inputs:[], currentWord:[], checked:[], covers:[], missed:[],
  orderPicks:[], shuffled:[], expanded:[], pct:0, sortMiss:[],
  lastCommitPos:-1, freshDone:false, lastPick:null
};
let examTransAutoTimer = null;
let examTransFreshTimer = null;
let examTransHintTimer = null;

/* 一段中文拆成「一口能吃完」的小句：先按句号切，太长的再按逗号切；
   切完把过短的碎片并回去，避免出现「交通、」这种没法翻的碎片 */
function examTransChunks(zh){
  const out = [];
  String(zh || '').replace(/([。！？；])/g, '$1\n').split('\n').forEach(s0 => {
    const s = s0.trim();
    if(!s) return;
    if(s.length <= 34){ out.push(s); return; }
    let buf = '';
    s.replace(/([，、：])/g, '$1\n').split('\n').forEach(p0 => {
      const p = p0.trim();
      if(!p) return;
      buf += p;
      if(buf.length >= 12){ out.push(buf); buf = ''; }
    });
    if(buf){
      if(out.length) out[out.length - 1] += buf;
      else out.push(buf);
    }
  });
  return out.length ? out : [String(zh || '')];
}
/* 新开一段时的默认档：全提示。等级只在 trans_final_v1 里按段保存 */
function examTransLevel(){
  return 2;
}

/* ---------------- 存档 ---------------- */
function examTransSave(){
  try{
    localStorage.setItem(TRANS_KEY, JSON.stringify({
      id: examTransRun.id,
      level: examTransRun.level,
      idx: examTransRun.idx,
      phase: examTransRun.phase,
      inputs: examTransRun.inputs,
      currentWord: examTransRun.currentWord,
      checked: examTransRun.checked,
      covers: examTransRun.covers,
      missed: examTransRun.missed,
      orderPicks: examTransRun.orderPicks,
      shuffled: examTransRun.shuffled
    }));
  }catch(e){}
}
/* 只有同一段、句数对得上才续写；其他情况一律新开 */
function examTransRestore(id, n){
  let s = null;
  try{ s = JSON.parse(localStorage.getItem(TRANS_KEY) || 'null'); }catch(e){}
  if(!s || s.id !== id) return null;
  if(!Array.isArray(s.inputs) || s.inputs.length !== n) return null;
  const arr = (v, fill) => {
    const out = [];
    for(let i = 0; i < n; i++){
      const x = Array.isArray(v) ? v[i] : undefined;
      out.push(x === undefined ? fill : x);
    }
    return out;
  };
  const lv = Number(s.level);
  const idx = Number(s.idx);
  return {
    level: (lv >= 1 && lv <= 4) ? lv : examTransLevel(),
    idx: (idx >= 0 && idx < n) ? Math.floor(idx) : 0,
    phase: s.phase === 'replay' ? 'replay' : 'write',
    inputs: arr(s.inputs, '').map(x => String(x || '')),
    currentWord: arr(s.currentWord, '').map(x => String(x || '')),
    checked: arr(s.checked, false).map(Boolean),
    covers: arr(s.covers, 0).map(x => Number(x) || 0),
    missed: arr(s.missed, []).map(x => Array.isArray(x) ? x.slice() : []),
    orderPicks: arr(s.orderPicks, []).map(x => Array.isArray(x) ? x.slice() : []),
    shuffled: arr(s.shuffled, null).map(x => Array.isArray(x) ? x.slice() : null)
  };
}

/* ---------------- 参考句：逐词工具 ---------------- */
/* 参考句按空白切词，保留原大小写与标点，用来逐字比对 */
function examTransRefTokens(step){
  return String((examTransRun.refs || [])[step] || '').split(/\s+/).filter(Boolean);
}
function examTransCleanWord(w){
  /* 数字要保留：年份 1997、1990s 也是需要排序的词块 */
  return String(w || '').toLowerCase().replace(/[^a-z0-9']/g, '');
}
/* 纯标点块（如 — 或 ,）清完为空，退回原文比较，避免永远判错 */
function examTransRawWord(w){
  return String(w || '').trim().toLowerCase();
}
/* 完全一致（忽略大小写与标点），自动提交用这个，不做前缀容忍 */
function examTransExact(a, b){
  const ca = examTransCleanWord(a);
  const cb = examTransCleanWord(b);
  if(ca || cb) return !!ca && ca === cb;
  const ra = examTransRawWord(a);
  return !!ra && ra === examTransRawWord(b);
}
/* 清理后完全相同，或前 5 个字母相同（两者都至少 5 个字母） */
function examTransWordHit(a, b){
  const ca = examTransCleanWord(a);
  const cb = examTransCleanWord(b);
  if(!ca || !cb) return false;
  if(ca === cb) return true;
  return ca.length >= 5 && cb.length >= 5 && ca.slice(0, 5) === cb.slice(0, 5);
}
/* 已提交 + 当前词，拼成完整输入 */
function examTransFullInput(step){
  return String((examTransRun.inputs || [])[step] || '') +
    String((examTransRun.currentWord || [])[step] || '');
}
/* 输入前缀已经对上的词数：从第一个词开始逐词比，遇到不匹配立刻停 */
function examTransWordProgress(step){
  const refs = examTransRefTokens(step);
  const ins = examTransFullInput(step).split(/\s+/).filter(Boolean);
  let match = 0;
  for(let k = 0; k < refs.length && k < ins.length; k++){
    if(!examTransWordHit(ins[k], refs[k])) break;
    match++;
  }
  return { match:match, total:refs.length };
}
/* 词块在参考句里的位置区间：end 是开区间 */
function examTransCueRanges(step){
  const refs = examTransRefTokens(step).map(examTransCleanWord);
  const cues = (examTransRun.cues || [])[step] || [];
  return cues.map(cue => {
    const cw = String(cue || '').split(/\s+/).filter(Boolean).map(examTransCleanWord).filter(Boolean);
    if(!cw.length) return null;
    for(let s = 0; s + cw.length <= refs.length; s++){
      let ok = true;
      for(let k = 0; k < cw.length; k++){
        if(refs[s + k] !== cw[k]){ ok = false; break; }
      }
      if(ok) return { start:s, end:s + cw.length };
    }
    return null;
  });
}
/* 下一个词提示：正在拼的词（或下一个词）的首字母 */
function examTransNextHint(step){
  const refs = examTransRefTokens(step);
  const input = examTransFullInput(step);
  const ins = input.split(/\s+/).filter(Boolean);
  let idx;
  if(!input.trim()) idx = 0;
  else if(/\s$/.test(input)) idx = ins.length;
  else idx = Math.max(0, ins.length - 1);
  if(idx >= refs.length) return { letter:'', idx:idx, word:'', done:true };
  const word = refs[idx] || '';
  const clean = examTransCleanWord(word);
  return { letter:clean ? clean[0] : '', idx:idx, word:word, done:false };
}
/* 首字母档的词块：每个词只留前 3 个字母，保留原大小写 */
function examTransPartialCue(cue){
  return String(cue || '').split(/\s+/).filter(Boolean).map(w => {
    const core = w.replace(/[^A-Za-z']/g, '');
    return core.length > 3 ? w.slice(0, 3) + '…' : w;
  }).join(' ');
}
/* 当前句「你的」：L1 用排序结果拼句，其余用已提交 + 当前词 */
function examTransYourText(step){
  const picks = (examTransRun.orderPicks || [])[step] || [];
  const words = examTransRefTokens(step);
  const text = examTransFullInput(step);
  if(examTransRun.level === 1){
    if(picks.length) return picks.map(k => words[k]).filter(Boolean).join(' ');
    return text;
  }
  if(String(text || '').trim()) return text;
  return picks.map(k => words[k]).filter(Boolean).join(' ');
}
function examTransCanCheck(step){
  if((examTransRun.checked || [])[step]) return true;
  if(examTransRun.level === 1){
    const words = examTransRefTokens(step);
    return words.length > 0 && ((examTransRun.orderPicks || [])[step] || []).length >= words.length;
  }
  return String(examTransFullInput(step) || '').trim().length > 0;
}
/* 整段覆盖率：回放页与结算共用 */
function examTransOverallPct(){
  const t = examTrans(examTransRun.id);
  if(!t) return 0;
  const full = (examTransRun.parts || [])
    .map((_, i) => String(examTransYourText(i) || '').trim())
    .filter(Boolean)
    .join(' ');
  return trCoverage(t.en, full).pct;
}

/* ---------------- 提交 / 撤销 ---------------- */
function examTransCommitWords(words){
  const step = examTransRun.idx;
  let val = String((examTransRun.inputs || [])[step] || '');
  let added = 0;
  (words || []).forEach(w => {
    const word = String(w || '').trim();
    if(!word) return;
    if(val && !/\s$/.test(val)) val += ' ';
    val += word + ' ';
    added++;
  });
  if(!added) return;
  examTransRun.inputs[step] = val;
  examTransRun.currentWord[step] = '';
  examTransRun.lastCommitPos = val.trim().split(/\s+/).filter(Boolean).length - 1;
  examTransRun.freshDone = false;
  clearTimeout(examTransFreshTimer);
  examTransFreshTimer = setTimeout(() => { examTransRun.lastCommitPos = -1; }, 600);
}

/* 自动提交：当前词与参考词完全一致，300ms 无新输入才提交 */
function examTransScheduleAutoCommit(word){
  clearTimeout(examTransAutoTimer);
  if(!word) return;
  const step = examTransRun.idx;
  if((examTransRun.checked || [])[step]) return;
  const refs = examTransRefTokens(step);
  const doneN = String((examTransRun.inputs || [])[step] || '').split(/\s+/).filter(Boolean).length;
  const refWord = refs[doneN] || '';
  if(!refWord || !examTransExact(word, refWord)) return;
  examTransAutoTimer = setTimeout(() => {
    if(examTransRun.idx !== step) return;
    if((examTransRun.checked || [])[step]) return;
    const ta = document.querySelector('#view-exam .ex-tr-ta');
    if(!ta || ta.value !== word) return;
    examTransCommitWords([word]);
    ta.value = '';
    examTransRun.currentWord[step] = '';
    examTransSave();
    examTransPaintLocal();
  }, 300);
}

/* ---------------- 局部更新 ---------------- */
/* 未聚焦时显示普通文本；已提交词按是否对上参考词分绿底 / 红底删除线 */
function examTransStaticPaint(){
  const el = document.querySelector('#view-exam .ex-tr-car-static');
  if(!el) return;
  const step = examTransRun.idx;
  const ins = String((examTransRun.inputs || [])[step] || '');
  const cur = String((examTransRun.currentWord || [])[step] || '');
  if(!ins.trim() && !cur){
    el.textContent = '点击开始输入';
    el.classList.add('placeholder');
    return;
  }
  el.classList.remove('placeholder');
  const refs = examTransRefTokens(step);
  const words = ins.split(/\s+/).filter(Boolean);
  const fresh = examTransRun.lastCommitPos >= 0 && !examTransRun.freshDone;
  let html = words.map((w, k) => {
    const ok = examTransExact(w, refs[k] || '');
    return '<span class="ex-tr-tk ' + (ok ? 'ok' : 'bad') +
      (fresh && k === examTransRun.lastCommitPos ? ' fresh' : '') + '">' + esc(w) + '</span>';
  }).join(' ');
  if(cur) html += (html ? ' ' : '') + '<span class="ex-tr-tk cur">' + esc(cur) + '</span>';
  el.innerHTML = html;
}
/* 聚焦时：已提交词缩成左侧小 slot，当前词放大逐字母比对 */
function renderTyping(){
  const box = document.querySelector('#view-exam .ex-tr-car');
  if(!box) return;
  const step = examTransRun.idx;
  const ins = String((examTransRun.inputs || [])[step] || '');
  const cur = String((examTransRun.currentWord || [])[step] || '');
  const refs = examTransRefTokens(step);
  const done = ins.split(/\s+/).filter(Boolean);
  const fresh = examTransRun.lastCommitPos >= 0 && !examTransRun.freshDone;
  /* 已提交的词单独占上面一行：可换行、全都看得见，也不再把光标一路往右推 */
  const doneHtml = done.map((w, k) =>
    '<span class="ex-tr-slot done' + (fresh && k === examTransRun.lastCommitPos ? ' fresh' : '') + '">' +
      esc(w) + '</span>').join('');
  const doneBox = document.querySelector('#view-exam .ex-tr-done');
  if(doneBox) doneBox.innerHTML = doneHtml;
  const ref = refs[done.length] || '';
  let letters = '';
  for(let k = 0; k < cur.length; k++){
    const ok = cur[k].toLowerCase() === (ref[k] || '').toLowerCase();
    letters += '<span class="ex-tr-ltr' + (ok ? '' : ' bad') + '">' + esc(cur[k]) + '</span>';
  }
  /* 输入行里只留正在拼的这个词，长度再怎么变都停在框的正中 */
  box.innerHTML = '<span class="ex-tr-slot current">' + letters + '<i class="ex-tr-car-caret"></i></span>';
  examTransStaticPaint();
  examTransRun.freshDone = true;
  /* 同步摆一次，保证每敲一个字母整行都在框内；下一帧再校正一次布局 */
  examTransScrollCurrent();
  examTransClearRefresh();
  if(window.requestAnimationFrame) window.requestAnimationFrame(examTransScrollCurrent);
}
/* 当前词右端固定在框中线上；超过半框宽就等比缩小，保证左端不越界 */
function examTransScrollCurrent(){
  const view = document.querySelector('#view-exam .ex-tr-car-view');
  if(!view) return;
  const car = view.querySelector('.ex-tr-car');
  if(!car) return;
  car.style.transform = '';
  const avail = view.clientWidth;
  const w = car.scrollWidth;
  if(!avail || !w) return;
  const limit = avail * .62;
  if(w <= limit) return;
  car.style.transform = 'scale(' + Math.max(.4, limit / w).toFixed(3) + ')';
}
/* 清空按钮：写过东西才露出来 */
function examTransClearRefresh(){
  const btn = document.querySelector('#view-exam [data-ex-tr-clear]');
  if(!btn) return;
  const step = examTransRun.idx;
  const ins = String((examTransRun.inputs || [])[step] || '').trim();
  const cur = String((examTransRun.currentWord || [])[step] || '').trim();
  btn.hidden = !(ins || cur);
}
/* 整句清空重来：已提交的词、正在拼的词、textarea 一起清掉 */
function examTransClearLine(){
  const step = examTransRun.idx;
  if((examTransRun.checked || [])[step]) return;
  (examTransRun.inputs || [])[step] = '';
  (examTransRun.currentWord || [])[step] = '';
  examTransRun.lastCommitPos = -1;
  examTransRun.freshDone = true;
  clearTimeout(examTransAutoTimer);
  clearTimeout(examTransFreshTimer);
  const ta = document.querySelector('#view-exam .ex-tr-ta');
  if(ta){
    ta.value = '';
    ta.focus();            /* 点按钮会把焦点抢走，这里交还给输入框，键盘不收起 */
    examTransFocus(ta);
  }
  examTransSave();
  examTransPaintLocal();
}
function examTransKbSync(){
  const vv = window.visualViewport;
  const kb = vv ? Math.max(0, window.innerHeight - vv.height) : 0;
  if(document.documentElement && document.documentElement.style){
    document.documentElement.style.setProperty('--kb', kb + 'px');
  }
  /* 键盘收起后可视宽度会变，整行内容按新宽度重新居中 */
  examTransScrollCurrent();
}
function examTransFocus(el){
  const box = el && el.closest ? el.closest('.ex-tr-carousel') : null;
  if(box) box.classList.add('focused');
  const step = examTransRun.idx;
  const cw = String((examTransRun.currentWord || [])[step] || '');
  if(el.value !== cw) el.value = cw;
  try{ el.setSelectionRange(cw.length, cw.length); }catch(e){}
  renderTyping();
  examTransKbSync();
  setTimeout(() => {
    if(el && el.scrollIntoView) el.scrollIntoView({ block:'center', behavior:'smooth' });
  }, 260);
}
function examTransBlur(el){
  const box = el && el.closest ? el.closest('.ex-tr-carousel') : null;
  if(box) box.classList.remove('focused');
  renderTyping();
  examTransKbSync();
}
/* 输入时只更新当前词 / 已完成区 / cue / 进度 / 按钮，不整页重绘 */
function examTransPaintLocal(){
  renderTyping();
  updateCues();
  updateLv2();
  updateFab();
}
function examTransInput(el){
  const step = examTransRun.idx;
  if((examTransRun.checked || [])[step]) return;
  const val = String(el.value || '');
  /* 输入空格 → 提交当前词 */
  if(/\s/.test(val)){
    const raw = val.replace(/\s+/g, ' ').trim();
    examTransRun.currentWord[step] = '';
    if(raw) examTransCommitWords(raw.split(' '));
    el.value = '';
    clearTimeout(examTransAutoTimer);
    examTransSave();
    examTransPaintLocal();
    return;
  }
  examTransRun.currentWord[step] = val;
  examTransSave();
  examTransPaintLocal();
  examTransScheduleAutoCommit(val);
}
/* textarea 为空时退格：撤销最后一个已提交词并回填 */
function examTransBackspace(e, el){
  const step = examTransRun.idx;
  if((examTransRun.checked || [])[step]) return;
  if(el.value) return;
  const words = String((examTransRun.inputs || [])[step] || '').trim().split(/\s+/).filter(Boolean);
  if(!words.length) return;
  const last = words.pop();
  examTransRun.inputs[step] = words.length ? words.join(' ') + ' ' : '';
  examTransRun.currentWord[step] = last;
  examTransRun.lastCommitPos = -1;
  clearTimeout(examTransAutoTimer);
  clearTimeout(examTransFreshTimer);
  if(e && e.preventDefault) e.preventDefault();
  el.value = last;
  try{ el.setSelectionRange(last.length, last.length); }catch(err){}
  examTransSave();
  examTransPaintLocal();
}

/* ---------------- 词块 / 进度 / 提示 / 按钮 ---------------- */
function updateCues(){
  const step = examTransRun.idx;
  const level = examTransRun.level;
  if((examTransRun.checked || [])[step]) return;
  if(level !== 2 && level !== 3) return;
  const chips = document.querySelectorAll('#view-exam [data-ex-tr-cue]');
  if(!chips.length) return;
  const ranges = examTransCueRanges(step);
  const prog = examTransWordProgress(step);
  chips.forEach(chip => {
    const k = Number(chip.dataset.exTrCue);
    const range = ranges[k];
    const done = !!range && prog.match >= range.end;
    if(done) chip.classList.add('done');
    else chip.classList.remove('done');
  });
}
function examTransProgressPaint(){
  if(examTransRun.level !== 2) return;
  const prog = examTransWordProgress(examTransRun.idx);
  const bar = document.querySelector('#view-exam .ex-tr-prog-bar > i');
  if(bar) bar.style.width = (prog.total ? (prog.match / prog.total * 100).toFixed(1) : '0') + '%';
  const num = document.querySelector('#view-exam .ex-tr-prog-n');
  if(num) num.textContent = prog.match + ' / ' + prog.total + ' 词';
}
/* L2 的进度条与下一个词提示 */
function updateLv2(){
  examTransProgressPaint();
  examTransHintPaint();
}
function examTransHintPaint(){
  const box = document.querySelector('#view-exam .ex-tr-hint');
  if(!box) return;
  if(examTransRun.level !== 2 || (examTransRun.checked || [])[examTransRun.idx]){
    box.style.display = 'none';
    return;
  }
  const h = examTransNextHint(examTransRun.idx);
  box.classList.toggle('ex-tr-hint-ok', !!h.done);
  if(h.done){
    box.style.display = '';
    box.innerHTML = '整句已写完，点检查';
  } else if(h.letter){
    box.style.display = '';
    box.innerHTML = '<span class="ex-tr-hint-k">下一个词</span>' +
      '<span class="ex-tr-hint-c">' + esc(h.letter) + '<i>…</i></span>';
  } else {
    box.style.display = 'none';
    box.innerHTML = '';
  }
}
/* 检查按钮与右下角胶囊共用文案与禁用态 */
function updateFab(){
  const step = examTransRun.idx;
  const n = (examTransRun.parts || []).length;
  const checked = !!(examTransRun.checked || [])[step];
  const label = checked ? (step + 1 >= n ? '回放' : '下一句') : '检查';
  const disabled = !checked && !examTransCanCheck(step);
  const fab = document.querySelector('#view-exam .ex-fab');
  if(fab){
    fab.disabled = disabled;
    const lab = fab.querySelector('.ex-fab-label');
    if(lab) lab.textContent = label;
    const arw = fab.querySelector('.ex-fab-arw');
    if(arw) arw.textContent = checked ? '→' : '✓';
  }
}

/* ---------------- 排序档（L1） ---------------- */
/* Fisher-Yates；本次进入只洗一次，且保证不等于原序 */
function examTransShuffle(step){
  if(!examTransRun.shuffled) examTransRun.shuffled = [];
  const cached = examTransRun.shuffled[step];
  if(Array.isArray(cached) && cached.length) return cached;
  const idx = examTransRefTokens(step).map((_, k) => k);
  for(let k = idx.length - 1; k > 0; k--){
    const j = Math.floor(Math.random() * (k + 1));
    const tmp = idx[k]; idx[k] = idx[j]; idx[j] = tmp;
  }
  if(idx.length > 1 && idx.every((v, k) => v === k)) idx.reverse();
  examTransRun.shuffled[step] = idx;
  return idx;
}
/* 5 秒不动就点亮下一个正确词块；每次重绘 / 点选 / 切档都重置 */
function examTransHintTick(){
  clearTimeout(examTransHintTimer);
  const step = examTransRun.idx;
  if(examTransRun.level !== 1 || (examTransRun.checked || [])[step] || examTransRun.phase !== 'write') return;
  const words = examTransRefTokens(step);
  const picks = (examTransRun.orderPicks || [])[step] || [];
  if(!words.length || picks.length >= words.length) return;
  examTransHintTimer = setTimeout(() => {
    if(examTransRun.idx !== step) return;
    if(examTransRun.level !== 1 || (examTransRun.checked || [])[step]) return;
    const next = ((examTransRun.orderPicks || [])[step] || []).length;
    const want = words[next];
    /* 要的这个词有多个副本时，全都点亮，不逼你猜是哪一个 */
    document.querySelectorAll('#view-exam .ex-tr-sort [data-ex-sort]').forEach(el => {
      const k = Number(el.dataset.exSort);
      if(!el.disabled && examTransExact(words[k], want)) el.classList.add('hint');
    });
  }, 5000);
}
function examTransPlayPickAnim(){
  const lp = examTransRun.lastPick;
  if(!lp) return;
  if(Date.now() - lp.at > 700){ examTransRun.lastPick = null; return; }
  examTransRun.lastPick = null;
  const chip = document.querySelector('#view-exam .ex-tr-answer [data-ex-unsort="' + lp.pos + '"]');
  if(!chip) return;
  chip.classList.add(lp.ok ? 'just-ok' : 'just-bad');
  setTimeout(() => chip.classList.remove('just-ok', 'just-bad'), 420);
}
function examTransPick(k){
  const step = examTransRun.idx;
  if((examTransRun.checked || [])[step]) return;
  const words = examTransRefTokens(step);
  if(!(k >= 0 && k < words.length)) return;
  const picks = examTransRun.orderPicks[step] || (examTransRun.orderPicks[step] = []);
  if(picks.indexOf(k) >= 0) return;
  const pos = picks.length;
  /* 重复词（the / of / is）按词面判对错，谁先点都算对，不强制点某一个副本 */
  const ok = examTransExact(words[k], words[pos]);
  /* 连续选错的次数：用来决定要不要把正确词块直接亮出来 */
  examTransRun.sortMiss = examTransRun.sortMiss || [];
  examTransRun.sortMiss[step] = ok ? 0 : (examTransRun.sortMiss[step] || 0) + 1;
  picks.push(k);
  examTransRun.lastPick = { pos:pos, ok:ok, at:Date.now() };
  sfxPlay(ok ? 'pick' : 'nudge');
  examTransSave();
  renderExamTrans();
}
function examTransUnpick(pos){
  const step = examTransRun.idx;
  if((examTransRun.checked || [])[step]) return;
  const picks = (examTransRun.orderPicks || [])[step] || [];
  if(!(pos >= 0 && pos < picks.length)) return;
  picks.splice(pos, 1);
  examTransRun.lastPick = null;
  examTransSave();
  renderExamTrans();
}

/* ---------------- 一轮的开合 ---------------- */
function examStartTrans(id, restart){
  const t = examTrans(id);
  if(!t) return;
  examEnterRun();
  const seg = EXAM_TRANS_SEG.find(x => x.id === id);
  let parts, refs, cues;
  if(seg){
    /* 有句级数据：中文、英文参考、词块逐句一一对应 */
    parts = seg.items.map(x => x.zh);
    refs = seg.items.map(x => x.en || '');
    cues = seg.items.map(x => x.cues || []);
  } else {
    parts = examTransChunks(t.zh);
    refs = parts.map(() => '');
    cues = parts.map(() => []);
  }
  const n = parts.length;
  const s = restart ? null : examTransRestore(id, n);

  examTransRun.id = id;
  examTransRun.parts = parts;
  examTransRun.refs = refs;
  examTransRun.cues = cues;
  examTransRun.level = s ? s.level : examTransLevel();
  examTransRun.idx = s ? s.idx : 0;
  examTransRun.phase = s ? s.phase : 'write';
  examTransRun.inputs = s ? s.inputs : new Array(n).fill('');
  examTransRun.currentWord = s ? s.currentWord : new Array(n).fill('');
  examTransRun.checked = s ? s.checked : new Array(n).fill(false);
  examTransRun.covers = s ? s.covers : new Array(n).fill(0);
  examTransRun.missed = s ? s.missed : new Array(n).fill(null).map(() => []);
  examTransRun.orderPicks = s ? s.orderPicks : new Array(n).fill(null).map(() => []);
  examTransRun.sortMiss = new Array(n).fill(0);
  examTransRun.shuffled = s ? s.shuffled : new Array(n).fill(null);
  examTransRun.expanded = new Array(n).fill(false);
  examTransRun.pct = 0;
  examTransRun.lastCommitPos = -1;
  examTransRun.lastPick = null;
  clearTimeout(examTransAutoTimer);
  clearTimeout(examTransFreshTimer);
  clearTimeout(examTransHintTimer);

  examTransSave();
  renderExamTrans();
}
/* 切换记忆等级：保留已写内容，只撤销当前句判分 */
/* 换档时滑块要「滑」过去：换档会整块重绘，新节点已经在终点，
   所以先无过渡地摆回上一档，再放开过渡滑到新档，才有惯性而不是瞬移 */
function examTransPillGeom(box, i){
  const b = box.querySelectorAll('.ex-tr-lvb')[i];
  return b ? {x: b.offsetLeft, w: b.offsetWidth} : null;
}
function examTransPillPlace(pill, g, anim){
  if(!anim) pill.classList.add('no-anim');
  pill.style.width = g.w + 'px';
  pill.style.transform = 'translateX(' + g.x + 'px)';
  if(!anim){ void pill.offsetWidth; pill.classList.remove('no-anim'); }
}
/* 直接对齐当前档位（首次渲染、旋转屏幕时用，不要动画） */
function examTransPillSync(){
  const box = document.querySelector('#view-exam .ex-tr-lv');
  if(!box) return;
  const pill = box.querySelector('.ex-tr-lv-pill');
  const g = examTransPillGeom(box, Math.max(0, (examTransRun.level || 1) - 1));
  if(pill && g) examTransPillPlace(pill, g, false);
}
function examTransPillSlide(fromLv){
  if(!fromLv || fromLv === examTransRun.level) return;
  const box = document.querySelector('#view-exam .ex-tr-lv');
  if(!box) return;
  const pill = box.querySelector('.ex-tr-lv-pill');
  const to = examTransPillGeom(box, Math.max(0, (examTransRun.level || 1) - 1));
  const from = examTransPillGeom(box, Math.max(0, fromLv - 1));
  if(!pill || !to || !from) return;
  examTransPillPlace(pill, from, false);   /* 先落回上一档 */
  examTransPillPlace(pill, to, true);      /* 再带过渡滑过去 */
}
function examTransSetLevel(lv){
  lv = Number(lv);
  if(lv !== 1 && lv !== 2 && lv !== 3 && lv !== 4) return;
  if(examTransRun.level === lv) return;
  const prevLv = examTransRun.level;
  const step = examTransRun.idx;
  examTransRun.level = lv;
  examTransRun.checked[step] = false;
  examTransRun.covers[step] = 0;
  examTransRun.missed[step] = [];
  if(lv === 1){
    examTransRun.orderPicks[step] = [];
    examTransRun.sortMiss[step] = 0;
    examTransRun.shuffled[step] = null;
  }
  examTransRun.lastCommitPos = -1;
  examTransRun.lastPick = null;
  clearTimeout(examTransAutoTimer);
  examTransSave();
  renderExamTrans();
  examTransPillSlide(prevLv);
  /* 已写过内容时把光标接回末尾，切档后可以继续写 */
  if(lv >= 2 && String(examTransFullInput(step) || '').trim()){
    const ta = document.querySelector('#view-exam .ex-tr-ta');
    if(ta) examTransFocus(ta);
  }
}
/* 重写这句：撤销判分，内容保留 */
function examTransRewrite(step){
  const i = typeof step === 'number' ? step : examTransRun.idx;
  if(!(i >= 0 && i < (examTransRun.parts || []).length)) return;
  examTransRun.checked[i] = false;
  examTransRun.covers[i] = 0;
  examTransRun.missed[i] = [];
  examTransRun.lastCommitPos = -1;
  examTransSave();
  renderExamTrans();
}
/* 单句检查：L1 看排序正确率，L2–L4 看覆盖率（已提交 + 当前词） */
function examTransCheck(){
  const step = examTransRun.idx;
  if((examTransRun.checked || [])[step]) return;
  const t = examTrans(examTransRun.id);
  if(!t) return;
  let pct = 0;
  let missList = [];
  if(examTransRun.level === 1){
    const words = examTransRefTokens(step);
    const picks = (examTransRun.orderPicks || [])[step] || [];
    let right = 0;
    picks.forEach((k, pos) => { if(examTransExact(words[k], words[pos])) right++; });
    pct = words.length ? Math.round(right / words.length * 100) : 0;
  } else {
    if(String(examTransRun.currentWord[step] || '')){
      examTransCommitWords([examTransRun.currentWord[step]]);
    }
    examTransRun.lastCommitPos = -1;
    const ref = String((examTransRun.refs || [])[step] || '') || t.en;
    const cov = trCoverage(ref, examTransFullInput(step));
    pct = cov.pct;
    missList = cov.missed || [];
  }
  examTransRun.checked[step] = true;
  examTransRun.covers[step] = pct;
  examTransRun.missed[step] = missList.slice(0, 12);
  examTransSave();
  sfxPlay(pct >= 60 ? 'ok' : 'rate2');
  renderExamTrans();
}
/* 检查 / 下一句 / 回放：检查按钮与 .ex-fab 共用 */
function examTransPrimary(){
  const step = examTransRun.idx;
  if((examTransRun.checked || [])[step]) examTransStepNext();
  else examTransCheck();
}
function examTransStepNext(){
  const step = examTransRun.idx;
  if(!(examTransRun.checked || [])[step]) return;
  if(step >= (examTransRun.parts || []).length - 1){ examTransReveal(); return; }
  examTransRun.idx = step + 1;
  examTransRun.lastCommitPos = -1;
  examTransRun.lastPick = null;
  clearTimeout(examTransAutoTimer);
  examTransSave();
  sfxPlay('tap');
  renderExamTrans();
}
function examTransStepPrev(){
  if(examTransRun.idx <= 0) return;
  examTransRun.idx -= 1;
  examTransRun.lastCommitPos = -1;
  examTransRun.lastPick = null;
  clearTimeout(examTransAutoTimer);
  examTransSave();
  sfxPlay('tap');
  renderExamTrans();
}
/* 点顶部刻度：跳到指定那一句单独练 */
function examTransJump(i){
  const n = (examTransRun.parts || []).length;
  if(!(i >= 0 && i < n) || i === examTransRun.idx) return;
  examTransRun.idx = i;
  examTransRun.lastCommitPos = -1;
  examTransRun.lastPick = null;
  clearTimeout(examTransAutoTimer);
  examTransSave();
  renderExamTrans();
  sfxPlay('pick');
}

/* ---------------- 页面片段 ---------------- */
function examTransChips(words){
  if(!words || !words.length) return '';
  return '<span class="ex-tr-miss-k">没写到的关键词</span>' +
    '<div class="ex-tr-chips">' + words.map(w => '<span class="ex-tr-chip">' + esc(w) + '</span>').join('') + '</div>';
}
/* 顶部刻度：已检查的是实色，当前格是半透明，没到的是发丝线；点任意一格直接练那一句 */
function examTransTicks(){
  const n = (examTransRun.parts || []).length;
  const step = examTransRun.idx;
  let out = '<div class="ex-tr-ticks">';
  for(let i = 0; i < n; i++){
    const cls = (((examTransRun.checked || [])[i] ? 'done' : '') + (i === step ? ' cur' : '')).trim();
    out += '<i class="' + cls + '" data-ex-tr-tick="' + i + '" title="练第 ' + (i + 1) + ' 句"></i>';
  }
  return out + '</div>';
}
/* 四档记忆等级：排序 / 全提示 / 首字母 / 回忆 */
function examTransLevelBar(level){
  const labels = ['排序', '全提示', '首字母', '回忆'];
  return '<div class="ex-tr-lv">' +
    '<span class="ex-tr-lv-pill" aria-hidden="true"></span>' +
    labels.map((lab, k) => {
    const lv = k + 1;
    return '<button class="ex-tr-lvb' + (level === lv ? ' on' : '') + '" type="button" data-ex-lv="' + lv + '">' + lab + '</button>';
  }).join('') + '</div>';
}
/* L2 完整词块；L3 每个词前 3 字母 + 省略号；L1 / L4 不给 */
function examTransCuesHtml(step, level){
  const cues = (examTransRun.cues || [])[step] || [];
  if(!cues.length || level === 1 || level === 4) return '';
  const ranges = examTransCueRanges(step);
  const prog = examTransWordProgress(step);
  return '<div class="ex-tr-cues">' + cues.map((cue, k) => {
    const text = level === 3 ? examTransPartialCue(cue) : String(cue || '');
    const done = !!ranges[k] && prog.match >= ranges[k].end;
    return '<span class="ex-tr-cue' + (level === 3 ? ' partial' : '') + (done ? ' done' : '') +
      '" data-ex-tr-cue="' + k + '">' + esc(text) + '</span>';
  }).join('') + '</div>';
}
/* L1：池子按打乱顺序固定摆好，选走的只隐身不挪位 */
function examTransSortHtml(step){
  const words = examTransRefTokens(step);
  const shuf = examTransShuffle(step);
  const picks = (examTransRun.orderPicks || [])[step] || [];
  const used = {};
  picks.forEach(k => { used[k] = 1; });
  /* 连续选错两次以上，直接把该填的词块点亮：先救已经填错的那一格，再提示下一格 */
  const miss = (examTransRun.sortMiss || [])[step] || 0;
  let wantAt = picks.length;
  for(let i = 0; i < picks.length; i++){
    if(!examTransExact(words[picks[i]], words[i])){ wantAt = i; break; }
  }
  const want = wantAt < words.length ? words[wantAt] : '';
  const reveal = miss >= 2 && !!want;
  const pool = shuf.map(k => {
    if(typeof words[k] !== 'string') return '';
    const on = !!used[k];
    const hint = reveal && !on && examTransExact(words[k], want) ? ' hint' : '';
    return '<button class="ex-tr-word' + (on ? ' used' : '') + hint + '" type="button" data-ex-sort="' + k + '"' +
      (on ? ' disabled' : '') + '>' + esc(words[k]) + '</button>';
  }).join('');
  const answer = picks.length ? picks.map((k, pos) => {
    /* 和选词时同一套判定：填到这一格的词面对了就算对 */
    const ok = examTransExact(words[k], words[pos]);
    return '<button class="ex-tr-word picked ' + (ok ? 'ok' : 'bad') + '" type="button" data-ex-unsort="' + pos + '">' +
      esc(words[k] || '') + '</button>';
  }).join('') : '<span class="ex-tr-empty">点击上面的词，按顺序排好</span>';
  return '<div class="ex-tr-sort">' +
      '<div class="ex-tr-pool">' +
        '<span class="ex-tr-sort-k">打乱的词 · 位置固定 · 5 秒不动会高亮下一个</span>' + pool +
      '</div>' +
      '<div class="ex-tr-answer">' +
        '<span class="ex-tr-sort-k">你的顺序 · 点词可撤回</span>' + answer +
      '</div>' +
    '</div>';
}
/* 单句内联反馈：大号覆盖率 + 你的 / 参考 + 漏词 */
function examTransFeedback(step){
  const pct = Math.max(0, Math.min(100, Number((examTransRun.covers || [])[step]) || 0));
  const ok = pct >= 60;
  let html = '<div class="ex-tr-fb">' +
      '<div class="ex-tr-fb-head">' +
        '<span class="ex-tr-fb-pct ' + (ok ? 'ok' : 'bad') + '">' + pct + '%</span>' +
        '<span class="ex-tr-fb-tag">' + (ok ? '表达基本到位' : '对照参考再读一遍') + '</span>' +
        '<button class="ex-tr-fb-rewrite" type="button" data-ex-rewrite>重写这句</button>' +
      '</div>' +
      '<div class="ex-tr-fb-line"><span class="k">你的</span><span class="v">' +
        esc(examTransYourText(step) || '（未写）') + '</span></div>' +
      '<div class="ex-tr-fb-line"><span class="k">参考</span><span class="v ref">' +
        esc((examTransRun.refs || [])[step] || '') + '</span></div>';
  if(examTransRun.level !== 1) html += examTransChips((examTransRun.missed || [])[step] || []);
  return html + '</div>';
}
function renderExamTrans(){
  const view = document.getElementById('view-exam');
  if(!view) return;
  view.classList.remove('exam-card-on');
  if(examTransRun.phase === 'replay'){ renderExamTransResult(); return; }
  const t = examTrans(examTransRun.id);
  if(!t){ renderExam(); return; }
  const parts = examTransRun.parts || [];
  const n = parts.length;
  if(!n){ renderExam(); return; }
  const step = Math.max(0, Math.min(examTransRun.idx, n - 1));
  examTransRun.idx = step;
  const level = examTransRun.level;
  const checked = !!examTransRun.checked[step];
  const last = step >= n - 1;

  let body = examTransTicks() +
    '<span class="ex-tr-stage">SENTENCE ' + ('0' + (step + 1)).slice(-2) +
      '<em>/ ' + ('0' + n).slice(-2) + '</em></span>' +
    '<p class="ex-tr-zh">' + esc(parts[step] || '') + '</p>' +
    examTransLevelBar(level);

  if(checked){
    /* 检查后锁定输入，只读展示你的答案与反馈 */
    body += '<div class="ex-tr-locked">' + esc(examTransYourText(step) || '（未写）') + '</div>' +
      examTransFeedback(step);
  } else if(level === 1){
    body += examTransSortHtml(step);
  } else {
    body += examTransCuesHtml(step, level);
    if(level === 2){
      body += '<div class="ex-tr-prog">' +
          '<span class="ex-tr-prog-bar"><i style="width:0%;"></i></span>' +
          '<span class="ex-tr-prog-n">0 / ' + examTransRefTokens(step).length + ' 词</span>' +
        '</div>' +
        '<div class="ex-tr-hint" style="display:none;"></div>';
    }
    body += '<div class="ex-tr-carousel">' +
        '<button class="ex-tr-clear" type="button" data-ex-tr-clear hidden>清空</button>' +
        '<div class="ex-tr-done"></div>' +
        '<div class="ex-tr-car-view">' +
          '<div class="ex-tr-car-static placeholder">点击开始输入</div>' +
          '<div class="ex-tr-car"></div>' +
        '</div>' +
        '<textarea class="ex-tr-ta" data-ex-tr-input spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" inputmode="text"></textarea>' +
      '</div>';
  }

  const label = checked ? (last ? '回放' : '下一句') : '检查';
  const disabled = !checked && !examTransCanCheck(step);
  /* 主操作与「上一句」收在同一个悬浮组里，同一套圆角与字重 */
  const acts = '<div class="ex-acts">' +
      (step > 0 ? '<button class="ex-act" type="button" data-ex-tr-prev>上一句</button>' : '') +
      '<button class="ex-fab" type="button" data-ex-check' + (disabled ? ' disabled' : '') +
        '><span class="ex-fab-label">' + label + '</span><span class="ex-fab-arw">' +
        (checked ? '→' : '✓') + '</span></button>' +
    '</div>';

  view.innerHTML = '<div class="ex-wrap ex-tr-page">' +
      '<div class="ex-bar">' +
        '<button class="ex-back" type="button" data-ex-back aria-label="返回题库" title="返回题库"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>' +
        '<span class="ex-bar-mid">Unit ' + t.unit + ' · 汉译英</span>' +
        '<span class="ex-bar-prog">' + (step + 1) + ' / ' + n + '</span>' +
      '</div>' +
      '<div>' + body + '</div>' +
      acts +
    '</div>';

  renderTyping();
  updateCues();
  updateLv2();
  updateFab();
  examTransPlayPickAnim();
  examTransHintTick();
  examTransKbSync();
  examTransPillSync();
}
function examTransReveal(){
  const t = examTrans(examTransRun.id);
  if(!t || examTransRun.phase === 'replay') return;
  const pct = examTransOverallPct();
  examTransRun.pct = pct;
  examTransRun.phase = 'replay';
  examTransSave();
  /* seen / right / best / last 只在这里更新一次 */
  const r = examTransRec(t.id);
  r.seen += 1;
  if(pct >= 60) r.right += 1;
  r.best = Math.max(r.best || 0, pct);
  r.last = pct;
  persist(EXAM_KEY, examState);
  sfxPlay(pct >= 60 ? 'goal' : 'rate1');   /* 收尾给一次亮音，分数不好也不打击 */
  renderExamTransResult();
}
function renderExamTransResult(){
  const view = document.getElementById('view-exam');
  if(!view) return;
  view.classList.remove('exam-card-on');
  const t = examTrans(examTransRun.id);
  if(!t){ renderExam(); return; }
  const parts = examTransRun.parts || [];
  const pct = Math.max(0, Math.min(100, Number(examTransRun.pct) || examTransOverallPct()));
  const ok = pct >= 60;
  const next = EXAM_TRANS.find(x => x.unit === t.unit + 1);
  const items = parts.map((zh, i) => {
    const c = Math.max(0, Math.min(100, Number((examTransRun.covers || [])[i]) || 0));
    return '<div class="ex-tr-rp-item" style="--d:' + (i * 90) + 'ms">' +
        '<div class="ex-tr-rp-no">' + ('0' + (i + 1)).slice(-2) + ' · 覆盖率 ' + c + '%</div>' +
        '<p class="ex-tr-rp-zh">' + esc(zh || '') + '</p>' +
        '<div class="ex-tr-rp-line"><span class="k">你的</span><span class="v">' +
          esc(examTransYourText(i) || '（未写）') + '</span></div>' +
        '<div class="ex-tr-rp-line"><span class="k">参考</span><span class="v ref">' +
          esc((examTransRun.refs || [])[i] || '') + '</span></div>' +
      '</div>';
  }).join('');
  view.innerHTML = '<div class="ex-wrap ex-tr-page replay">' +
      '<div>' +
        '<span class="ex-kicker">Unit ' + t.unit + ' · 汉译英 · 整段回放</span>' +
        '<div class="ex-tr-rp-head">' +
          '<p class="ex-tr-rp-pct">' + pct + '%</p>' +
          '<p class="ex-tr-rp-sub">' + (ok ? '主要表达都到位了，读一遍巩固' : '标红的句子建议重写一遍') + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="ex-tr-rp-list">' + items + '</div>' +
      '<div class="ex-foot">' +
        '<button class="ex-btn ghost" type="button" data-ex-trans-redo>再来一遍</button>' +
        (next ? '<button class="ex-btn ghost" type="button" data-ex-trans-next="' + esc(next.id) + '">下一单元</button>' : '') +
        '<button class="ex-btn" type="button" data-ex-back>返回题库</button>' +
      '</div>' +
    '</div>';
}

/* ---------------- 输入 / 键盘：整块只绑一次 ---------------- */
(function examTransBind(){
  const view = document.getElementById('view-exam');
  if(!view || typeof view.addEventListener !== 'function') return;
  const taOf = e => (e.target && e.target.closest) ? e.target.closest('.ex-tr-ta') : null;
  view.addEventListener('input', e => {
    const ta = taOf(e);
    if(ta) examTransInput(ta);
  });
  view.addEventListener('keydown', e => {
    const ta = taOf(e);
    if(!ta) return;
    if(e.key === 'Backspace' && !ta.value) examTransBackspace(e, ta);
  });
  view.addEventListener('focusin', e => {
    const ta = taOf(e);
    if(ta) examTransFocus(ta);
  });
  view.addEventListener('focusout', e => {
    const ta = taOf(e);
    if(ta) examTransBlur(ta);
  });
  /* L1 提示：点一下排序区就清掉高亮并重新计时 */
  view.addEventListener('pointerdown', e => {
    if(!e.target || !e.target.closest) return;
    if(e.target.closest('.ex-tr-sort')){
      document.querySelectorAll('#view-exam .ex-tr-word.hint').forEach(el => el.classList.remove('hint'));
      examTransHintTick();
      return;
    }
    /* 输入区横向滚动后 textarea 可能已滑出视野，点框内任意处都能接回键盘 */
    const car = e.target.closest('.ex-tr-carousel');
    if(car && !e.target.closest('.ex-tr-ta')){
      const ta = car.querySelector('.ex-tr-ta');
      if(ta) ta.focus();
    }
  });
  if(window.visualViewport){
    window.visualViewport.addEventListener('resize', examTransKbSync);
    window.visualViewport.addEventListener('scroll', examTransKbSync);
  }
  examTransKbSync();
})();

/* ---------------- 答题页 ---------------- */
function examRunStem(it, gid, cue){
  const g = examGroup(gid);
  const siblings = g ? g.items.filter(x => x.q === it.q) : [it];
  const blank = n => {
    const sub = siblings.find(x => x.b === n) || it;
    const a = examRun.answers[examKey(sub, gid)];
    const cls = 'ex-blank' + (n === it.b ? ' on' : '');
    if(a){
      /* 逐字拆成 <i>，让 CSS 能按 --d 依次写入；空格不包 <i>，否则会塌掉 */
      /* 答错时填正确答案，而不是自己选的那个，空格才是「该记住的形态」 */
      const shown = String((a.ok ? sub.o[a.pick] : sub.o[sub.a]) || '');
      const memo = memoFor(gid, it.q);
      const hl = memo ? examCueHlRange(memo, shown) : null;
      let k = 0;
      const chars = shown.split('').map((ch, idx) => {
        if(ch === ' ') return ' ';
        const on = hl && idx >= hl[0] && idx < hl[1];
        return '<i class="ex-ch' + (on ? ' ex-ch-hl' : '') + '" style="--d:' + (k++ * 40) + 'ms">' + esc(ch) + '</i>';
      }).join('');
      return '<span class="' + cls + ' ' + (a.ok ? 'right' : 'wrong') + ' writing">' + chars + '</span>';
    }
    return '<span class="' + cls + '"></span>';
  };
  /* 判分后才标：先给「读句子 → 看搭配落在哪」的时机 */
  const m = cue ? memoFor(gid, it.q) : null;
  return m ? examStemCue(it.s, m.cue, blank) : examBlankStem(it.s, blank);
}
function examOptsHtml(it, ans){
  const letters = ['A', 'B', 'C', 'D'];
  return it.o.map((txt, i) => {
    let cls = 'ex-opt';
    if(ans){
      /* 答错时正确答案用 lit 虚线点亮，和用户选的 wrong 区分开 */
      if(i === it.a) cls += ' right' + (ans.ok ? '' : ' lit');
      else if(i === ans.pick) cls += ' wrong';
      else cls += ' dim';
    }
    return '<button class="' + cls + '" type="button" data-ex-opt="' + i + '">' +
        '<span class="ex-l">' + letters[i] + '</span><span>' + esc(txt) + '</span></button>';
  }).join('');
}
/* ---------------- 翻面卡片：一屏一张，正面看题、背面看答案 ---------------- */
/* 卡片里的句子：show=true 时把这一空的正确答案写进空格（双空题两空都写） */
function examCardStem(it, gid, show){
  const g = examGroup(gid);
  const siblings = g ? g.items.filter(x => x.q === it.q) : [it];
  const memo = memoFor(gid, it.q);
  const blank = n => {
    if(!show) return '<span class="ex-blank"></span>';
    const sub = siblings.find(x => x.b === n) || it;
    const ans = String(sub.o[sub.a] || '');
    const hl = memo ? examCueHlRange(memo, ans) : null;
    let k = 0;
    const chars = ans.split('').map((ch, idx) => {
      if(ch === ' ') return ' ';
      const on = hl && idx >= hl[0] && idx < hl[1];
      return '<i class="ex-ch' + (on ? ' ex-ch-hl' : '') + '" style="--d:' + (k++ * 40) + 'ms">' + esc(ch) + '</i>';
    }).join('');
    return '<span class="ex-blank on right writing">' + chars + '</span>';
  };
  return memo ? examStemCue(it.s, memo.cue, blank) : examBlankStem(it.s, blank);
}

function renderExamCard(){
  const view = document.getElementById('view-exam');
  if(!view) return;
  /* 卡片模式让视图变成纵向弹性容器，卡片才和刷词卡一样撑满内容区 */
  view.classList.add('exam-card-on');
  const cur = examRun.items[examRun.idx];
  if(!cur){ renderExamCardDone(); return; }
  const it = cur.item;
  const g = examGroup(cur.gid);
  const blanks = g ? g.items.filter(x => x.q === it.q).length : 1;
  const where = g ? 'UNIT ' + g.unit + ' · ' + (g.kind === 'word' ? 'Words' : 'Expressions') : '期末填空';
  const meta = '第 ' + it.q + ' 题' + (blanks > 1 ? ' · 空 ' + it.b + '/' + blanks : '');
  const last = examRun.idx >= examRun.items.length - 1;
  const flipped = !!examRun.flipped;
  const memo = examMemoLine(cur.gid, it.q);
  /* 每个 Unit 一种强调色，卡片押边、芯片、实心按钮都跟着它 */
  const accent = ['var(--rose)', 'var(--amber)', 'var(--moss)', 'var(--ac)'][(g ? g.unit : 1) - 1] || 'var(--ac)';

  /* 正反两面各渲染一套头和动作条：翻面只切类名不重绘，所以文案按面写死 */
  const head = back => '<div class="card-head">' +
      '<span class="root-tag"><i class="dot"></i>' + esc(where) + '</span>' +
      '<span class="mst-tag">' + esc(meta) + '</span>' +
      '<span class="mini-card">' + (back ? '翻回' : '翻面') + ' ›</span>' +
    '</div>';
  const acts = back => '<div class="actions">' +
      '<button class="rate r0" type="button" data-ex-cardbtn data-act="prev"' +
        (examRun.idx <= 0 ? ' disabled' : '') + '>上一张</button>' +
      '<button class="rate r1" type="button" data-ex-cardbtn data-act="flip">' +
        (back ? '翻回' : '看答案') + '</button>' +
      '<button class="rate r2" type="button" data-ex-cardbtn data-act="next">' +
        (last ? '完成' : '下一张') + '</button>' +
    '</div>';

  view.innerHTML = '<div class="ex-wrap ex-run ex-cardrun' + (flipped ? ' is-flipped' : '') + '" style="--ca:' + accent + '">' +
      '<div class="ex-bar">' +
        '<button class="ex-back" type="button" data-ex-back aria-label="返回题库" title="返回题库"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>' +
        '<span class="ex-bar-mid">' + esc(examRun.title) + '</span>' +
        '<span class="ex-bar-prog">第 <b>' + (examRun.idx + 1) + '</b> / <b>' + examRun.items.length + '</b> 张</span>' +
      '</div>' +
      '<div class="ex-card" data-ex-card role="button" tabindex="0" aria-label="点一下翻面">' +
        '<div class="ex-face ex-face-front">' +
          head(false) +
          '<div class="card-main">' +
            '<p class="gloss ex-sent">' + examCardStem(it, cur.gid, false) + '</p>' +
            (g && g.ref ? '<p class="morph"><b>出处</b>' + esc(g.ref) + '</p>' : '') +
          '</div>' +
          acts(false) +
        '</div>' +
        '<div class="ex-face ex-face-back">' +
          head(true) +
          '<div class="card-main">' +
            '<p class="gloss ex-sent">' + examCardStem(it, cur.gid, true) + '</p>' +
            (it.n ? '<p class="scene"><b>考点</b> ' + esc(it.n) + '</p>' : '') +
            memo +
          '</div>' +
          acts(true) +
        '</div>' +
      '</div>' +
    '</div>';
}

/* 翻面只改类名、不重绘，卡片才有真的转过去的过程 */
function examCardFlip(){
  if(!examRun.card) return;
  examRun.flipped = !examRun.flipped;
  const wrap = document.querySelector('#view-exam .ex-cardrun');
  if(wrap) wrap.classList.toggle('is-flipped', examRun.flipped);
  sfxPlay('flip');
}

function examCardNext(){
  examRun.idx++;
  examRun.flipped = false;
  if(examRun.idx >= examRun.items.length){ renderExamCardDone(); return; }
  renderExamCard();
}

function examCardPrev(){
  if(examRun.idx <= 0) return;
  examRun.idx--;
  examRun.flipped = false;
  renderExamCard();
}

/* 卡片走完：这一轮不判分，只报看了多少张 */
function renderExamCardDone(){
  const view = document.getElementById('view-exam');
  if(!view) return;
  view.classList.remove('exam-card-on');
  view.innerHTML = '<div class="ex-wrap ex-res">' +
      '<div class="ex-res-hero">' +
        '<span class="ex-kicker">' + esc(examRun.title) + ' · 翻卡完成</span>' +
        '<p class="ex-res-num"><b>' + examRun.items.length + '</b> 张</p>' +
        '<p class="ex-res-sub">看完一遍，想验一验就去做题</p>' +
      '</div>' +
      '<div class="ex-foot">' +
        '<button class="ex-btn ghost" type="button" data-ex-cardagain>再翻一遍</button>' +
        '<button class="ex-btn" type="button" data-ex-back>返回题库</button>' +
      '</div>' +
    '</div>';
}

/* ---------------- 期末填空借刷词页那张卡：只换卡里的内容 ---------------- */
/* 把当前这套题和看到第几张存下来，下次进来接着看，不用每次从第 1 张重来 */
const EXAM_DECK_KEY = 'wc_exam_deck_v1';
function examDeckForget(){ try{ localStorage.removeItem(EXAM_DECK_KEY); }catch(e){} }
function examDeckSave(){
  if(!deckExam) return;
  if(examRun.idx >= examRun.items.length){ examDeckForget(); return; }
  persist(EXAM_DECK_KEY, {
    keys: examRun.items.map(x => examKey(x.item, x.gid)),
    idx: examRun.idx
  });
}
function examDeckSaved(){
  const raw = loadJSON(EXAM_DECK_KEY, null);
  if(!raw || !Array.isArray(raw.keys) || !raw.keys.length) return null;
  const map = {};
  EXAM_GROUPS.forEach(g => g.items.forEach(it => { map[examKey(it, g.id)] = { gid:g.id, item:it }; }));
  const items = raw.keys.map(k => map[k]).filter(Boolean);
  if(items.length !== raw.keys.length) return null;
  const idx = Math.max(0, Math.min(Number(raw.idx) || 0, items.length - 1));
  return { items, idx };
}
/* 从球阵进来：不切页、不开新视图，直接把题目渲染进 #cardStack */
function examDeckBegin(){
  const saved = examDeckSaved();
  examRun.mode = 'mix';
  examRun.gid = '';
  examRun.title = '全部混合';
  examRun.items = saved ? saved.items : examMixItems();
  examRun.groupPool = examRun.items.slice();
  examRun.combo = 0;
  examRun.idx = saved ? saved.idx : 0;
  examRun.right = 0;
  examRun.wrong = [];
  examRun.answers = {};
  examRun.wrongTries = {};
  examRun.card = true;
  examRun.flipped = false;
  deckExam = true;
  sfxPlay('pick');
  renderDeckShell();
  if(saved && saved.idx > 0) toast('接着上次 · 第 ' + (saved.idx + 1) + ' 张');
}

function examDeckRestart(){ examDeckForget(); examDeckBegin(); }

/* 小卡里的题面摘要：去掉标签，把空格压成一个 */
function examDeckMiniText(){
  const cur = examRun.items[examRun.idx];
  if(!cur) return '翻卡完成';
  return examCardStem(cur.item, cur.gid, false)
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/* 退出翻卡：恢复原来的刷词队列和工具按钮 */
function exitExamDeck(){
  if(!deckExam) return;
  deckExam = false;
  examRun.card = false;
  /* 进入时把面板那条历史就地改成了翻卡态，退出时同样就地作废，不压后退 */
  if(history.state && history.state.deckExam) history.replaceState({}, '');
  renderDeckShell();
}

function examDeckRender(){
  const host = document.getElementById('cardStack');
  if(!host) return;
  const cur = examRun.items[examRun.idx];
  const posEl = document.getElementById('deckPos');
  if(posEl) posEl.textContent = cur ? examRun.idx + 1 : examRun.items.length;
  if(!cur){ examDeckDone(); return; }

  const it = cur.item;
  const g = examGroup(cur.gid);
  const sibs = g ? g.items.filter(x => x.q === it.q) : [it];
  const answers = sibs.map(x => x.o[x.a]).join(' / ');
  const where = g ? 'UNIT ' + g.unit + ' · ' + (g.kind === 'word' ? 'Words' : 'Expressions') : '期末填空';
  const no = '第 ' + it.q + ' 题' + (sibs.length > 1 ? ' · 空 ' + it.b + '/' + sibs.length : '');
  const memo = examMemoLine(cur.gid, it.q);
  const zh = examSentZh(cur.gid, it.q);
  /* 整套题卡只走黑白灰：纸底和普通词卡一样是白的，只留墨字与灰线，不掺色相 */
  const deckTint = '--rc:#8A8A86;--mp:#FFFFFF;--mi:#2B2B2B;--ma:#8A8A86;--ctint:4%';
  /* 正面就是四选一：选项顺序照题库，点一下判对错再自动翻到解析 */
  const opts = '<div class="ex-opts ex-deck-opts">' +
    (it.o || []).map((txt, i) =>
      '<button class="ex-opt" type="button" data-ex-deck-opt="' + i + '">' +
        '<span class="ex-l">' + 'ABCD'[i] + '</span><span>' + esc(txt) + '</span>' +
      '</button>').join('') +
    '</div>';

  host.innerHTML =
    '<div class="swipe-card in deck-exam" style="' + deckTint + '">' +
      '<div class="dir-hint" aria-hidden="true"></div>' +
      '<div class="flip-inner">' +
        /* 正面：题面 + 四个选项，答案不露 */
        '<div class="face front">' +
          '<div class="card-head rv1">' +
            '<span class="root-tag"><i class="dot"></i>' + esc(where) + '</span>' +
            '<span class="mst-tag">' + esc(no) + '</span>' +
            '<span class="mini-card">答案 ›</span>' +
          '</div>' +
          '<div class="card-main">' +
            '<p class="gloss ex-deck-sent">' + examCardStem(it, cur.gid, false) + '</p>' +
            '<div class="meta"><span class="ipa">' + sibs.length + ' 空</span>' +
              (g ? '<span class="pos">' + esc(g.ref) + '</span>' : '') + '</div>' +
            opts +
          '</div>' +
        '</div>' +
        /* 背面：答案落进原句，接考点与搭配 */
        '<div class="face back">' +
          '<div class="back-band"></div>' +
          '<div class="back-inner">' +
            '<div class="back-head">' +
              '<div class="back-word"><span class="back-word-txt ex-deck-ans">' + esc(answers) + '</span>' +
                '<span class="back-ipa">答案</span></div>' +
              '<span class="mini-card back-link">翻回 ›</span>' +
            '</div>' +
            '<div class="back-body">' +
              '<p class="back-gloss ex-deck-sent">' + examCardStem(it, cur.gid, true) + '</p>' +
              (zh ? '<p class="back-zh">' + esc(zh) + '</p>' : '') +
              (it.n ? '<div class="back-block"><h4>考点</h4><p class="back-ex">' + esc(it.n) + '</p></div>' : '') +
              (memo ? '<div class="back-block">' + memo + '</div>' : '') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
}

/* 刷词页的滑动/按钮都走 advance()，这里按方向翻译成翻卡动作 */
function examDeckAdvance(level, dir){
  if(dir === 'up' || dir === 'down' || level === 1){ examDeckFlip(); return; }
  if(dir === 'left' || (!dir && level === 2)) examDeckNext();
  else examDeckPrev();
}
function examDeckFlip(){
  const card = document.querySelector('#cardStack .swipe-card');
  if(!card) return;
  if(card.classList.contains('flipped')){
    /* 先播翻回正面的动画，再原地清掉上次判题的痕迹，这样不用重绘、不闪 */
    card.classList.remove('flipped');
    const box = card.querySelector('.ex-deck-opts');
    if(box){
      box.removeAttribute('data-done');
      box.querySelectorAll('[data-ex-deck-opt]').forEach(b => b.classList.remove('right', 'wrong', 'dim'));
    }
    sfxPlay('flip');
    return;
  }
  card.classList.add('flipped');
  sfxPlay('flip');
}
/* 正面点选项：判对错；错第二次才把正确项亮出来，并停在正面让你看清楚 */
function examDeckAnswer(i, btn){
  if(!deckExam || examRun.idx >= examRun.items.length) return;
  const box = btn.closest('.ex-deck-opts');
  if(!box || box.dataset.done === '1') return;
  const cur = examRun.items[examRun.idx];
  const right = i === cur.item.a;
  box.dataset.done = '1';
  let tries = 0;
  if(!right){
    examRun.wrongTries = examRun.wrongTries || {};
    const k = examKey(cur.item, cur.gid);
    tries = (examRun.wrongTries[k] || 0) + 1;
    examRun.wrongTries[k] = tries;
  }
  Array.from(box.querySelectorAll('[data-ex-deck-opt]')).forEach(b => {
    const bi = Number(b.dataset.exDeckOpt);
    if(bi === cur.item.a){
      if(right || tries >= 2) b.classList.add('right');
      else b.classList.add('dim');
    }
    else if(bi === i) b.classList.add('wrong');
    else b.classList.add('dim');
  });
  sfxPlay(right ? 'ok' : 'bad');
  const at = examRun.idx;
  if(!right && tries >= 2) return; /* 第二次选错：正确项已经亮着，不再自动翻面 */
  setTimeout(() => {
    if(!deckExam || examRun.idx !== at) return;
    const card = document.querySelector('#cardStack .swipe-card');
    if(card && !card.classList.contains('flipped')){
      card.classList.add('flipped');
      sfxPlay('flip');
    }
  }, right ? 480 : 760);
}
function examDeckNext(){
  if(examRun.idx >= examRun.items.length - 1){ examRun.idx = examRun.items.length; examDeckForget(); examDeckRender(); return; }
  examRun.idx++;
  examDeckSave();
  examDeckRender();
}
function examDeckPrev(){
  if(examRun.idx <= 0) return;
  examRun.idx--;
  examDeckSave();
  examDeckRender();
}
function examDeckDone(){
  examDeckForget();
  sfxPlay('done');
  const host = document.getElementById('cardStack');
  if(!host) return;
  host.innerHTML = '<div class="deck-empty">' +
      '<span class="big">翻完了</span>' +
      '<small>一共 ' + examRun.items.length + ' 张 · 想验一验就去题库做题</small>' +
      '<div class="empty-actions">' +
        '<button class="rate r2" type="button" data-exam-deck-again>再翻一遍</button>' +
        '<button class="rate r0" type="button" data-exam-deck-exit>回到全部词</button>' +
      '</div>' +
    '</div>';
}

function renderExamRun(){
  const view = document.getElementById('view-exam');
  if(!view) return;
  view.classList.toggle('exam-card-on', !!examRun.card);
  if(examRun.card){ renderExamCard(); return; }
  const cur = examRun.groupPool.length ? examRun.groupPool[0] : examRun.items[examRun.idx];
  if(!cur){ renderExamResult(); return; }
  const it = cur.item;
  const g = examGroup(cur.gid);
  const ans = cur.retry ? null : (examRun.answers[examKey(it, cur.gid)] || null);
  const blanks = g ? g.items.filter(x => x.q === it.q).length : 1;
  const where = examRun.mode === 'group' ? '' :
    (g ? 'Unit ' + g.unit + ' · ' + (g.kind === 'word' ? 'Words' : 'Expressions') + ' · ' : '');
  const meta = where + '第 ' + it.q + ' 题' + (blanks > 1 ? ' · 空 ' + it.b + '/' + blanks : '');
  const last = examRun.groupPool.length <= 1;
  const must = examIsMust(cur.gid, it.q);

  /* 题号跟本轮位置走：跨组混合时 it.q 会重复，不能用它 */
  const no = ('0' + (examRun.idx + 1)).slice(-2);
  const judgeCls = ans ? (ans.ok ? ' judged-right' : ' judged-wrong') : '';
  const memo = ans ? examMemoLine(cur.gid, it.q) : '';
  const phrase = ans ? examPhraseConfirm(cur.gid, it.q) : '';

  const strip = examRun.items.map((x, i) => {
    const a = examRun.answers[examKey(x.item, x.gid)];
    let cls = 'ex-score-cell';
    if(a) cls += a.ok ? ' is-right' : ' is-wrong';
    if(x === cur) cls += ' is-cur';
    return '<span class="' + cls + '"></span>';
  }).join('');

  view.innerHTML = '<div class="ex-wrap ex-run' + judgeCls + '">' +
      '<div class="ex-bar">' +
        '<button class="ex-back" type="button" data-ex-back aria-label="返回题库" title="返回题库"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>' +
        '<span class="ex-bar-mid">' + esc(examRun.title) + '</span>' +
        '<span class="ex-bar-prog">' + (examRun.idx + 1) + ' / ' + examRun.items.length + '</span>' +
      '</div>' +
      (examRun.mode === 'group' ? '<div class="ex-group-progress" data-ex-progress></div>' : '') +
      '<div class="ex-score-strip">' + strip + '</div>' +
      '<div class="ex-q-head">' +
        '<span class="ex-q-no">' + no + '</span>' +
        '<p class="ex-q-meta">' + (must ? '<span class="ex-must-badge">必考</span>' : '') + esc(meta) + '</p>' +
      '</div>' +
      '<p class="ex-q">' + examRunStem(it, cur.gid, !!ans) + '</p>' +
      '<div class="ex-opts">' + examOptsHtml(it, ans) + '</div>' +
      (ans ? '<div class="ex-note">' +
        '<span class="ex-note-k">考点</span>' +
        '<p>' + esc(it.n) + '</p>' +
        (phrase ? '<div class="ex-phrase-confirm" style="animation:exNoteIn 200ms var(--ease) both">' + esc(phrase) + '</div>' : '') +
        (memo ? '<div class="ex-note-memo">' + memo + '</div>' : '') +
      '</div>' +
      '<span class="ex-stamp ' + (ans.ok ? 'ok' : 'bad') + '" aria-hidden="true">' + (ans.ok ? '✓' : '✗') + '</span>' : '') +
      '<div class="ex-foot">' +
        '<button class="ex-btn" type="button" data-ex-next' + (ans ? '' : ' disabled') + '>' + (last ? '看结果' : '下一题') + '</button>' +
      '</div>' +
    '</div>';
  examProgressFlashPaint();
}

/* 连击提示：给进度条加类，300ms 后移除；中途重绘会按剩余时间重新挂上 */
let examFlashKind = '';
let examFlashUntil = 0;
function examFlashProgress(kind){
  examFlashKind = kind;
  examFlashUntil = Date.now() + 300;
  examProgressFlashPaint();
  setTimeout(examProgressFlashPaint, 300);
}
function examProgressFlashPaint(){
  const el = document.querySelector('#view-exam .ex-group-progress');
  if(!el) return;
  const on = Date.now() < examFlashUntil ? examFlashKind : '';
  el.classList.toggle('flash-ok', on === 'ok');
  el.classList.toggle('flash-bad', on === 'bad');
  /* exam.css 里现有的动画钩子是 .combo-3 / .combo-break，同时挂上才会真的闪 */
  el.classList.toggle('combo-3', on === 'ok');
  el.classList.toggle('combo-break', on === 'bad');
}
/* 双空题两空都答对时，返回短语；否则空串 */
function examPhraseConfirm(gid, q){
  const g = examGroup(gid);
  if(!g) return '';
  const sib = g.items.filter(x => x.q === q);
  if(sib.length < 2) return '';
  const allOk = sib.every(x => {
    const a = examRun.answers[examKey(x, gid)];
    return !!(a && a.ok);
  });
  if(!allOk) return '';
  const m = memoFor(gid, q);
  return m ? String(m.w || '').replace(/==/g, '') : '';
}

/* 判分：状态先落盘，再按状态重绘这一屏 */
function examPick(i){
  const cur = examRun.groupPool.length ? examRun.groupPool[0] : examRun.items[examRun.idx];
  if(!cur) return;
  const it = cur.item;
  const key = examKey(it, cur.gid);
  if(!cur.retry && examRun.answers[key]) return;    /* 已判分：不改变状态，也不重复计数 */
  if(!(i >= 0 && i < it.o.length)) return;
  const ok = i === it.a;
  cur.retry = false;
  cur.done = true;
  examRun.answers[key] = {pick:i, ok:ok};
  if(ok) examRun.right++;
  else if(examRun.wrong.indexOf(key) < 0) examRun.wrong.push(key);
  /* group 内连击：连对 3 空闪一次，断了闪一次并把这一空排到队尾 */
  if(examRun.mode === 'group'){
    if(ok){
      examRun.combo++;
      if(examRun.combo % 3 === 0) examFlashProgress('ok');
    } else {
      examRun.combo = 0;
      examFlashProgress('bad');
      /* 同一个空最多出现两次：原题一次 + 追加一次 */
      const seen = examRun.items.filter(x => examKey(x.item, x.gid) === key).length;
      if(seen < 2){
        const again = { gid:cur.gid, item:it, retry:true };
        examRun.items.push(again);
        examRun.groupPool.push(again);
      }
    }
  }
  /* 错题归属：错→加入，对→移除 */
  const r = examRec(cur.gid);
  const at = r.wrong.indexOf(key);
  if(ok){ if(at >= 0) r.wrong.splice(at, 1); }
  else if(at < 0){ r.wrong.push(key); }
  examSchedUpdate(cur.gid, it, ok);
  persist(EXAM_KEY, examState);

  /* 先给点击项上一版「按下」态，重绘后 CSS 还能接着放映 */
  const btn = document.querySelector('#view-exam .ex-opt[data-ex-opt="' + i + '"]');
  if(btn) btn.classList.add('pick-live');
  sfxPlay(ok ? 'ok' : 'bad');

  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if(reduce){ renderExamRun(); return; }
  sfxHaptic(ok ? 12 : [8, 40, 8]);

  const idx = examRun.idx;
  setTimeout(() => {
    /* 这 140ms 里用户可能已经按了「← 题库」或手机返回键，不能再把答题页画回来 */
    if(examInRun && examRun.idx === idx) renderExamRun();
  }, 140);
}
function examNext(){
  const cur = examRun.groupPool.length ? examRun.groupPool[0] : examRun.items[examRun.idx];
  if(!cur) return;
  /* 追加回来的空要重新答一次，不能用上一次的判分放行 */
  if(cur.retry ? !cur.done : !examRun.answers[examKey(cur.item, cur.gid)]) return;
  if(examRun.groupPool.length) examRun.groupPool.shift();
  examRun.idx++;
  if(!examRun.groupPool.length){ renderExamResult(); return; }
  renderExamRun();
}

/* ---------------- 结果页 ---------------- */
function renderExamResult(){
  const view = document.getElementById('view-exam');
  if(!view) return;
  view.classList.remove('exam-card-on');
  const total = examRun.items.filter(x => !x.retry).length;
  const right = Math.max(0, total - examRun.wrong.length);
  const rate = total ? Math.round(right / total * 100) : 0;
  let bestLine = '';
  if(examRun.mode === 'group'){                    /* 只有单组练习才写 seen/right/best */
    const r = examRec(examRun.gid);
    const prev = r.best;
    r.seen += total;
    r.right += right;
    r.best = Math.max(r.best, rate);
    persist(EXAM_KEY, examState);
    if(prev >= 0) bestLine = '本组最好 ' + r.best + '%';
  }
  const wrongs = examRun.wrong
    .map(k => examRun.items.find(x => examKey(x.item, x.gid) === k))
    .filter(Boolean);

  let listHtml = '';
  if(!wrongs.length){
    listHtml = '<p class="ex-res-sub">全对，这组可以放下了</p>';
  } else {
    listHtml = '<div class="ex-wrong">' + wrongs.map(cur => {
      const it = cur.item;
      const stem = examBlankStem(it.s, n =>
        n === it.b ? '<b>' + esc(it.o[it.a]) + '</b>' : '<span class="ex-blank"></span>');
      return '<div class="ex-wrong-i ex-res-card">' +
          '<p class="ex-wrong-s">' + stem + '</p>' +
          '<p class="ex-wrong-a">正确答案：' + 'ABCD'[it.a] + ' ' + esc(it.o[it.a]) + '</p>' +
          '<p class="ex-wrong-n">考点：' + esc(it.n) + '</p>' +
          examMemoLine(cur.gid, it.q) +
        '</div>';
    }).join('') + '</div>';
  }

  const g = examRun.mode === 'group' ? examGroup(examRun.gid) : null;
  const bankHtml = g ? '<p class="ex-bank">本组词库 · ' + g.bank.map(esc).join(' · ') + '</p>' : '';

  const ruler = examRun.items.map((x, i) => {
    const a = examRun.answers[examKey(x.item, x.gid)];
    return '<span class="ex-res-cell ' + (a && a.ok ? 'is-right' : 'is-wrong') + '" style="--d:' + (i * 18) + 'ms"></span>';
  }).join('');

  view.innerHTML = '<div class="ex-wrap ex-res">' +
      '<div class="ex-res-hero">' +
        '<span class="ex-kicker">' + esc(examRun.title) + ' · 本轮完成</span>' +
        '<p class="ex-res-num"><b id="exScoreNum">0</b> / ' + total + '</p>' +
        '<p class="ex-res-sub">正确率 ' + rate + '%</p>' +
        (bestLine ? '<p class="ex-res-sub">' + bestLine + '</p>' : '') +
      '</div>' +
      (right === total ? '<div class="ex-res-seal">全对</div>' : '') +
      '<div class="ex-res-ruler">' + ruler + '</div>' +
      listHtml +
      '<div class="ex-foot">' +
        '<button class="ex-btn ghost" type="button" data-ex-redo' + (wrongs.length ? '' : ' disabled') + '>重做错题</button>' +
        '<button class="ex-btn ghost" type="button" data-ex-again>再来一轮</button>' +
        '<button class="ex-btn" type="button" data-ex-back>返回题库</button>' +
      '</div>' +
      bankHtml +
    '</div>';

  /* innerHTML 刚换过，必须重新取元素；从 0 涨到 right 才有「结算」的感觉 */
  const numEl = document.getElementById('exScoreNum');
  if(numEl){
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if(reduce || !right){
      numEl.textContent = String(right);
    } else {
      const t0 = performance.now();
      const step = now => {
        const p = Math.min(1, (now - t0) / 500);
        numEl.textContent = String(Math.round(right * p));
        if(p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }
}
function examRedoWrong(){
  const items = examRun.wrong
    .map(k => examRun.items.find(x => examKey(x.item, x.gid) === k))
    .filter(Boolean);
  if(!items.length) return;
  examRun.pick = null;
  examRun.mode = 'wrong';
  examRun.gid = '';
  examRun.title = '错题练习';
  examRun.items = shuffle(items);
  examRun.groupPool = examRun.items.slice();
  examRun.combo = 0;
  examRun.idx = 0;
  examRun.right = 0;
  examRun.wrong = [];
  examRun.answers = {};
  renderExamRun();
}
function examAgain(){
  if(examRun.pick){ examStartPicked(examRun.pick.kind, examRun.pick.keys.slice(), examRun.pick.unit); return; }
  if(examRun.mode === 'group') examStartGroup(examRun.gid);
  else if(examRun.mode === 'wrong') examStartWrong();
  else if(examRun.mode === 'must') examStartMust();
  else examStartMix();
}

/* 期末题库：整块只绑一次事件委托 */
document.getElementById('view-exam').addEventListener('click', (e) => {
  const t = e.target;
  if(t.closest('[data-ex-mm]')){
    e.preventDefault(); e.stopPropagation();
    examLastEntry = '[data-ex-mm]';
    examOpenMemo();
    return;
  }
  /* 行上的「看句」：只展开原句与译文，不连带切换整行的词面 */
  const mmTag = t.closest('[data-ex-mm-tag]');
  if(mmTag){
    e.preventDefault(); e.stopPropagation();
    sfxPlay('tap');
    examMemoToggleLine(mmTag.dataset.exMmTag);
    return;
  }
  const mmRow = t.closest('[data-ex-mm-row]');
  if(mmRow){
    e.preventDefault(); e.stopPropagation();
    sfxPlay('tap');
    examMemoToggle(mmRow.dataset.exMmRow);
    return;
  }
  const grp = t.closest('[data-ex-group]');
  if(grp){
    e.preventDefault(); e.stopPropagation();
    examLastEntry = '[data-ex-group="' + grp.dataset.exGroup + '"]';
    examStartGroup(grp.dataset.exGroup);
    return;
  }
  if(t.closest('[data-ex-must]')){
    e.preventDefault(); e.stopPropagation();
    examLastEntry = '[data-ex-must]';
    examOpenPick('must');
    return;
  }
  if(t.closest('[data-ex-mix]')){
    e.preventDefault(); e.stopPropagation();
    examLastEntry = '[data-ex-mix]';
    examStartMix();
    return;
  }
  const wb = t.closest('[data-ex-wrong]');
  if(wb){
    e.preventDefault(); e.stopPropagation();
    if(!wb.disabled){
      examLastEntry = '[data-ex-wrong]';
      examOpenPick('wrong');
    }
    return;
  }
  /* 单元切换页：切单元 / 开始本单元 */
  const pickTab = t.closest('[data-ex-pick-tab]');
  if(pickTab){
    e.preventDefault(); e.stopPropagation();
    const st = examPickState;
    if(!st) return;
    const u = Number(pickTab.dataset.exPickTab);
    if(u === st.unit) return;
    st.unit = u;
    examMemoOpen = {};
    sfxPlay('tap');
    renderExamPick();
    const main = document.querySelector('.main');
    if(main) main.scrollTop = 0;
    return;
  }
  if(t.closest('[data-ex-pick-start]')){
    e.preventDefault(); e.stopPropagation();
    const st = examPickState;
    if(!st) return;
    const keys = examPickEntries(st.kind).filter(x => x.unit === st.unit).map(x => x.key);
    if(keys.length) examStartPicked(st.kind, keys, st.unit);
    return;
  }
  const tr = t.closest('[data-ex-tr]');
  if(tr){
    e.preventDefault(); e.stopPropagation();
    examLastEntry = '[data-ex-tr="' + tr.dataset.exTr + '"]';
    examStartTrans(tr.dataset.exTr);
    return;
  }  const lvBtn = t.closest('[data-ex-lv]');
  if(lvBtn){
    e.preventDefault(); e.stopPropagation();
    examTransSetLevel(Number(lvBtn.dataset.exLv));
    return;
  }
  const tickBtn = t.closest('[data-ex-tr-tick]');
  if(tickBtn){
    e.preventDefault(); e.stopPropagation();
    examTransJump(Number(tickBtn.dataset.exTrTick));
    return;
  }
  const sortBtn = t.closest('[data-ex-sort]');
  if(sortBtn){
    e.preventDefault(); e.stopPropagation();
    examTransPick(Number(sortBtn.dataset.exSort));
    return;
  }
  const unsortBtn = t.closest('[data-ex-unsort]');
  if(unsortBtn){
    e.preventDefault(); e.stopPropagation();
    examTransUnpick(Number(unsortBtn.dataset.exUnsort));
    return;
  }
  if(t.closest('[data-ex-tr-clear]')){
    e.preventDefault(); e.stopPropagation();
    examTransClearLine();
    return;
  }
  if(t.closest('[data-ex-check]')){
    e.preventDefault(); e.stopPropagation();
    examTransPrimary();
    return;
  }
  if(t.closest('[data-ex-rewrite]')){
    e.preventDefault(); e.stopPropagation();
    examTransRewrite();
    return;
  }
  if(t.closest('[data-ex-tr-next]')){
    e.preventDefault(); e.stopPropagation();
    examTransStepNext();
    return;
  }
  if(t.closest('[data-ex-tr-prev]')){
    e.preventDefault(); e.stopPropagation();
    examTransStepPrev();
    return;
  }
  if(t.closest('[data-ex-trans-redo]')){
    e.preventDefault(); e.stopPropagation();
    examStartTrans(examTransRun.id, true);
    return;
  }
  const trNext = t.closest('[data-ex-trans-next]');
  if(trNext){
    e.preventDefault(); e.stopPropagation();
    examStartTrans(trNext.dataset.exTransNext, true);
    return;
  }
  const cardBtn = t.closest('[data-ex-cardbtn]');
  if(cardBtn){
    e.preventDefault(); e.stopPropagation();
    if(cardBtn.dataset.act === 'next') examCardNext();
    else if(cardBtn.dataset.act === 'prev') examCardPrev();
    else examCardFlip();
    return;
  }
  if(t.closest('[data-ex-card]')){
    e.preventDefault(); e.stopPropagation();
    examCardFlip();
    return;
  }
  if(t.closest('[data-ex-cardagain]')){
    e.preventDefault(); e.stopPropagation();
    examStartMix(true);
    return;
  }
  const opt = t.closest('[data-ex-opt]');
  if(opt){
    e.preventDefault(); e.stopPropagation();
    examPick(Number(opt.dataset.exOpt));
    return;
  }
  if(t.closest('[data-ex-next]')){
    e.preventDefault(); e.stopPropagation();
    examNext();
    return;
  }
  if(t.closest('[data-ex-redo]')){
    e.preventDefault(); e.stopPropagation();
    examRedoWrong();
    return;
  }
  if(t.closest('[data-ex-again]')){
    e.preventDefault(); e.stopPropagation();
    examAgain();
    return;
  }
  if(t.closest('[data-ex-back]')){
    e.preventDefault(); e.stopPropagation();
    examLeaveRun();
  }
});
/* 旋屏或键盘收起后按钮宽度会变：把滑块无声地对准当前档 */
window.addEventListener('resize', examTransPillSync);
