/* 底部导航切换、全局手势（滑卡 / 拼写拖拽）、键盘适配与启动 */

/* ============================================================
   导航与交互（每个容器只绑定一次）
   ============================================================ */
/* 词库 / 数据两页的样式不进首屏：先等页面空闲再悄悄取（styleCache 保证只取一次） */
const TAB_CSS = {stat:'css/stat.css'};
const tabCssLoaded = {};
const tabCssPromise = {};
function ensureTabCss(name){
  const href = TAB_CSS[name];
  if(!href) return Promise.resolve(true);
  if(!tabCssPromise[name]) tabCssPromise[name] = loadStyle(href);
  return tabCssPromise[name];
}
/* 自测的样式与脚本也不进首屏：点击时取，空闲时顺手预取；
   首屏因此少解析一个 40KB 脚本，点开时通常已经就位 */
let quizJsPromise = null;
function ensureQuizJs(){
  if(typeof openQuiz === 'function') return Promise.resolve(true);
  if(!quizJsPromise){
    /* WebView / 浏览器可能缓存旧样式；file:// 下不加查询串，避免个别环境找不到本地文件 */
    const v = location.protocol === 'file:' ? '' : '?v=20261211';
    quizJsPromise = loadStyle('css/quiz.css' + v)
      .then(() => loadScript('js/quiz.js' + v))
      .then(ok => {
        if(!ok) quizJsPromise = null;   /* 失败清空，下次点击重试 */
        return ok;
      });
  }
  return quizJsPromise;
}
function openQuizLazy(){
  if(typeof openQuiz === 'function'){ openQuiz(); return; }
  ensureQuizJs().then(ok => {
    if(ok) openQuiz();
    else toast('自测没加载下来，检查网络后再点一次');
  });
}

/* ============================================================
   刷词模式：卡片 / 看图选词 / 看图选中文 / 看词选图 / 混合练习。
   连点两下底部「刷词」按钮切换，选择存本地
   ============================================================ */
const MODE_KEY = 'wc_mode_v1';
const MODES = {
  card: { label: '卡片模式', desc: '图文卡片，一屏一词，可翻面看构词、例句与拼写' },
  word: { label: '看图选词', desc: '先看插画，从四个单词里选出它' },
  zh:   { label: '看图选中文', desc: '先看插画，从四个中文释义里选出它' },
  img:  { label: '看词选图', desc: '先给单词，从四张插画里选出对应的一张' },
  mix:  { label: '混合练习', desc: '一词三题：看图选词 · 看词选图 · 英文选意' }
};
let deckMode = (() => {
  try{
    const v = localStorage.getItem(MODE_KEY);
    return MODES[v] ? v : 'card';
  }catch(e){ return 'card'; }
})();
let picPromise = null;
function ensurePic(){
  if(typeof renderPic === 'function') return Promise.resolve(true);
  if(!picPromise){
    /* 带时间戳取：WebView 对 js/css 的缓存很久，改完不生效会让人以为是代码没改 */
    const v = '?t=' + Date.now();
    picPromise = loadStyle('css/pic.css' + v)
      .then(() => loadScript('js/picquiz.js' + v))
      .then(ok => { if(!ok) picPromise = null; return ok; });
  }
  return picPromise;
}
/* 按当前模式渲染刷词页：卡片走 deck.js，其余走 picquiz.js */
function renderDeckByMode(){
  const mainEl = document.querySelector('.main');
  if(deckMode === 'card'){
    if(mainEl) mainEl.classList.remove('pic-lock');
    renderDeckShell(); return;
  }
  ensurePic().then(ok => {
    if(!ok){
      deckMode = 'card';
      try{ localStorage.setItem(MODE_KEY, 'card'); }catch(e){}
      renderDeckShell();
      toast('题目模式没加载下来，已切回卡片');
      return;
    }
    setPicMode(deckMode);
    /* 仍用卡片页的外壳，顶栏的牌组、撤回、遮答案、音效都保留 */
    renderDeckShell();
    const wrap = document.querySelector('#view-deck .deck-wrap');
    if(wrap) wrap.classList.add('pic-mode');
    /* 牌堆的位置计数在题目模式下没意义：把它换成题头（模式 / 题序 / 进度） */
    const posEl = document.querySelector('#view-deck .deck-pos');
    if(posEl && !document.getElementById('picMeta')){
      const meta = document.createElement('div');
      meta.className = 'pic-meta';
      meta.id = 'picMeta';
      posEl.parentNode.replaceChild(meta, posEl);
    }
    const stage = document.getElementById('deckStage');
    if(stage && !document.getElementById('picHost')){
      const host = document.createElement('div');
      host.id = 'picHost';
      host.className = 'pic-host';
      stage.appendChild(host);
    }
    renderPic();
    if(mainEl){ mainEl.classList.add('pic-lock'); mainEl.scrollTop = 0; }
  });
}
/* ---- 弹层扇形菜单：点开后可滑到某一项高亮，松手生效 ---- */
let modeFan = null;
let modeHot = -1;

function fanGeo(){
  const btn = document.querySelector('.tab[data-tab="deck"]');
  const r = btn ? btn.getBoundingClientRect() : null;
  return {
    cx: r ? r.left + r.width / 2 : window.innerWidth / 2,
    cy: r ? r.top + r.height / 2 : window.innerHeight - 40
  };
}
/* 五个模式的小图标：圆点里只放一枚符号，名字等手指压上去再浮出来 */
const MODE_ICONS = {
  card: '<rect x="4" y="4" width="16" height="16" rx="3.4"/><path d="M4 15.5l4.6-3.6 3.4 2.6 3-2.4L20 15.5"/>',
  word: '<text x="12" y="16.8" text-anchor="middle" font-size="13.5" font-weight="700" font-family="var(--mono)" fill="currentColor" stroke="none">A</text>',
  zh:   '<text x="12" y="16.4" text-anchor="middle" font-size="12.5" font-weight="700" font-family="var(--sans)" fill="currentColor" stroke="none">文</text>',
  img:  '<rect x="3.6" y="5" width="16.8" height="14" rx="3"/><circle cx="8.6" cy="9.6" r="1.5"/><path d="M4.4 16.4l4.4-3.4 3.2 2.4 3-2.3 4.6 3.3"/>',
  mix:  '<path d="M3.4 7.6h4.2l3.2 4.4 3.2 4.4h4"/><path d="M16.6 4.6 20 6.9l-3.4 2.3"/><path d="M3.4 16.4h4.2l2.4-3.3"/>'
};

function openModeSheet(){
  closeModeSheet(true);
  const g = fanGeo();
  const keys = Object.keys(MODES);
  const n = keys.length;
  /* 刷词按钮在底栏最左，圆弧向上偏右展开：竖直 → 水平，共 85° */
  const A0 = 85, A1 = 0;
  modeFan = document.createElement('div');
  modeFan.className = 'mode-fan';
  modeFan.innerHTML = '<div class="fan-mask"></div>' + keys.map((key, i) =>
    '<button class="fan-item' + (key === deckMode ? ' cur' : '') + '" type="button" data-mode="' + key +
      '" aria-label="' + MODES[key].label + '" style="left:0;top:0;visibility:hidden">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        MODE_ICONS[key] + '</svg>' +
    '</button>'
  ).join('') + '<div class="fan-tip" id="fanTip" aria-hidden="true"></div>';
  document.body.appendChild(modeFan);
  document.body.classList.add('mode-fan-open');

  const items = [...modeFan.querySelectorAll('.fan-item')];
  const angles = keys.map((_, i) => A0 + (A1 - A0) * (i / (n - 1)));
  const maxW = Math.max(...items.map(el => el.offsetWidth), 40);
  /* 圆点均分同一段角度：相邻两点的弦长 = 2R·sin(半个角步)，
     按「直径 + 12px 间距」反推半径，比按矩形包围盒算小一大截 */
  const rad = deg => deg * Math.PI / 180;
  const step = n > 1 ? Math.abs(angles[1] - angles[0]) : 90;
  let R = Math.max(124, (maxW + 12) / (2 * Math.sin(rad(step) / 2)));
  /* 别顶出屏幕：右侧留 52px、上方留 44px */
  R = Math.min(
    R,
    Math.max(120, window.innerWidth - 52 - g.cx),
    Math.max(120, g.cy - 44)
  );
  /* 圆弧中心抬到底栏上方：最后一个点贴近水平时也不会压到 tab 栏，
     否则底边夹紧会把点推到同一条线上、挤成一团 */
  const oy = g.cy - 26;

  items.forEach((el, i) => {
    const a = rad(angles[i]);
    const x = Math.min(window.innerWidth - 50, Math.max(50, g.cx + Math.cos(a) * R));
    const y = Math.min(oy, Math.max(40, oy - Math.sin(a) * R));
    el.style.left = Math.round(x) + 'px';
    el.style.top = Math.round(y) + 'px';
    el.style.visibility = '';
  });

  modeHot = -1;
  window.addEventListener('pointermove', fanMove, { passive: true });
  window.addEventListener('pointerup', fanUp);
  window.addEventListener('pointercancel', fanUp);
  sfxPlay('panelOpen');
}
/* 手指压到哪个圆点，就在它上方浮出这个模式的名称 */
function fanHot(i){
  if(i === modeHot || !modeFan) return;
  modeHot = i;
  const items = modeFan.querySelectorAll('.fan-item');
  items.forEach((el, k) => el.classList.toggle('hot', k === i));
  const tip = document.getElementById('fanTip');
  if(tip){
    if(i >= 0){
      const r = items[i].getBoundingClientRect();
      tip.textContent = MODES[items[i].dataset.mode].label;
      tip.style.left = Math.min(window.innerWidth - 30, Math.max(30, r.left + r.width / 2)) + 'px';
      tip.style.top = (r.top - 9) + 'px';
      tip.classList.add('on');
    } else {
      tip.classList.remove('on');
    }
  }
  if(i >= 0) sfxPlay('tap');
}
function fanMove(e){
  if(!modeFan) return;
  /* 按气泡的实际位置判高亮：窄屏上 x 会被夹紧，只靠角度会错位 */
  let best = -1, bestD = 40;
  modeFan.querySelectorAll('.fan-item').forEach((el, i) => {
    const r = el.getBoundingClientRect();
    const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
    if(d < bestD){ bestD = d; best = i; }
  });
  /* 手指还压在按钮附近时不算选中，避免刚打开就误切 */
  const g = fanGeo();
  if(Math.hypot(e.clientX - g.cx, e.clientY - g.cy) < 34) best = -1;
  fanHot(best);
}
function fanUp(e){
  /* 连点打开后直接点某个圆点：没有 pointermove 也要按落点选中 */
  if(modeHot < 0 && e && e.type === 'pointerup') fanMove(e);
  const keys = Object.keys(MODES);
  const pick = modeHot;
  closeModeSheet(true);
  if(pick >= 0) setDeckMode(keys[pick]);
}
function closeModeSheet(silent){
  window.removeEventListener('pointermove', fanMove);
  window.removeEventListener('pointerup', fanUp);
  window.removeEventListener('pointercancel', fanUp);
  if(modeFan){ modeFan.remove(); modeFan = null; }
  document.body.classList.remove('mode-fan-open');
  modeHot = -1;
  if(!silent) sfxPlay('panelClose');
}
function setDeckMode(mode){
  const next = MODES[mode] ? mode : 'card';
  if(next === deckMode){ renderDeckByMode(); return; }
  deckMode = next;
  try{ localStorage.setItem(MODE_KEY, next); }catch(e){}
  renderDeckByMode();
  toast(MODES[next].label);
}

function switchTab(name){
  /* 自测改成顶栏抽屉：不再是一个独立 tab */
  if(name === 'quiz'){ openQuizLazy(); return; }
  /* 样式还没落地就先等它，再走正常的切页，避免一帧裸样式闪过去 */
  if(TAB_CSS[name] && !tabCssLoaded[name]){
    ensureTabCss(name).then(() => { tabCssLoaded[name] = true; switchTab(name); });
    return;
  }
  /* 答题到一半切走：底部导航恢复，顺手退掉那条历史记录 */
  if(name !== 'exam' && examInRun){
    examInRun = false;
    examChrome(false);
    if(history.state && history.state.examRun) history.back();
  }
  if(typeof closeQuiz === 'function') closeQuiz();
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const view = document.getElementById('view-' + name);
  if(view) view.classList.add('active');
  if(name === 'lib') openLibTab();
  if(name === 'roots') openRootsTab();
  if(name === 'exam') openExamTab();
  if(name === 'stat') renderStat();
  if(name !== 'lib' && typeof hardCloseLib === 'function') hardCloseLib();
  const main = document.querySelector('.main');
  if(main){
    main.scrollTop = 0;
    main.classList.toggle('lib-on', name === 'lib');
    /* 题目页是一屏排好的，禁止主容器滚动：点选项时浏览器把按钮滚进视野会让整页跳一下 */
    main.classList.toggle('pic-lock', name === 'deck' && deckMode !== 'card');
  }
  syncKeyboardBar();
}

/* 词库页：脚本与样式按需加载，取完再渲染；先摆一行占位 */
function openLibTab(){
  if(typeof renderLib === 'function'){
    renderLib();
    /* 从别的页回到字母墙，从第一张样本看起 */
    const lg = document.getElementById('libGrid');
    if(lg) lg.scrollTop = 0;
    return;
  }
  const view = document.getElementById('view-lib');
  if(!view) return;
  if(!view.firstChild) view.innerHTML = '<p class="view-loading">载入词库…</p>';
  ensureLib().then(ok => {
    if(!view.classList.contains('active')) return;   /* 加载中已经切走了 */
    if(!ok){ view.innerHTML = '<p class="view-loading">词库没加载下来，检查网络后再点一次「词库」</p>'; return; }
    renderLib();
    const lg = document.getElementById('libGrid');
    if(lg) lg.scrollTop = 0;
  });
}

/* 词根页：脚本与样式都按需加载，取完再渲染；先摆一行占位 */
function openRootsTab(){
  const view = document.getElementById('view-roots');
  if(!view) return;
  if(typeof renderRoots === 'function'){ renderRoots(); return; }
  if(!view.firstChild) view.innerHTML = '<p class="view-loading">载入词根图谱…</p>';
  ensureRoots().then(ok => {
    if(!view.classList.contains('active')) return;   /* 加载中已经切走了 */
    if(ok) renderRoots();
    else view.innerHTML = '<p class="view-loading">词根图谱没加载下来，检查网络后再点一次「词根」</p>';
  });
}

/* 期末页：样式、逻辑、题库数据都按需加载，取完再渲染；先摆一行占位，不让页面空着 */
function openExamTab(){
  const view = document.getElementById('view-exam');
  if(!view) return;
  if(window.EXAM_DATA){ renderExam(); return; }
  if(!view.firstChild) view.innerHTML = '<p class="view-loading">载入题库…</p>';
  ensureExam().then(ok => {
    if(!view.classList.contains('active')) return;   /* 加载中已经切走了 */
    if(ok) renderExam();
    else view.innerHTML = '<p class="view-loading">题库没加载下来，检查网络后再点一次「期末」</p>';
  });
}

/* 连续点击底部「刷词」切换到图片模式 / 卡片模式 */
const DECK_TAP_GAP = 400;
let lastDeckTap = 0;

document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    /* 连点两下「刷词」打开模式扇：第一下照常切页，400ms 内的第二下开面板 */
    if(btn.dataset.tab === 'deck'){
      const now = Date.now();
      if(now - lastDeckTap <= DECK_TAP_GAP){
        lastDeckTap = 0;
        openModeSheet();
        return;
      }
      lastDeckTap = now;
    } else {
      lastDeckTap = 0;   /* 点了别的页，连点计数作废 */
    }
    sfxPlay('tap');
    switchTab(btn.dataset.tab);
  });
});

/* 顶栏自测按钮：展开 / 收起抽屉 */
const quizToggleBtn = document.getElementById('quizToggle');
if(quizToggleBtn){
  quizToggleBtn.addEventListener('click', () => {
    if(quizOpen) closeQuiz(); else openQuizLazy();
  });

  /* 下拉把手：向下拖 14px 直接展开自测，轻点仍按点击处理 */
  let grabY = null;
  quizToggleBtn.addEventListener('pointerdown', (e) => {
    grabY = e.clientY;
    quizToggleBtn.classList.add('dragging');
  });
  quizToggleBtn.addEventListener('pointermove', (e) => {
    if(grabY == null) return;
    if(e.clientY - grabY > 14){
      grabY = null;
      quizToggleBtn.classList.remove('dragging');
      if(!quizOpen) openQuizLazy();
    }
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(type => {
    quizToggleBtn.addEventListener(type, () => {
      grabY = null;
      quizToggleBtn.classList.remove('dragging');
    });
  });
}

/* 贡献墙：点一格看当天的刷词记录 */
document.getElementById('view-stat').addEventListener('click', (e) => {
  const cell = e.target.closest('.cw-cell[data-day]');
  if(!cell) return;
  const n = Number(cell.dataset.n || 0);
  const p = cell.dataset.day.split('-');
  toast(Number(p[1]) + '月' + Number(p[2]) + '日 · ' + (n ? '刷了 ' + n + ' 个词' : '没有记录'));
});

/* 刷词：朗读 / 三档反馈 / 重开一轮 / 点按翻面 */
document.getElementById('view-deck').addEventListener('click', (e) => {
  if(suppressTap){ suppressTap = false; return; }
  if(spellSuppressTap){ spellSuppressTap = false; return; }
  if(e.target.closest('#deckScope')){
    e.preventDefault(); e.stopPropagation();
    toggleDeckPick();
    return;
  }
  if(e.target.closest('#deckMini') || e.target.closest('#deckMask')){
    e.preventDefault(); e.stopPropagation();
    if(deckPickOpen){ closeDeckPick(); sfxPlay('panelClose'); }
    return;
  }
  const dChip = e.target.closest('[data-deck]');
  if(dChip){
    e.preventDefault(); e.stopPropagation();
    pickDeck(dChip.dataset.deck);
    return;
  }
  if(e.target.closest('[data-exam-ball]')){
    e.preventDefault(); e.stopPropagation();
    /* 期末填空球在牌架里也能点：题库还没下载就先取，取完再装卡 */
    ensureExam().then(ok => { if(ok) startExamFromShelf(); });
    return;
  }
  if(e.target.closest('#deckPick')) return; /* 面板留白处不翻面 */
  const undoBtn = e.target.closest('#undoBtn');
  if(undoBtn){
    e.preventDefault(); e.stopPropagation();
    undoLast();
    return;
  }
  if(e.target.closest('#scopeExitBtn') || e.target.closest('[data-scope-exit]')){
    e.preventDefault(); e.stopPropagation();
    exitDeckScope();
    return;
  }
  if(e.target.closest('[data-scope-again]')){
    e.preventDefault(); e.stopPropagation();
    replayDeckScope();
    return;
  }
  if(e.target.closest('[data-exam-deck-again]')){
    e.preventDefault(); e.stopPropagation();
    examDeckRestart();
    return;
  }
  const exOpt = e.target.closest('[data-ex-deck-opt]');
  if(exOpt){
    e.preventDefault(); e.stopPropagation();
    examDeckAnswer(Number(exOpt.dataset.exDeckOpt), exOpt);
    return;
  }
  if(e.target.closest('[data-exam-deck-exit]')){
    e.preventDefault(); e.stopPropagation();
    exitExamDeck();
    return;
  }
  const rateBtn = e.target.closest('[data-rate]');
  if(rateBtn){
    e.preventDefault(); e.stopPropagation();
    rateBtn.classList.add('stamp');
    rateBtn.addEventListener('animationend', () => rateBtn.classList.remove('stamp'), {once:true});
    advance(Number(rateBtn.dataset.rate));
    return;
  }
  if(e.target.closest('#sfxBtn')) return; /* 音效开关交给 document 级委托，不参与翻面 */
  if(e.target.closest('#hideGlossBtn')) return; /* 遮住答案开关同样走 document 级委托 */
  if(e.target.closest('[data-review]')){
    e.preventDefault(); e.stopPropagation();
    startReviewToday();
    return;
  }
  const tabGo = e.target.closest('[data-tabgo]');
  if(tabGo){
    e.preventDefault(); e.stopPropagation();
    switchTab(tabGo.dataset.tabgo);
    return;
  }
  const restart = e.target.closest('[data-restart]');
  if(restart){ e.preventDefault(); deckScoped = false; deckBackup = null; deckScopeLabel = ''; queue = buildQueue(true); pos = 0; savePos(); undoSnap = null; (typeof redrawDeck === 'function' ? redrawDeck : renderDeckShell)(); return; }
  const sp = e.target.closest('[data-speak]');
  if(sp){
    e.preventDefault(); e.stopPropagation();
    const card = sp.closest('.swipe-card');
    speakWord(card ? card.dataset.word : '', sp);
    return;
  }
  if(e.target.closest('.mini-card')) return; /* 词卡链接照常跳转 */
  const sTile = e.target.closest('.spell-tile');
  if(sTile){
    e.preventDefault(); e.stopPropagation();
    const box = sTile.closest('.spell-block');
    if(box && box.dataset.solved !== '1'){
      if(sTile.closest('.spell-slot')) moveTileToTray(sTile);
      else {
        const slot = box.querySelector('.spell-slot:not(.filled)');
        if(slot) moveTileToSlot(sTile, slot);
      }
    }
    return;
  }
  if(e.target.closest('.spell-slot')){ e.preventDefault(); e.stopPropagation(); return; }
  if(e.target.closest('[data-flip]')){ e.preventDefault(); e.stopPropagation(); }
  const card = e.target.closest('.swipe-card');
  if(card){
    /* 题卡走自己的翻面逻辑：翻回正面时顺手清掉上次判题痕迹 */
    if(card.classList.contains('deck-exam')){ examDeckFlip(); return; }
    card.classList.toggle('flipped');
    sfxPlay('flip');
  }
});

/* 点面板与卡组名以外的地方，收起牌组选择 */
document.addEventListener('click', (e) => {
  if(!deckPickOpen) return;
  if(e.target.closest('#deckPick') || e.target.closest('#deckScope')) return;
  closeDeckPick();
});

/* ============================================================
   背面拼写：单词有几个字母就几个格子，下方字母块拖动/点按排布
   ============================================================ */
let spellSuppressTap = false;
let spellDrag = null;

function shuffleWord(word){
  const a = word.split('');
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  if(a.join('') === word && a.length > 1){
    const t = a[0]; a[0] = a[1]; a[1] = t;
  }
  return a;
}

function spellBlockHtml(word){
  const w = word.toLowerCase();
  const n = w.length;
  /* 一行最多 7 个格子，超过就折行且各行尽量均分（11 个 → 6+5） */
  const rows = Math.ceil(n / 7);
  const cols = Math.ceil(n / rows);
  const slotArr = Array.from({length: n}, () => '<span class="spell-slot"></span>');
  let slotHtml = '';
  for(let i = 0; i < n; i += cols){
    slotHtml += '<div class="spell-row">' + slotArr.slice(i, i + cols).join('') + '</div>';
  }
  const tiles = shuffleWord(w).map((ch) =>
    '<button class="spell-tile" type="button" data-ch="' + esc(ch) + '">' + esc(ch) + '</button>'
  ).join('');
  return '<div class="spell-slots">' + slotHtml + '</div>' +
    '<div class="spell-tiles">' + tiles + '</div>' +
    '<p class="fill-msg" role="status"></p>';
}

function syncSpellSlots(box){
  box.querySelectorAll('.spell-slot').forEach((s) => {
    s.classList.toggle('filled', !!s.querySelector('.spell-tile'));
  });
}

/* 把字母块放进格子：目标格已有字母则交换（来源是托盘时，原字母退回托盘） */
function moveTileToSlot(tile, slot){
  const box = slot && slot.closest('.spell-block');
  if(!box || !tile || box.dataset.solved === '1') return;
  if(slot.querySelector('.spell-tile') === tile) return;
  const fromSlot = tile.closest('.spell-slot');
  const prev = slot.querySelector('.spell-tile');
  if(prev){
    if(fromSlot) fromSlot.appendChild(prev);
    else box.querySelector('.spell-tiles').appendChild(prev);
  }
  slot.appendChild(tile);
  syncSpellSlots(box);
  sfxPlay('drop');
  autoCheckSpell(box);
}

function moveTileToTray(tile){
  const box = tile && tile.closest('.spell-block');
  if(!box || box.dataset.solved === '1') return;
  box.querySelector('.spell-tiles').appendChild(tile);
  syncSpellSlots(box);
  autoCheckSpell(box);
}

function autoCheckSpell(box){
  if(!box || box.dataset.solved === '1') return;
  const word = (box.dataset.spellWord || '').toLowerCase();
  const msg = box.querySelector('.fill-msg');
  const slots = Array.from(box.querySelectorAll('.spell-slot'));
  box.classList.remove('ok', 'bad');
  if(!slots.length || slots.some((s) => !s.querySelector('.spell-tile'))){
    if(msg) msg.textContent = '';
    return;
  }
  const ans = slots.map((s) => s.querySelector('.spell-tile').dataset.ch).join('');
  void box.offsetWidth; /* 重排一次，错误抖动动画可重复触发 */
  if(ans === word){
    box.classList.add('ok');
    box.dataset.solved = '1';
    if(msg) msg.textContent = '✓ 拼写正确 · ' + word;
    sfxPlay('ok');
  } else {
    box.classList.add('bad');
    if(msg) msg.textContent = '✗ 顺序不对 · 再调整一下';
    sfxPlay('bad');
  }
}

function slotAtPoint(x, y, box){
  const el = document.elementFromPoint(x, y);
  if(!el) return null;
  const slot = el.closest('.spell-slot');
  return (slot && box.contains(slot)) ? slot : null;
}

/* 拖动：按下字母块生成跟随手指的幽灵块，松手落到格子或退回托盘 */
document.addEventListener('pointerdown', (e) => {
  const tile = e.target.closest('.spell-tile');
  if(!tile) return;
  const box = tile.closest('.spell-block');
  if(!box || box.dataset.solved === '1') return;
  if(e.pointerType === 'mouse' && e.button !== 0) return;
  const r = tile.getBoundingClientRect();
  const cs = getComputedStyle(tile);
  const ghost = tile.cloneNode(true);
  ghost.classList.add('spell-ghost');
  ghost.classList.remove('dragging');
  ghost.style.cssText = 'position:fixed;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;display:grid;place-items:center;pointer-events:none;z-index:9999;' +
    'font-family:' + cs.fontFamily + ';font-size:' + cs.fontSize + ';font-weight:' + cs.fontWeight + ';line-height:1;' +
    'color:' + cs.color + ';background:' + cs.backgroundColor + ';border:2px solid ' + cs.borderColor + ';border-radius:' + cs.borderRadius + ';' +
    'box-shadow:0 8px 18px -8px rgba(32,36,42,.45);transform:rotate(-3deg);';
  document.body.appendChild(ghost);
  spellDrag = {id:e.pointerId, tile, box, ghost, dx:e.clientX - r.left, dy:e.clientY - r.top, sx:e.clientX, sy:e.clientY, moved:false};
  tile.classList.add('dragging');
});

document.addEventListener('pointermove', (e) => {
  if(!spellDrag || e.pointerId !== spellDrag.id) return;
  const d = spellDrag;
  if(!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 9) d.moved = true;
  if(!d.moved) return;
  e.preventDefault();
  d.ghost.style.left = (e.clientX - d.dx) + 'px';
  d.ghost.style.top = (e.clientY - d.dy) + 'px';
  const slot = slotAtPoint(e.clientX, e.clientY, d.box);
  d.box.querySelectorAll('.spell-slot').forEach((s) => {
    s.classList.toggle('hot', s === slot);
  });
}, {passive:false});

function endSpellDrag(e){
  if(!spellDrag) return;
  if(e && e.pointerId !== undefined && e.pointerId !== spellDrag.id) return;
  const d = spellDrag;
  spellDrag = null;
  d.ghost.remove();
  d.tile.classList.remove('dragging');
  d.box.querySelectorAll('.spell-slot.hot').forEach((s) => s.classList.remove('hot'));
  if(!d.moved) return; /* 没有位移 → 交给 click 处理（点按填格 / 点回收回） */
  spellSuppressTap = true;
  setTimeout(() => { spellSuppressTap = false; }, 90);
  const slot = e ? slotAtPoint(e.clientX, e.clientY, d.box) : null;
  if(slot) moveTileToSlot(d.tile, slot);
  else if(d.tile.closest('.spell-slot')) moveTileToTray(d.tile);
}
document.addEventListener('pointerup', endSpellDrag);
document.addEventListener('pointercancel', endSpellDrag);

/* 手势：上滑跳过 / 右滑认识 / 左滑不认识 / 下滑有点印象 / 点按翻面 */
let dragState = null, suppressTap = false;
const HINT_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg>';
const DIR_LABEL = {up:'跳过', right:'认识', left:'不认识', down:'有点印象'};
/* 题卡跟着翻转方向走：左右是翻面，上下才换题 */
const DIR_LABEL_EXAM = {up:'下一题', right:'翻面', left:'翻面', down:'上一题'};
const DIR_LABEL_EXAM_BACK = {up:'下一题', right:'翻回正面', left:'翻回正面', down:'上一题'};

function hintDir(card, dx, dy){
  const h = card.querySelector('.dir-hint');
  if(!h) return;
  const ax = Math.abs(dx), ay = Math.abs(dy);
  if(Math.max(ax, ay) < 16){ h.classList.remove('show'); return; }
  const dir = ax > ay ? (dx > 0 ? 'right' : 'left') : (dy < 0 ? 'up' : 'down');
  const exam = card.classList.contains('deck-exam');
  const label = (exam ? (card.classList.contains('flipped') ? DIR_LABEL_EXAM_BACK : DIR_LABEL_EXAM) : DIR_LABEL)[dir];
  if(h.dataset.dir !== dir || h.dataset.label !== label){
    h.dataset.dir = dir;
    h.dataset.label = label;
    h.innerHTML = '<span class="dh-ico">' + HINT_ARROW + '</span>' + label;
  }
  h.classList.add('show');
}
function hideHint(card){
  const h = card.querySelector('.dir-hint');
  if(h) h.classList.remove('show');
}

const deckView = document.getElementById('view-deck');
deckView.addEventListener('pointerdown', (e) => {
  if(e.pointerType === 'touch') return; /* 触屏走下面的 touch 事件，pointer 在手机上会被原生滚动打断 */
  const card = e.target.closest('.swipe-card');
  if(!card) return;
  if(e.target.closest('.rate') || e.target.closest('.mini-card') || e.target.closest('.speak') || e.target.closest('[data-flip]')) return;
  /* 选项上也允许起手拖动：位移超过阈值就算滑卡，点按不动才算选答案 */
  /* 背面拼写块的拖动/点按交给 spellDrag 处理，不参与切卡手势 */
  if(e.target.closest('.spell-tile') || e.target.closest('.spell-slot')) return;
  /* 背面：仍记录起点，但只接管水平滑动；垂直方向留给 back-body 原生滚动 */
  const back = card.classList.contains('flipped') && !!e.target.closest('.face.back');
  dragState = {id:e.pointerId, card, x:e.clientX, y:e.clientY, dx:0, dy:0, moved:false, back, fired:false,
    onOpt:!!e.target.closest('[data-ex-deck-opt]')};
  if(!back || card.classList.contains('deck-exam')) card.style.transition = 'none';
});
deckView.addEventListener('pointermove', (e) => {
  if(!dragState || e.pointerId !== dragState.id) return;
  const st = dragState;
  st.dx = e.clientX - st.x;
  st.dy = e.clientY - st.y;
  if(!st.moved && Math.hypot(st.dx, st.dy) > 8) st.moved = true;
  if(!st.moved) return;
  if(st.back){
    /* 单词卡背面不做位移反馈，只在横向明显滑动时切卡；纵向交给浏览器滚动 */
    if(!st.card.classList.contains('deck-exam')){
      if(!st.fired && Math.abs(st.dx) > Math.abs(st.dy) && Math.abs(st.dx) > 55){
        st.fired = true;
        advance(st.dx > 0 ? 2 : 0, st.dx > 0 ? 'right' : 'left');
      }
      return;
    }
  }
  st.cardDrag = true;
  st.card.style.transform = 'translate(' + st.dx + 'px,' + st.dy + 'px) rotate(' + (st.dx / 45) + 'deg)';
  hintDir(st.card, st.dx, st.dy);
});
/* 触屏单独接管：手机上原生滚动会让 pointermove 中途断掉，改用 touch 事件才滑得动 */
deckView.addEventListener('touchstart', (e) => {
  if(e.touches.length !== 1 || dragState) return;
  const card = e.target.closest('.swipe-card');
  if(!card) return;
  if(e.target.closest('.rate') || e.target.closest('.mini-card') || e.target.closest('.speak') || e.target.closest('[data-flip]')) return;
  /* 选项上也允许起手拖动：位移超过阈值就算滑卡，点按不动才算选答案 */
  if(e.target.closest('.spell-tile') || e.target.closest('.spell-slot')) return;
  const t = e.touches[0];
  const back = card.classList.contains('flipped') && !!e.target.closest('.face.back');
  dragState = {id:'touch', card, x:t.clientX, y:t.clientY, dx:0, dy:0, moved:false, back, fired:false,
    onOpt:!!e.target.closest('[data-ex-deck-opt]')};
  if(!back || card.classList.contains('deck-exam')) card.style.transition = 'none';
}, {passive:true});
deckView.addEventListener('touchmove', (e) => {
  if(!dragState || dragState.id !== 'touch' || e.touches.length !== 1) return;
  const st = dragState;
  const t = e.touches[0];
  st.dx = t.clientX - st.x;
  st.dy = t.clientY - st.y;
  if(!st.moved && Math.hypot(st.dx, st.dy) > 8) st.moved = true;
  if(!st.moved) return;
  if(st.back){
    /* 单词卡背面纵向留给阅读滚动，只有明显横向才切题 */
    if(!st.card.classList.contains('deck-exam')){
      if(Math.abs(st.dx) <= Math.abs(st.dy)) return;
      e.preventDefault();
      if(!st.fired && Math.abs(st.dx) > 55){
        st.fired = true;
        advance(st.dx > 0 ? 2 : 0, st.dx > 0 ? 'right' : 'left');
      }
      return;
    }
    /* 题卡背面：纵向还能滚就先让浏览器滚，滚到头再整张跟手 */
    const body = st.card.querySelector('.back-body');
    const vertical = Math.abs(st.dy) > Math.abs(st.dx);
    if(body && vertical && body.scrollHeight > body.clientHeight + 4){
      const atTop = body.scrollTop <= 0;
      const atBottom = body.scrollTop + body.clientHeight >= body.scrollHeight - 2;
      if((st.dy > 0 && !atTop) || (st.dy < 0 && !atBottom)) return;
    }
  }
  e.preventDefault();
  st.cardDrag = true;
  st.card.style.transform = 'translate(' + st.dx + 'px,' + st.dy + 'px) rotate(' + (st.dx / 45) + 'deg)';
  hintDir(st.card, st.dx, st.dy);
}, {passive:false});
deckView.addEventListener('touchend', () => { if(dragState && dragState.id === 'touch') endDrag(); });
deckView.addEventListener('touchcancel', () => { if(dragState && dragState.id === 'touch') endDrag(); });

function endDrag(e){
  if(!dragState) return;
  /* 触屏状态只由 touchend 收尾，别被同一手势的 pointerup 抢先处理 */
  if(dragState.id === 'touch' && e && e.type && e.type.indexOf('pointer') === 0) return;
  const {card, dx, dy, moved, back, onOpt, fired, cardDrag} = dragState;
  const freeBack = back && card.classList.contains('deck-exam');
  dragState = null;
  if(!back || freeBack){
    card.style.transition = '';
    card.style.transform = '';
    hideHint(card);
  }
  if(!moved) return; /* 没有位移 → 交给 click 判定为点按翻面 */
  if(back && !freeBack){
    /* 单词卡背面有位移就不当点按：横向已切卡，纵向是滚动，都不该翻回正面 */
    suppressTap = true;
    setTimeout(() => { suppressTap = false; }, 80);
    return;
  }
  if(back && !cardDrag){
    /* 刚才是在背面上滚动内容，没拖动卡片：不当点按，也不翻面 */
    suppressTap = true;
    setTimeout(() => { suppressTap = false; }, 80);
    return;
  }
  const TH = 70;
  const ax = Math.abs(dx), ay = Math.abs(dy);
  /* 从选项上起手：只有真滑出阈值才吃掉这一下，微抖仍按点选处理 */
  if(!onOpt || ax > TH || ay > TH){
    suppressTap = true;
    setTimeout(() => { suppressTap = false; }, 80);
  }
  if(fired) return; /* 触屏滑动中途已经切过卡，松手不再切一次 */
  if(card.classList.contains('deck-exam')){
    /* 题卡：左右翻面、上下换题，全程跟手，松手才结算 */
    if(ax > ay){
      if(ax > TH) examDeckFlip();
    } else if(ay > TH){
      if(dy < 0) examDeckNext(); else examDeckPrev();
    }
    return;
  }
  if(ax > ay){
    if(ax > TH) advance(dx > 0 ? 2 : 0, dx > 0 ? 'right' : 'left');
  } else if(ay > TH){
    advance(dy < 0 ? null : 1, dy < 0 ? 'up' : 'down');
  }
}
window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', endDrag);

/* 手机返回键 / 浏览器后退：面板开着就先收面板，不直接退出页面。
   这条历史记录是我们压的，返回键已经把它吃掉，所以这里只关面板、不再 back() */
window.addEventListener('popstate', () => {
  /* 期末答题中按手机返回键：回到题库首页，不退出页面。
     这条记录是我们压的，返回键已经把它吃掉，所以这里不再 back() */
  if(examInRun){
    examInRun = false;
    examChrome(false);
    renderExam();
    examRestoreListScroll();   /* 手机返回键同样回到进题前的滚动位置 */
    examFlashEntry();          /* 并让刚才那一项闪一下 */
    return;
  }
  /* 自己点遮罩/选牌组关闭时退记录，这一次 popstate 不处理，
     否则快速再点开会被它顺手关掉 */
  if(pickIgnorePop){ pickIgnorePop--; return; }
  /* 自测抽屉自己收回时压下的历史记录，同样忽略 */
  if(quizPopIgnore){ quizPopIgnore--; return; }
  /* 自测抽屉开着时按返回键：先收起抽屉 */
  if(quizOpen){
    if(typeof closeQuiz === 'function') closeQuiz();
    return;
  }
  if(!deckPickOpen){
    /* 翻卡中按手机返回键：退回原来的刷词队列，不退出页面 */
    if(deckExam) exitExamDeck();
    return;
  }
  pickHistory = false;
  closeDeckPick();
  sfxPlay('panelClose');
});

/* 自测 */
document.getElementById('quizSheet').addEventListener('click', (e) => {
  if(e.target.closest('[data-quiz-close]')){
    if(typeof closeQuiz === 'function') closeQuiz();
    return;
  }
  if(e.target.closest('[data-hint]')){
    const hint = document.getElementById('qHint');
    if(hint) hint.hidden = false;
    const btn = e.target.closest('[data-hint]');
    if(btn) btn.style.display = 'none';
    return;
  }
  if(e.target.closest('[data-quiz-retry]')){
    if(typeof retryQuizLoad === 'function') retryQuizLoad();
    return;
  }
  if(e.target.closest('[data-quiz-again]')){ startQuiz(); return; }
  if(e.target.closest('[data-quiz-back]')){ switchTab('deck'); return; }
  const submit = e.target.closest('#qSubmit');
  if(submit){ if(quiz.answered) quizNext(); else quizCheck(); }
});

/* ============================================================
   手机键盘：键入时收起底栏
   键盘弹出会让可视高度变矮，底栏会被一起顶到键盘上方；
   这里在输入框获得焦点（键盘弹出）时收起底栏，失焦后恢复
   ============================================================ */
function syncKeyboardBar(){
  const app = document.querySelector('.app');
  if(!app) return;
  const phoneLike = window.innerWidth < 520 ||
    (window.matchMedia && window.matchMedia('(pointer:coarse)').matches);
  const ae = document.activeElement;
  const typing = phoneLike && !!ae &&
    (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.isContentEditable);
  app.classList.toggle('kb-typing', typing);
}
document.addEventListener('focusin', syncKeyboardBar, true);
document.addEventListener('focusout', () => setTimeout(syncKeyboardBar, 0), true);

/* ============================================================
   启动
   ============================================================ */
const restored = restoreQueue();
queue = restored.queue;
pos = restored.pos;
deckScopeLabel = restored.label || '';   /* 复习模式等非分组的卡组名跟着存档回来 */
savePos();          /* 把队列与当前下标同步回存档 */
renderDeckByMode();
refreshHeader();

/* 首屏画完再空闲取另外两页的样式与自测脚本：点进去时通常已经就位，不占首屏带宽 */
const idleWarm = () => { ensureTabCss('stat'); ensureQuizJs(); };
if('requestIdleCallback' in window) requestIdleCallback(idleWarm, {timeout: 2500});
else setTimeout(idleWarm, 900);
