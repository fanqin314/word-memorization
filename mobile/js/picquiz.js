/* ============================================================
   图片模式：一个词三题 —— 看句选图 / 看词选图 / 英文选意
   数据全部来自现有词库与 atlas 插画，不写复习进度，纯练习
   ============================================================ */
const PIC_TOTAL = 3;      /* 一个词三道题 */
const PIC_OPTS = 4;       /* 每题四个选项：1 正确 + 3 干扰 */
let picCache = null;      /* 可出题的词（有插画），按当前队列顺序 */
let picIdx = 0;           /* 当前第几个词 */
let picStep = 0;          /* 0 看句选图 · 1 看词选图 · 2 英文选意 */
let picRight = 0;         /* 本词答对几题 */
let picAnswered = false;  /* 本题是否已答 */
let picResult = false;    /* 是否停在本词的成绩页 */
let picCur = null;        /* 当前屏幕上这道题（选项顺序已定，判题必须复用它） */

function picGloss(w){
  return String((w && w.gloss) || '').split(' · ')[0];
}
function picPhotoWords(){
  if(typeof ART_IMG === 'undefined') return [];
  return WORDS.filter(w => ART_IMG.has(w.word));
}
/* 队列里有插画的词按队列顺序排；队列为空就退回全部词 */
function picQueue(){
  if(picCache) return picCache;
  const byWord = new Map(picPhotoWords().map(w => [w.word, w]));
  const order = (typeof queue !== 'undefined' && queue.length) ? queue : WORDS;
  const out = [];
  order.forEach(w => { const hit = byWord.get(w.word); if(hit) out.push(hit); });
  picCache = out.length ? out : picPhotoWords();
  return picCache;
}
/* 干扰项：优先挑词义不同的词，避免两个选项意思太近 */
function picPick(n, word){
  const base = picGloss(word);
  const pool = picPhotoWords().filter(w => w.word !== word.word);
  const diff = pool.filter(w => picGloss(w) !== base);
  const same = pool.filter(w => picGloss(w) === base);
  return shuffle(diff).concat(shuffle(same)).slice(0, n);
}

function picWordPrompt(w, withThumb){
  return '<div class="pic-word">' +
      '<b class="word">' + esc(w.word) + '</b>' +
      '<span class="ipa">/' + esc(String(w.ipa || '').replace(/^\/|\/$/g, '')) + '/</span>' +
      (withThumb ? '<img class="thumb" src="img/atlas/' + w.word + '.webp" alt="" loading="lazy" decoding="async">' : '') +
    '</div>';
}
function picImageOptions(w){
  const all = shuffle([w].concat(picPick(PIC_OPTS - 1, w)));
  return all.map(x => ({
    key: x.word,
    correct: x.word === w.word,
    html: '<img src="img/atlas/' + x.word + '.webp" alt="" loading="eager" decoding="async">'
  }));
}
function picTextOptions(w){
  const all = shuffle([w].concat(picPick(PIC_OPTS - 1, w)));
  return all.map(x => ({ key: x.word, correct: x.word === w.word, html: esc(x.gloss) }));
}

function picQuestion(){
  const list = picQueue();
  const w = list[picIdx % list.length];
  if(picStep === 0){
    const scene = String(w.scene || '').replace(/^[^=]*=\s*/, '');
    return { w, head: '看这句话描述的画面，选出对应的插画', prompt: '<p class="pic-q">' + esc(scene) + '</p>', opts: picImageOptions(w), kind: 'img' };
  }
  if(picStep === 1){
    return { w, head: '看单词，选出对应的插画', prompt: picWordPrompt(w), opts: picImageOptions(w), kind: 'img' };
  }
  return { w, head: '选出正确的中文释义', prompt: picWordPrompt(w, true), opts: picTextOptions(w), kind: 'text' };
}

function renderPic(){
  const view = document.getElementById('view-deck');
  if(!view) return;
  const list = picQueue();
  if(!list.length){
    view.innerHTML = '<div class="pic-wrap"><p class="pic-q">还没有可用的插画词，先切回卡片模式刷几张。</p></div>';
    return;
  }
  picIdx = Math.min(picIdx, list.length - 1);
  const w = list[picIdx];
  if(picResult){
    picCur = null;
    view.innerHTML = '<div class="pic-wrap">' +
        picHeadHtml(list, w) +
        '<div class="pic-result">' +
          '<span class="r-kicker">这个词的三题完成</span>' +
          '<b class="r-word">' + esc(w.word) + '</b>' +
          '<span class="r-gloss">' + esc(w.gloss) + '</span>' +
          '<span class="r-score">答对 <b>' + picRight + '</b> / ' + PIC_TOTAL + '</span>' +
        '</div>' +
        '<div class="pic-foot"><button class="pic-btn" id="picNext" type="button">下一个词</button></div>' +
      '</div>';
    return;
  }
  const q = picCur = picQuestion();
  const opts = q.opts.map((o, i) =>
    '<button class="pic-opt' + (q.kind === 'text' ? ' text' : '') + '" type="button" data-pic-opt="' + i + '">' + o.html + '</button>'
  ).join('');
  view.innerHTML = '<div class="pic-wrap">' +
      picHeadHtml(list, q.w) +
      '<p class="pic-kicker">' + q.head + '</p>' +
      q.prompt +
      '<div class="pic-opts' + (q.kind === 'text' ? ' text' : '') + '">' + opts + '</div>' +
      '<div class="pic-foot" id="picFoot"></div>' +
    '</div>';
  const main = document.querySelector('.main');
  if(main) main.scrollTop = 0;
}

function picHeadHtml(list, w){
  const total = list.length;
  const stepLabel = ['看句选图', '看词选图', '英文选意'][picStep] || '';
  return '<div class="pic-head">' +
      '<span class="pm-tag">图片模式</span>' +
      '<span class="pic-step">' + (picResult ? '结果' : stepLabel + ' · ' + (picStep + 1) + '/' + PIC_TOTAL) + '</span>' +
      '<span class="pic-pos">' + (picIdx + 1) + '<i>/</i>' + total + '</span>' +
    '</div>' +
    '<div class="pic-prog"><i style="width:' + Math.round(((picIdx + (picResult ? 1 : picStep / PIC_TOTAL)) / total) * 100) + '%"></i></div>';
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
  if(pick.correct){ picRight++; sfxPlay('rate2'); }
  else sfxPlay('rate0');
  const foot = document.getElementById('picFoot');
  if(foot){
    foot.innerHTML = '<button class="pic-btn' + (pick.correct ? '' : ' ghost') + '" id="picNext" type="button">' +
      (picStep === PIC_TOTAL - 1 ? '看结果' : '下一题') + '</button>';
  }
}

function picAdvance(){
  if(!picAnswered && !picResult) return;
  if(picResult){
    picResult = false;
    picIdx = (picIdx + 1) % picQueue().length;
    picStep = 0;
    picRight = 0;
    picAnswered = false;
    renderPic();
    return;
  }
  if(picStep < PIC_TOTAL - 1){
    picStep++;
    picAnswered = false;
    renderPic();
    return;
  }
  picResult = true;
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
  if(e.target.closest('#picNext')){
    e.preventDefault();
    picAdvance();
  }
});

/* 队列变了（换牌组、重开一轮）就让图片模式重新取词 */
function picReset(){
  picCache = null;
  picIdx = 0;
  picStep = 0;
  picRight = 0;
  picAnswered = false;
  picResult = false;
  picCur = null;
}
