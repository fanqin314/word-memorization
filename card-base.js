/* ==========================================================================
   card-base.js —— 单词卡公共脚本（44 张卡共享）
   --------------------------------------------------------------------------
   卡片只需在 <body data-word="单词"> 上声明单词，其余交互全部自动接管：
     · 阅读进度条        .progress-bar#progressBar
     · 分段入场          .reveal / .reveal-left / .reveal-right / .reveal-scale
     · 辨析表逐行出现     .compare-table
     · 打卡逐个出现       .review-grid > .review-day
     · 填空点击显示答案   .blank
     · 朗读              #speakBtn / #ipaBtn
     · 造句本地保存       #mySentence / #saveBtn / #clearBtn / #savedMsg
     · 复习打卡持久化     .review-day[data-day]
   存储键沿用 <单词>_sentence 与 <单词>_review，与旧卡片数据兼容。
   ========================================================================== */
(function () {
  'use strict';

  var body = document.body;
  var WORD = (body.getAttribute('data-word') || (document.title.split('·')[0] || '')).trim();
  if (!WORD) return;

  /* ---------- 阅读进度条 ---------- */
  var progressBar = document.getElementById('progressBar');
  if (progressBar) {
    var progressMax = 1, progressTick = 0;
    var measureProgress = function () {
      var h = document.documentElement;
      progressMax = Math.max(1, h.scrollHeight - h.clientHeight);
    };
    var paintProgress = function () {
      progressTick = 0;
      var h = document.documentElement;
      progressBar.style.width = Math.min(100, h.scrollTop / progressMax * 100) + '%';
    };
    var queueProgress = function () {
      if (progressTick) return;
      progressTick = requestAnimationFrame(paintProgress);
    };
    measureProgress();
    paintProgress();
    window.addEventListener('scroll', queueProgress, { passive: true });
    /* 图片 / 字体加载完高度会变，重新量一次；不每次滚动都读 scrollHeight */
    window.addEventListener('resize', measureProgress, { passive: true });
    window.addEventListener('load', measureProgress);
  }

  /* ---------- 分段入场 ---------- */
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
      .forEach(function (el) { revealObserver.observe(el); });

    /* ---------- 辨析表逐行 ---------- */
    var tableObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('tbody tr').forEach(function (row, i) {
            setTimeout(function () { row.classList.add('row-visible'); }, i * 120);
          });
          tableObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    var table = document.querySelector('.compare-table');
    if (table) tableObserver.observe(table);

    /* ---------- 打卡逐个 ---------- */
    var reviewDays = document.querySelectorAll('.review-day');
    var reviewGridEl = document.querySelector('.review-grid');
    if (reviewGridEl && reviewDays.length) {
      var reviewObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            reviewDays.forEach(function (day, i) {
              setTimeout(function () { day.classList.add('day-visible'); }, i * 130);
            });
            reviewObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      reviewObserver.observe(reviewGridEl);
    }
  } else {
    /* 没有 IntersectionObserver 的旧浏览器：用短间隔依次点亮，保留分段入场 */
    var seq = 0;
    var later = function (fn) {
      var delay = Math.min(seq++, 14) * 70;
      setTimeout(fn, delay);
    };
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
      .forEach(function (el) { later(function () { el.classList.add('visible'); }); });
    document.querySelectorAll('.compare-table tbody tr').forEach(function (r) {
      later(function () { r.classList.add('row-visible'); });
    });
    document.querySelectorAll('.review-day').forEach(function (d) {
      later(function () { d.classList.add('day-visible'); });
    });
  }

  /* ---------- 填空：点击显示 / 回弹 ---------- */
  document.querySelectorAll('.blank').forEach(function (b) {
    b.addEventListener('click', function () {
      this.style.transform = 'scale(1.15)';
      var self = this;
      setTimeout(function () { self.style.transform = ''; }, 180);
    });
  });

  /* ---------- 朗读：优先播预生成的发音文件，壳里没有系统 TTS 也能出声 ---------- */
  var speakBtn = document.getElementById('speakBtn');
  if (speakBtn) {
    var SPEECH_SRC = '../../mobile/audio/' + WORD.toLowerCase() + '.mp3';
    var speakAudio = null;
    var speechMiss = false;
    var ttsWarned = false;
    function speakFallback() {
      if (!('speechSynthesis' in window)) { alert('朗读音频缺失，请检查网络'); return; }
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(WORD);
      u.lang = 'en-US';
      u.rate = 0.85;
      u.onstart = function () { speakBtn.classList.add('speaking'); };
      u.onend = function () { speakBtn.classList.remove('speaking'); };
      u.onerror = function (e) {
        speakBtn.classList.remove('speaking');
        var reason = e && e.error;
        if (reason === 'interrupted' || reason === 'canceled' || ttsWarned) return;
        ttsWarned = true;
        alert('设备缺少英文语音引擎，请在系统设置里安装');
      };
      window.speechSynthesis.speak(u);
    }
    function playSpeech() {
      if (speechMiss) { speakFallback(); return; }
      if (!speakAudio) { speakAudio = new Audio(); speakAudio.preload = 'auto'; }
      var a = speakAudio, failed = false;
      var fail = function () {
        if (failed) return;
        failed = true;
        speechMiss = true; /* 没有该词音频时，下次直接走朗读，不再重复请求 */
        speakBtn.classList.remove('speaking');
        speakFallback();
      };
      try { a.pause(); } catch (e) {}
      a.onended = function () { speakBtn.classList.remove('speaking'); };
      a.onerror = fail;
      a.src = SPEECH_SRC;
      speakBtn.classList.add('speaking');
      var pr = a.play();
      if (pr && pr.catch) pr.catch(fail);
    }
    speakBtn.addEventListener('click', playSpeech);
    var ipaBtn = document.getElementById('ipaBtn');
    if (ipaBtn) ipaBtn.addEventListener('click', playSpeech);
  }

  /* ---------- 造句：本地保存 ---------- */
  var SENTENCE_KEY = WORD + '_sentence';
  var mySentence = document.getElementById('mySentence');
  if (mySentence) {
    var savedMsg = document.getElementById('savedMsg');
    var saved = '';
    try { saved = localStorage.getItem(SENTENCE_KEY) || ''; } catch (e) {}
    if (saved) mySentence.value = saved;

    var saveBtn = document.getElementById('saveBtn');
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        try {
          localStorage.setItem(SENTENCE_KEY, mySentence.value);
          if (savedMsg) {
            savedMsg.classList.add('show');
            setTimeout(function () { savedMsg.classList.remove('show'); }, 1800);
          }
        } catch (e) {
          alert('本机存储不可用，造句没有保存');
        }
      });
    }
    var clearBtn = document.getElementById('clearBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        mySentence.value = '';
        try { localStorage.removeItem(SENTENCE_KEY); } catch (e) {}
      });
    }
  }

  /* ---------- 复习打卡：持久化 ---------- */
  var REVIEW_KEY = WORD + '_review';
  var reviewState = {};
  try { reviewState = JSON.parse(localStorage.getItem(REVIEW_KEY) || '{}'); } catch (e) { reviewState = {}; }
  document.querySelectorAll('.review-day').forEach(function (day) {
    var key = day.dataset.day;
    if (!key) return;
    if (reviewState[key]) day.classList.add('done');
    day.addEventListener('click', function () {
      day.classList.toggle('done');
      reviewState[key] = day.classList.contains('done');
      try {
        localStorage.setItem(REVIEW_KEY, JSON.stringify(reviewState));
      } catch (e) {
        /* 存不下就回退，避免界面显示已打卡但记录没有写进去 */
        day.classList.toggle('done');
        reviewState[key] = !reviewState[key];
        alert('本机存储不可用，打卡没有保存');
      }
    });
  });
})();
