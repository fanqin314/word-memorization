/* 数据页 + 顶部状态条 + 轻提示 + 贡献墙 */

/* ============================================================
   数据页
   ============================================================ */
/* ============================================================
   背诵计划：顺序 / 每天词数 · 完成天数（两只联动滚轮）
   ============================================================ */
const PLAN_ROW = 32;          /* 滚轮每格高度，与 stat.css 保持一致 */
let planWheelTimer = null;
let planWheelLock = 0;        /* 程序化定位滚轮后，短暂忽略它自己的 scroll */
let planDayOpts = [];         /* [{goal, days}]：完成天数滚轮的可选档位 */

function planTodo(){
  return WORDS.filter(w => masteryOf(w.word) < 2).length;
}
/* 今天算第 1 天：今天还没刷够就先算今天的份额，已经刷够就从明天起 */
function planEstimate(goal){
  goal = goal || PLAN.goal;
  const todo = planTodo();
  const today = todayCount();
  const todayLeft = Math.max(0, goal - today);
  const doneToday = todayLeft === 0;
  let days;
  if(todo <= todayLeft) days = todo ? 1 : 0;
  else days = doneToday ? Math.ceil(todo / goal) : 1 + Math.ceil((todo - todayLeft) / goal);
  const complete = new Date();
  complete.setDate(complete.getDate() + (doneToday ? days : Math.max(0, days - 1)));
  return {todo: todo, todayLeft: todayLeft, days: days, complete: complete};
}
/* 每天词数 → 完成天数；同一天数的相邻档只留第一档，滚轮不用塞几百格 */
function planDayOptions(){
  const seen = new Set();
  const list = [];
  for(let g = PLAN_MIN; g <= PLAN_MAX; g++){
    const days = planEstimate(g).days;
    if(seen.has(days)) continue;
    seen.add(days);
    list.push({goal: g, days: days});
  }
  return list;
}
function planDayIndex(){
  const days = planEstimate().days;
  const i = planDayOpts.findIndex(o => o.days === days);
  return i < 0 ? 0 : i;
}
function planDateText(d){
  const now = new Date();
  return (d.getFullYear() !== now.getFullYear() ? d.getFullYear() + '年' : '') +
    (d.getMonth() + 1) + '月' + d.getDate() + '日';
}
function planMinutesText(){
  const m = PLAN.goal * PLAN_SEC_PER_WORD / 60;
  return m < 1 ? '不足 1 分' : (Math.round(m * 10) / 10) + ' 分';
}
function planNoteText(est){
  if(!est.todo) return '词库已经全部掌握，保持复习就好';
  return '待掌握 ' + est.todo + ' 个 · ' +
    (est.todayLeft ? '今天还剩 ' + est.todayLeft + ' 个' : '今天的量已完成');
}

/* 程序化把滚轮停到某一格；随后 250ms 内它发出的 scroll 不算用户操作 */
function scrollWheelTo(wheel, index){
  if(!wheel) return;
  planWheelLock = Date.now() + 250;
  wheel.scrollTop = Math.max(0, index) * PLAN_ROW;
}
function markPlanWheels(){
  const gw = document.getElementById('planWheel');
  if(gw){
    gw.querySelectorAll('.plan-wheel-item').forEach(el => {
      el.classList.toggle('on', Number(el.dataset.goal) === PLAN.goal);
    });
  }
  const dw = document.getElementById('planDaysWheel');
  if(dw){
    const idx = planDayIndex();
    dw.querySelectorAll('.plan-wheel-item').forEach((el, i) => el.classList.toggle('on', i === idx));
  }
}
function bindPlanWheel(){
  const gw = document.getElementById('planWheel');
  const dw = document.getElementById('planDaysWheel');
  scrollWheelTo(gw, PLAN.goal - PLAN_MIN);
  scrollWheelTo(dw, planDayIndex());
  markPlanWheels();
  const watch = (wheel, pick) => {
    if(!wheel) return;
    wheel.addEventListener('scroll', () => {
      clearTimeout(planWheelTimer);
      planWheelTimer = setTimeout(() => {
        if(!wheel.isConnected || Date.now() < planWheelLock) return;
        const items = wheel.querySelectorAll('.plan-wheel-item');
        const idx = Math.max(0, Math.min(items.length - 1, Math.round(wheel.scrollTop / PLAN_ROW)));
        pick(idx);
      }, 90);
    }, {passive: true});
  };
  watch(gw, idx => setPlanGoal(PLAN_MIN + idx, 'goal'));
  watch(dw, idx => { const opt = planDayOpts[idx]; if(opt) setPlanGoal(opt.goal, 'days'); });
}

function setPlanGoal(goal, from){
  goal = Math.min(PLAN_MAX, Math.max(PLAN_MIN, Math.round(goal) || PLAN_MIN));
  if(goal === PLAN.goal) return;
  PLAN.goal = goal;
  GOAL = goal;
  savePlan();
  refreshHeader();
  syncPlanUI(from);
}

function setPlanOrder(order){
  if(!ORDER_LABEL[order] || order === PLAN.order) return;
  PLAN.order = order;
  savePlan();
  /* 非分组状态才重建队列：正在刷某个字母组时不打断它，退出分组后生效 */
  if(!deckScoped && !animating){
    queue = buildQueue();
    pos = 0;
    undoSnap = null;
    savePos();
    redrawDeck();
  }
  syncPlanUI();
  toast('刷词顺序：' + ORDER_LABEL[order]);
}

/* 只更新数字与状态，不重建滚轮，避免滑到一半被替换掉。
   from 是这次改动的来源滚轮：来源滚轮不重新定位，免得和手势打架 */
function syncPlanUI(from){
  const est = planEstimate();
  const today = todayCount();
  const set = (id, html) => { const el = document.getElementById(id); if(el) el.innerHTML = html; };
  set('planDate', planDateText(est.complete));
  set('planTime', planMinutesText());
  set('planNote', planNoteText(est));
  document.querySelectorAll('#view-stat [data-order]').forEach(b => {
    b.classList.toggle('active', b.dataset.order === PLAN.order);
  });
  set('statTodayVal', today + '<small>/ ' + GOAL + ' 个</small>');
  set('statTodayTip', today >= GOAL ? '今天已经达标，明天记得回来。' : '每天 ' + GOAL + ' 个，刷完就收工。');
  const fill = document.getElementById('statTodayFill');
  if(fill) fill.style.width = Math.min(100, today / GOAL * 100) + '%';
  markPlanWheels();
  if(from !== 'goal') scrollWheelTo(document.getElementById('planWheel'), PLAN.goal - PLAN_MIN);
  if(from !== 'days') scrollWheelTo(document.getElementById('planDaysWheel'), planDayIndex());
}

/* 顺序按钮与两只滚轮的点击都走这一条委托，只绑一次 */
let statClickBound = false;
function onStatClick(e){
  const orderBtn = e.target.closest('[data-order]');
  if(orderBtn){
    e.preventDefault();
    e.stopPropagation();
    setPlanOrder(orderBtn.dataset.order);
    return;
  }
  const item = e.target.closest('.plan-wheel-item');
  if(!item) return;
  e.preventDefault();
  e.stopPropagation();
  const wheel = item.closest('.plan-wheel');
  if(wheel && wheel.id === 'planDaysWheel'){
    const idx = Number(item.dataset.idx);
    const opt = planDayOpts[idx];
    if(!opt) return;
    scrollWheelTo(wheel, idx);
    setPlanGoal(opt.goal, 'days');
    markPlanWheels();
    return;
  }
  const goal = Number(item.dataset.goal);
  if(!goal) return;
  scrollWheelTo(wheel, goal - PLAN_MIN);
  setPlanGoal(goal, 'goal');
  markPlanWheels();
}
function bindStatClick(){
  if(statClickBound) return;
  const view = document.getElementById('view-stat');
  if(!view) return;
  statClickBound = true;
  view.addEventListener('click', onStatClick);
}

function renderStat(){
  const view = document.getElementById('view-stat');
  const today = todayCount();
  const streak = streakDays();
  const due = WORDS.filter(w => rec(w.word).dueAt <= startOfDay(Date.now())).length;
  const m = [0,0,0];
  WORDS.forEach(w => m[masteryOf(w.word)]++);
  const stat = quizStat();
  const rate = stat.total ? Math.round(stat.right / stat.total * 100) : 0;
  const pct = n => Math.round(n / Math.max(1, WORDS.length) * 100);
  const checked = WORDS.filter(w => reviewDone(w.word) > 0).length;
  const est = planEstimate();
  planDayOpts = planDayOptions();
  const daySel = planDayIndex();
  const orderBtn = k => '<button class="seg-btn' + (PLAN.order === k ? ' active' : '') +
    '" type="button" data-order="' + k + '">' + ORDER_LABEL[k] + '</button>';
  let goalItems = '';
  for(let g = PLAN_MIN; g <= PLAN_MAX; g++){
    goalItems += '<div class="plan-wheel-item' + (g === PLAN.goal ? ' on' : '') +
      '" data-goal="' + g + '">' + g + '<small>个</small></div>';
  }
  let dayItems = '';
  planDayOpts.forEach((o, i) => {
    dayItems += '<div class="plan-wheel-item' + (i === daySel ? ' on' : '') +
      '" data-idx="' + i + '">' + o.days + '<small>天</small></div>';
  });

  view.innerHTML = '<div class="stat-grid">' +
      '<div class="tile wide plan-tile">' +
        '<span class="tk">背诵计划</span>' +
        '<div class="plan-seg" role="group" aria-label="刷词顺序">' +
          orderBtn('smart') + orderBtn('alpha') + orderBtn('random') +
        '</div>' +
        '<div class="plan-cols">' +
          '<div class="plan-col">' +
            '<span class="plan-cap">每天背单词</span>' +
            '<div class="plan-wheel-box">' +
              '<div class="plan-wheel" id="planWheel" aria-label="每天背几个单词">' +
                '<div class="plan-wheel-track">' + goalItems + '</div>' +
              '</div>' +
              '<i class="plan-wheel-band" aria-hidden="true"></i>' +
            '</div>' +
          '</div>' +
          '<div class="plan-col">' +
            '<span class="plan-cap">完成天数</span>' +
            '<div class="plan-wheel-box">' +
              '<div class="plan-wheel" id="planDaysWheel" aria-label="预计完成天数">' +
                '<div class="plan-wheel-track">' + dayItems + '</div>' +
              '</div>' +
              '<i class="plan-wheel-band" aria-hidden="true"></i>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="plan-meta">' +
          '<span class="pm"><em>完成日</em><b id="planDate">' + planDateText(est.complete) + '</b></span>' +
          '<span class="pm"><em>每天约</em><b id="planTime">' + planMinutesText() + '</b></span>' +
        '</div>' +
        '<p class="ts" id="planNote">' + planNoteText(est) + '</p>' +
      '</div>' +
      '<div class="tile wide">' +
        '<span class="tk">今日已刷</span>' +
        '<span class="tv" id="statTodayVal">' + today + '<small>/ ' + GOAL + ' 个</small></span>' +
        '<div class="mst-bar" style="margin-top:.4rem;"><span class="track">' +
          '<i class="fill" id="statTodayFill" style="width:' + Math.min(100, today / GOAL * 100) + '%;--bc:var(--ac);"></i></span></div>' +
        '<p class="ts" id="statTodayTip">' + (today >= GOAL ? '今天已经达标，明天记得回来。' : '每天 ' + GOAL + ' 个，刷完就收工。') + '</p>' +
      '</div>' +
      '<div class="tile wide cw-tile">' +
        '<span class="tk">刷词贡献墙<em class="cw-win">近 ' + CW_WEEKS + ' 周</em></span>' +
        '<div class="cw-scroll" id="cwScroll"><div class="cw-inner">' +
          '<div class="cw-months" id="cwMonths"></div>' +
          '<div class="cw-body">' +
            '<div class="cw-days"><span></span><span>一</span><span></span><span>三</span><span></span><span>五</span><span></span></div>' +
            '<div class="cw-grid" id="cwGrid"></div>' +
          '</div>' +
        '</div></div>' +
        '<div class="cw-foot">' +
          '<span class="cw-sum" id="cwSum"></span>' +
          '<span class="cw-legend">少<i class="cw-cell lv0"></i><i class="cw-cell lv1"></i><i class="cw-cell lv2"></i><i class="cw-cell lv3"></i><i class="cw-cell lv4"></i>多</span>' +
        '</div>' +
      '</div>' +
      '<div class="tile"><span class="tk">连续学习</span><span class="tv">' + streak + '<small>天</small></span>' +
        '<p class="ts">' + (streak > 1 ? '保持住，别断。' : '今天开个头。') + '</p></div>' +
      '<div class="tile"><span class="tk">待复习</span><span class="tv">' + due + '<small>个</small></span>' +
        '<p class="ts">' + (due ? '刷词时会优先出现。' : '暂时没有到期的。') + '</p></div>' +
      '<div class="tile wide"><span class="tk">掌握度分布</span>' +
        '<div class="mst-bars">' +
          '<div class="mst-bar"><span class="lab">未学</span><span class="track"><i class="fill" style="width:' + pct(m[0]) + '%;--bc:#8A8378;"></i></span><span class="num">' + m[0] + '</span></div>' +
          '<div class="mst-bar"><span class="lab">学习中</span><span class="track"><i class="fill" style="width:' + pct(m[1]) + '%;--bc:var(--amber);"></i></span><span class="num">' + m[1] + '</span></div>' +
          '<div class="mst-bar"><span class="lab">已掌握</span><span class="track"><i class="fill" style="width:' + pct(m[2]) + '%;--bc:var(--moss);"></i></span><span class="num">' + m[2] + '</span></div>' +
        '</div>' +
        '<p class="ts">共 ' + WORDS.length + ' 个词 · 已打卡 ' + checked + ' 个</p>' +
      '</div>' +
      '<div class="tile"><span class="tk">累计刷词</span><span class="tv">' + (mb.total || 0) + '<small>次</small></span>' +
        '<p class="ts">每点一次掌握度记一次</p></div>' +
      '<div class="tile"><span class="tk">自测</span><span class="tv">' + rate + '<small>%</small></span>' +
        '<p class="ts">' + stat.right + ' / ' + stat.total + ' 题 · ' + stat.rounds + ' 轮</p></div>' +
    '</div>' +
    '<p class="stat-note">数据与电脑版工作站共用同一份本机记录</p>' +
    '<div class="link-row"><a class="big-link" href="../index.html">打开电脑版工作站' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>' +
    '</a></div>';
  bindStatClick();
  bindPlanWheel();
  renderWall();
}

/* ============================================================
   顶栏 / 贡献墙 / 轻提示
   ============================================================ */
let toastTimer = null;
function toast(msg){
  const el = document.getElementById('toast');
  if(!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

/* 贡献墙：近 26 周，每列一周、每格一天；颜色深浅按当天刷词量 */
const CW_WEEKS = 26;
const CW_STEP = 13; /* 10px 方块 + 3px 间隔 */
function cwLevel(n){
  if(!n) return 0;
  if(n < 5) return 1;
  if(n < 10) return 2;
  if(n < 20) return 3;
  return 4;
}
function renderWall(){
  const host = document.getElementById('cwGrid');
  if(!host) return;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(start.getDate() - start.getDay() - (CW_WEEKS - 1) * 7);
  const todayK = keyOf(today);
  let cells = '', active = 0, total = 0;
  const marks = [];
  let lastMonth = -1, lastCol = -99;
  for(let c = 0; c < CW_WEEKS; c++){
    const col = new Date(start);
    col.setDate(start.getDate() + c * 7);
    const mth = col.getMonth();
    /* 月份标：同月只在首次出现处标一次，且与上一个标至少隔 3 列 */
    if(mth !== lastMonth && c - lastCol >= 3){
      marks.push({col: c, label: String(mth + 1) + '月'});
      lastMonth = mth; lastCol = c;
    }
    for(let r = 0; r < 7; r++){
      const d = new Date(start);
      d.setDate(start.getDate() + c * 7 + r);
      if(d > today){ cells += '<i class="cw-cell future"></i>'; continue; }
      const k = keyOf(d);
      const n = mb.days[k] || 0;
      if(n){ active++; total += n; }
      cells += '<i class="cw-cell lv' + cwLevel(n) + (k === todayK ? ' today' : '') +
          '" data-day="' + k + '" data-n="' + n + '" title="' + k + ' · ' + n + ' 个"></i>';
    }
  }
  host.innerHTML = cells;
  const monthHost = document.getElementById('cwMonths');
  if(monthHost){
    monthHost.style.width = (CW_WEEKS * CW_STEP - 3) + 'px';
    monthHost.innerHTML = marks.map(m =>
      '<span style="left:' + (m.col * CW_STEP) + 'px">' + m.label + '</span>').join('');
  }
  const sum = document.getElementById('cwSum');
  if(sum) sum.innerHTML = '共 <b>' + active + '</b> 天 · <b>' + total + '</b> 次';
  const scroller = document.getElementById('cwScroll');
  if(scroller) scroller.scrollLeft = scroller.scrollWidth; /* 默认停在最近这一周 */
}

function refreshHeader(){
  const today = todayCount();
  const num = document.getElementById('todayNum');
  const fill = document.getElementById('goalFill');
  const tip = document.getElementById('goalTip');
  const goalText = document.querySelector('.hero-bar .hk i');
  if(num) num.textContent = today;
  if(goalText) goalText.textContent = '/' + GOAL;
  if(fill) fill.style.width = Math.min(100, today / GOAL * 100) + '%';
  if(tip){
    tip.textContent = today === 0 ? '刷一张就热身'
      : today >= GOAL ? '今日达成 · 继续也不亏'
      : '再刷 ' + (GOAL - today) + ' 个就收工';
  }
  renderWall();
}
