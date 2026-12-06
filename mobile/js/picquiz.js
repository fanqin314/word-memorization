/* ============================================================
   图片模式：看图选词 / 看词选图 / 混合练习（三题）
   数据全部来自现有词库与 atlas 插画，不写复习进度，纯练习
   ============================================================ */
const PIC_OPTS = 4;       /* 每题四个选项：1 正确 + 3 干扰 */
const PIC_MIX = 3;        /* 混合练习一个词三道题 */

let picMode = 'word';     /* word 看图选词 · img 看词选图 · mix 混合 */
let picIdx = 0;
let picStep = 0;          /* 仅混合模式：0 看图选词 · 1 看词选图 · 2 英文选意 */
let picAnswered = false;
let picCur = null;        /* 当前屏幕上这道题（选项顺序已定，判题必须复用它） */
let picTimer = null;      /* 答对后自动进下一题的定时器 */
let picWrong = 0;         /* 这道题连错几次，连错三次摊开单词卡 */

const PIC_STEP_LABEL = ['看图选词', '看词选图', '英文选意'];

function picGloss(w){
  return String((w && w.gloss) || '').split(' · ')[0];
}
function picPhotoWords(){
  if(typeof ART_IMG === 'undefined') return [];
  return WORDS.filter(w => ART_IMG.has(w.word));
}
/* 队列里有插画的词按队列顺序排；每次现算，换牌组后能立刻跟上 */
function picQueue(){
  const byWord = new Map(picPhotoWords().map(w => [w.word, w]));
  const order = (typeof queue !== 'undefined' && queue.length) ? queue : WORDS;
  const out = [];
  order.forEach(w => { const hit = byWord.get(w.word); if(hit) out.push(hit); });
  return out.length ? out : picPhotoWords();
}
function picIpa(w){
  const raw = String(w.ipa || (w.q && w.q.ipa) || '');
  return raw.replace(/^\/|\/$/g, '');
}
/* 干扰项：优先挑词义不同的词，避免两个选项意思太近 */
function picPick(n, word){
  const base = picGloss(word);
  const pool = picPhotoWords().filter(w => w.word !== word.word);
  const diff = pool.filter(w => picGloss(w) !== base);
  const same = pool.filter(w => picGloss(w) === base);
  return shuffle(diff).concat(shuffle(same)).slice(0, n);
}

function picWordBlock(w, withThumb){
  return '<div class="pic-word">' +
      '<b class="word">' + esc(w.word) + '</b>' +
      '<span class="ipa">/' + esc(picIpa(w)) + '/</span>' +
      (withThumb ? '<img class="thumb" src="img/atlas/' + w.word + '.webp" alt="" loading="lazy" decoding="async">' : '') +
    '</div>';
}
function picFigure(w){
  return '<div class="pic-figure"><img src="img/atlas/' + w.word + '.webp" alt="" loading="eager" decoding="async"></div>';
}
/* 看图选词：选项是单词 + 音标，点过后音标换成中文释义 */
function picWordOptions(w){
  const all = shuffle([w].concat(picPick(PIC_OPTS - 1, w)));
  return all.map(x => ({
    key: x.word,
    correct: x.word === w.word,
    html: '<b>' + esc(x.word) + '</b>' +
      '<span class="sub">' +
        '<span class="ipa">/' + esc(picIpa(x)) + '/</span>' +
        '<span class="gloss">' + esc(picGloss(x)) + '</span>' +
      '</span>'
  }));
}
/* 选项里只放第一条中文义：像「性格、品性 | 人物、角色」这种长串会把图压满 */
function picGlossShort(w){
  return String(w.gloss || '')
    .split(' · ')[0]
    .split(/[|｜]/)[0]
    .split('、')[0]
    .trim();
}
/* 看词选图：选项是四张插画；点过之后在图底亮出这个词的英文 + 短释义 */
function picImageOptions(w){
  const all = shuffle([w].concat(picPick(PIC_OPTS - 1, w)));
  return all.map(x => ({
    key: x.word,
    correct: x.word === w.word,
    html: '<img src="img/atlas/' + x.word + '.webp" alt="" loading="eager" decoding="async">' +
          '<span class="img-tag"><b>' + esc(x.word) + '</b><i>' + esc(picGlossShort(x)) + '</i></span>'
  }));
}
/* 英文选意：选项是中文释义 */
function picTextOptions(w){
  const all = shuffle([w].concat(picPick(PIC_OPTS - 1, w)));
  return all.map(x => ({ key: x.word, correct: x.word === w.word, html: esc(x.gloss) }));
}

function picCurrentType(){
  return picMode === 'mix' ? ['word', 'img', 'text'][picStep] : picMode;
}
function picQuestion(){
  const list = picQueue();
  const w = list[picIdx % list.length];
  const type = picCurrentType();
  if(type === 'word'){
    return {
      w, type,
      head: '看这张图，选出对应的单词',
      body: picFigure(w),
      opts: picWordOptions(w),
      kind: 'word'
    };
  }
  if(type === 'zh'){
    return {
      w, type,
      head: '看这张图，选出它的中文释义',
      body: picFigure(w),
      opts: picTextOptions(w),
      kind: 'text'
    };
  }
  if(type === 'img'){
    return {
      w, type,
      head: '看单词，选出对应的插画',
      body: picWordBlock(w),
      opts: picImageOptions(w),
      kind: 'img'
    };
  }
  return {
    w, type,
    head: '选出正确的中文释义',
    body: picWordBlock(w, true),
    opts: picTextOptions(w),
    kind: 'text'
  };
}

function picModeLabel(){
  if(picMode === 'mix') return '混合练习';
  if(picMode === 'img') return '看词选图';
  if(picMode === 'zh') return '看图选中文';
  return '看图选词';
}
function picHeadHtml(list){
  const total = list.length;
  const step = picMode === 'mix'
    ? '<span class="pic-step">' + PIC_STEP_LABEL[picStep] + ' · ' + (picStep + 1) + '/' + PIC_MIX + '</span>'
    : '';
  const done = picMode === 'mix' ? (picIdx + (picStep + 1) / PIC_MIX) / total : (picIdx + 1) / total;
  return '<div class="pic-meta-row">' +
      step +
      '<span class="pic-pos">' + (picIdx + 1) + '<i>/</i>' + total + '</span>' +
    '</div>' +
    '<div class="pic-prog"><i style="width:' + Math.round(done * 100) + '%"></i></div>';
}
/* 题头塞进顶栏中间那一格，不再单独占一行 */
function picPaintHead(list){
  const box = document.getElementById('picMeta');
  if(box) box.innerHTML = picHeadHtml(list);
}

/* 例句与译文都取该词卡「真题例句」的第一条，中英本来就一一对应 */
function picExamplePair(w){
  if(typeof WORDS_QZH === 'undefined' || !w) return null;
  const pair = WORDS_QZH[w.word];
  return (pair && pair.length >= 2) ? pair : null;
}
/* 例句数据单独一份（data/qzh.js），进题目模式时补拉；拉回来若提示已打开就重画 */
function picEnsureExamples(){
  if(typeof WORDS_QZH !== 'undefined') return;
  const s = document.createElement('script');
  s.src = 'data/qzh.js';
  s.onload = () => { if(picCur) picPaintHints(); };
  document.head.appendChild(s);
}
/* 主容器被浏览器滚动（点按钮时自动滚进视野）会让整页跳一下，统一拉回顶部 */
function picPinTop(){
  const m = document.querySelector('.main');
  if(m && m.scrollTop) m.scrollTop = 0;
}

/* 错一次给一层提示，错两次再补一层：
   看图选词先给例句（挖空）+ 译文，再给画面；
   看词选图 / 英文选意先给构词拆解，再给意象句 */
function picPaintHints(){
  const box = document.getElementById('picHints');
  if(!box) return;
  const q = picCur;
  if(!q || !picWrong){ box.innerHTML = ''; return; }
  let html = '';

  if(q.type === 'word'){
    if(picWrong >= 1){
      const pair = picExamplePair(q.w);
      if(pair){
        /* 看图选词时答案就是这个词，例句里必须挖空；词形变化也要一起挖（spend → spent） */
        const word = q.w.word;
        let masked = pair[0].replace(new RegExp('\\b' + word + '\\w*', 'gi'), '＿＿');
        if(masked === pair[0] && word.length > 4){
          masked = pair[0].replace(new RegExp('\\b' + word.slice(0, 4) + '\\w*', 'gi'), '＿＿');
        }
        html += '<p class="pic-hint"><b>例句</b>' + esc(masked) +
          '<span class="ex-cn">' + esc(pair[1]) + '</span></p>';
      }
    }
    if(picWrong >= 2){
      const sc = String(q.w.scene || '').replace(/^[^=]*=\s*/, '').trim();
      if(sc) html += '<p class="pic-hint"><b>画面</b>' + esc(sc) + '</p>';
    }
  } else {
    /* 词已经亮在题面上了，提示就是卡片里的「构词」与「意象」两句；
       不加小标签，把整行宽度和高度都留给正文 */
    if(picWrong >= 1){
      const m = String(q.w.morph || '').trim();
      if(m) html += '<p class="pic-hint">' + esc(m) + '</p>';
    }
    if(picWrong >= 2){
      const sc = String(q.w.scene || '').trim();
      if(sc) html += '<p class="pic-hint">' + esc(sc) + '</p>';
    }
  }
  box.innerHTML = html;
}

function picHost(){
  return document.getElementById('picHost') || document.getElementById('view-deck');
}
function renderPic(){
  const host = picHost();
  if(!host) return;
  const list = picQueue();
  if(!list.length){
    host.innerHTML = '<div class="pic-wrap"><p class="pic-q">还没有可用的插画词，先切回卡片模式刷几张。</p></div>';
    return;
  }
  picIdx = Math.min(picIdx, list.length - 1);
  const q = picCur = picQuestion();
  const opts = q.opts.map((o, i) =>
    '<button class="pic-opt ' + q.kind + '" type="button" data-pic-opt="' + i + '">' +
      '<span class="opt-mark" aria-hidden="true">' + 'ABCD'.charAt(i) + '</span>' + o.html +
    '</button>'
  ).join('');
  host.innerHTML = '<div class="pic-wrap">' +
      '<div class="pic-stage">' +
        q.body +
        '<div class="pic-hints" id="picHints"></div>' +
      '</div>' +
      '<div class="pic-opts ' + q.kind + '">' + opts + '</div>' +
    '</div>';
  picPaintHead(list);
  /* 入场动画只在这块新题上跑一次，跑完就摘类：
     否则切回来时 .view 的显隐会把动画重放一遍，看着像卡顿的缩放 */
  const wrap = host.firstElementChild;
  if(wrap){
    wrap.classList.add('pic-enter');
    const off = () => wrap.classList.remove('pic-enter');
    wrap.addEventListener('animationend', off, {once:true});
    /* 动画被 display 切换打断时不会有 animationend，类要自己摘掉 */
    wrap.addEventListener('animationcancel', off, {once:true});
  }
  const main = document.querySelector('.main');
  if(main) main.scrollTop = 0;
  picHintsKeepInView();
  picWarm();
}

/* 预取下一题的插画并解码：换题时这张图直接从缓存进合成器，不会一边解码一边掉帧 */
const picWarmed = new Set();
function picWarm(){
  const list = picQueue();
  if(!list.length) return;
  const next = list[(picIdx + 1) % list.length];
  if(!next || picWarmed.has(next.word)) return;
  picWarmed.add(next.word);
  const im = new Image();
  im.src = 'img/atlas/' + next.word + '.webp';
  if(im.decode) im.decode().catch(() => {});
}

/* 提示区只给高度上限，内容超出时在自己里面滚；
   选项钉在舞台下方，不需要再按剩余空间反算提示高度 */
function picHintsKeepInView(){
  const main = document.querySelector('.main');
  const hints = document.getElementById('picHints');
  const opts = document.querySelector('.pic-opts');
  if(!main || !hints || !opts) return;
  /* 只有整块真的顶出可视区时，才把提示区再收一点兜底 */
  const over = opts.getBoundingClientRect().bottom - (main.getBoundingClientRect().bottom - 8);
  if(over <= 0.5) return;
  const cur = hints.getBoundingClientRect().height;
  hints.style.maxHeight = Math.max(96, Math.round(cur - over)) + 'px';
}
window.addEventListener('resize', () => { if(picCur) picHintsKeepInView(); });

function picChoose(i){
  if(picAnswered) return;
  /* 必须用屏幕上这道题的选项顺序判题；重新生成会洗牌，导致对错错位 */
  const q = picCur;
  if(!q) return;
  const pick = q.opts[i];
  if(!pick) return;
  picAnswered = true;
  picPinTop();
  requestAnimationFrame(picPinTop);
  setTimeout(picPinTop, 80);
  const el = document.querySelector('[data-pic-opt="' + i + '"]');
  document.querySelectorAll('[data-pic-opt]').forEach(b => { b.disabled = true; });
  clearTimeout(picTimer);

  if(pick.correct){
    if(el){ el.classList.add('ok'); el.classList.add('reveal'); }
    picWrong = 0;
    sfxPlay('rate2');
    picPaintHints();
    picTimer = setTimeout(() => {
      if(picCur === q && picAnswered) picAdvance();
    }, 620);
    return;
  }

  /* 只把点错的这个变红，不标出正确答案 */
  if(el){ el.classList.add('bad'); el.classList.add('reveal'); }
  sfxPlay('rate0');
  picWrong++;
  picPaintHints();

  if(picWrong >= 3){
    picTimer = setTimeout(() => {
      if(picCur === q) picShowCardPage(q.w);
    }, 700);
    return;
  }
  /* 红标撤掉、题目留在原地重新可选，直到答对 */
  picTimer = setTimeout(() => {
    if(picCur !== q) return;
    if(el){ el.classList.remove('bad'); el.classList.remove('reveal'); }
    document.querySelectorAll('[data-pic-opt]').forEach(b => { b.disabled = false; });
    picAnswered = false;
  }, 900);
}

function picAdvance(){
  if(!picAnswered) return;
  clearTimeout(picTimer);
  picAnswered = false;
  picWrong = 0;
  if(picMode === 'mix' && picStep < PIC_MIX - 1){ picStep++; }
  else {
    picStep = 0;
    picIdx = (picIdx + 1) % picQueue().length;
  }
  /* 先让旧题淡出一点，再换下一题淡入，换题不会硬切 */
  const wrap = document.querySelector('.pic-wrap');
  if(wrap){
    wrap.classList.add('pic-leave');
    picTimer = setTimeout(renderPic, 170);
    return;
  }
  renderPic();
}

/* 连错三次：直接摊开这个词的 HTML 单词卡，返回后重做这道题 */
function picShowCardPage(w){
  picCloseCard();
  const src = '../' + (w.file || ('cards/' + w.word.charAt(0).toLowerCase() + '/' + w.word + '.html'));
  const box = document.createElement('div');
  box.className = 'pic-card';
  box.id = 'picCard';
  box.innerHTML =
    '<div class="pc-bar">' +
      '<button class="pc-back" id="picCardBack" type="button">‹ 返回重做</button>' +
      '<span class="pc-word">' + esc(w.word) + '</span>' +
    '</div>' +
    '<iframe src="' + src + '" title="' + esc(w.word) + ' 单词卡"></iframe>';
  document.body.appendChild(box);
  sfxPlay('panelOpen');
}
function picCloseCard(){
  const box = document.getElementById('picCard');
  if(box) box.remove();
}
/* 关掉单词卡后回到同一道题，选项重新洗一遍 */
function picRetrySame(){
  picCloseCard();
  picWrong = 0;
  picAnswered = false;
  renderPic();
}

/* 只在图片模式的选项上响应，卡片模式没有这些元素 */
/* 点选项时别让浏览器把按钮滚进视野：会让整页跟着跳一下 */
document.addEventListener('pointerdown', (e) => {
  if(e.target.closest('[data-pic-opt]')) e.preventDefault();
}, {passive:false});
document.addEventListener('click', (e) => {
  const opt = e.target.closest('[data-pic-opt]');
  if(opt){
    e.preventDefault();
    picChoose(parseInt(opt.dataset.picOpt, 10));
    return;
  }
  if(e.target.closest('#picCardBack')){
    e.preventDefault();
    picRetrySame();
  }
});

/* 切模式 / 换牌组 / 重开一轮时重置进度 */
function picReset(){
  clearTimeout(picTimer);
  picCloseCard();
  picIdx = 0;
  picStep = 0;
  picWrong = 0;
  picAnswered = false;
  picCur = null;
}
function setPicMode(mode){
  const next = (mode === 'img' || mode === 'mix' || mode === 'zh') ? mode : 'word';
  /* 同一个模式再进来一次只是重绘，不该把进度清零 */
  if(next === picMode) return;
  picMode = next;
  picReset();
}

/* 脚本随图片模式载入，顺手把例句数据也拉下来，错一次时就能直接显示 */
picEnsureExamples();
