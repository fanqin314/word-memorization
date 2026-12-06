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
/* 看图选词：选项是单词 + 音标 */
function picWordOptions(w){
  const all = shuffle([w].concat(picPick(PIC_OPTS - 1, w)));
  return all.map(x => ({
    key: x.word,
    correct: x.word === w.word,
    html: '<b>' + esc(x.word) + '</b><span class="ipa">/' + esc(picIpa(x)) + '/</span>'
  }));
}
/* 看词选图：选项是四张插画 */
function picImageOptions(w){
  const all = shuffle([w].concat(picPick(PIC_OPTS - 1, w)));
  return all.map(x => ({
    key: x.word,
    correct: x.word === w.word,
    html: '<img src="img/atlas/' + x.word + '.webp" alt="" loading="eager" decoding="async">'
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
  return picMode === 'mix' ? '混合练习' : (picMode === 'img' ? '看词选图' : '看图选词');
}
function picHeadHtml(list){
  const total = list.length;
  /* 单题模式的模式名已经在左边标签里，再写一遍就重复了；只有混合模式需要走题序 */
  const step = picMode === 'mix'
    ? '<span class="pic-step">' + PIC_STEP_LABEL[picStep] + ' · ' + (picStep + 1) + '/' + PIC_MIX + '</span>'
    : '<span class="pic-step"></span>';
  const done = picMode === 'mix' ? (picIdx + (picStep + 1) / PIC_MIX) / total : (picIdx + 1) / total;
  return '<div class="pic-head">' +
      '<span class="pm-tag">' + picModeLabel() + '</span>' +
      step +
      '<span class="pic-pos">' + (picIdx + 1) + '<i>/</i>' + total + '</span>' +
    '</div>' +
    '<div class="pic-prog"><i style="width:' + Math.round(done * 100) + '%"></i></div>';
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
    '<button class="pic-opt ' + q.kind + '" type="button" data-pic-opt="' + i + '">' + o.html + '</button>'
  ).join('');
  host.innerHTML = '<div class="pic-wrap">' +
      picHeadHtml(list) +
      '<p class="pic-kicker">' + q.head + '</p>' +
      q.body +
      '<div class="pic-opts ' + q.kind + '">' + opts + '</div>' +
    '</div>';
  const main = document.querySelector('.main');
  if(main) main.scrollTop = 0;
}

function picChoose(i){
  if(picAnswered) return;
  /* 必须用屏幕上这道题的选项顺序判题；重新生成会洗牌，导致对错错位 */
  const q = picCur;
  if(!q) return;
  picAnswered = true;
  const pick = q.opts[i];
  if(!pick) return;
  q.opts.forEach((o, k) => {
    const el = document.querySelector('[data-pic-opt="' + k + '"]');
    if(!el) return;
    if(o.correct) el.classList.add('ok');
    else if(k === i) el.classList.add('bad');
    el.disabled = true;
  });
  const token = q;
  clearTimeout(picTimer);
  if(pick.correct){
    picWrong = 0;
    sfxPlay('rate2');
    picTimer = setTimeout(() => {
      if(picCur === token && picAnswered) picAdvance();
    }, 620);
    return;
  }
  sfxPlay('rate0');
  picWrong++;
  /* 答错不给提示、不给按钮：同一题重来；连错三次才把单词卡摊开 */
  picTimer = setTimeout(() => {
    if(picCur !== token || !picAnswered) return;
    if(picWrong >= 3) picShowCard(q.w);
    else { picAnswered = false; renderPic(); }
  }, 720);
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
  renderPic();
}

/* 连错三次：把这张卡的图、词、音标、场景和释义摊开看一眼 */
function picShowCard(w){
  picCloseCard();
  const sheet = document.createElement('div');
  sheet.className = 'pic-sheet';
  sheet.id = 'picSheet';
  sheet.innerHTML =
    '<div class="ps-mask" data-ps-close></div>' +
    '<div class="ps-panel" role="dialog" aria-label="' + esc(w.word) + ' 单词卡">' +
      '<div class="ps-figure"><img src="img/atlas/' + w.word + '.webp" alt="" decoding="async"></div>' +
      '<div class="ps-word"><b>' + esc(w.word) + '</b><span class="ipa">/' + esc(picIpa(w)) + '/</span></div>' +
      '<p class="ps-gloss">' + esc(w.gloss) + '</p>' +
      (w.scene ? '<p class="ps-scene">' + esc(String(w.scene).replace(/^[^=]*=\s*/, '')) + '</p>' : '') +
      '<button class="ps-close" id="picSheetClose" type="button">看完了，重做这道题</button>' +
    '</div>';
  document.body.appendChild(sheet);
  sfxPlay('panelOpen');
}
function picCloseCard(){
  const sheet = document.getElementById('picSheet');
  if(sheet) sheet.remove();
}
/* 关掉单词卡后回到同一道题，直到答对为止 */
function picRetrySame(){
  picCloseCard();
  picWrong = 0;
  picAnswered = false;
  renderPic();
}

/* 只在图片模式的选项上响应，卡片模式没有这些元素 */
document.addEventListener('click', (e) => {
  const opt = e.target.closest('[data-pic-opt]');
  if(opt){
    e.preventDefault();
    picChoose(parseInt(opt.dataset.picOpt, 10));
    return;
  }
  if(e.target.closest('#picSheetClose') || e.target.closest('.ps-mask')){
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
  const next = (mode === 'img' || mode === 'mix') ? mode : 'word';
  /* 同一个模式再进来一次只是重绘，不该把进度清零 */
  if(next === picMode) return;
  picMode = next;
  picReset();
}
