#!/usr/bin/env node
/* ==========================================================================
   audio.js —— 为卡片补齐真人发音（Word Atlas 美音，ElevenLabs Sarah）
   --------------------------------------------------------------------------
   为什么是独立模块：card-base.js 早就实现了「mobile/audio/<word>.mp3 优先、
   404 回落浏览器 TTS」，所以这里只要把文件放进目录，全部卡片自动生效，
   连一张卡都不用改。build.js 收尾会自动调用本模块，平时无需手动跑。

   用法：
     node cards/_gen/audio.js              # 扫描全部卡片词，补齐缺的
     node cards/_gen/audio.js chess piano  # 只补指定词
   作为模块：
     const { ensureAudio } = require('./audio');
     await ensureAudio(['chess','piano']);

   行为：
     · 已有文件（>1KB）跳过，不覆盖
     · atlas 未收录（404）记入 miss，运行时自动回落 TTS，属正常
     · 断网时最多等总时长上限后放弃剩余，不阻塞 build
   ========================================================================== */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const DEST = path.join(ROOT, 'mobile', 'audio');
const BASE = 'https://raw.githubusercontent.com/designfuchen/word-atlas/main/public/atlas/audio/us/';
const UA = 'Mozilla/5.0 (compatible; word-cards-audio/1.0)';

const MIN_BYTES = 1000;
const TIMEOUT_MS = 8000;
const CONCURRENCY = 6;

function destOf(w) {
  return path.join(DEST, w + '.mp3');
}

function hasAudio(w) {
  try {
    return fs.statSync(destOf(w)).size > MIN_BYTES;
  } catch (e) {
    return false;
  }
}

async function fetchOne(w) {
  if (hasAudio(w)) return 'skip';
  const url = BASE + encodeURIComponent(w) + '.mp3';
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(TIMEOUT_MS)
    });
    if (res.status === 404) return '404';
    if (!res.ok) return 'fail';
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < MIN_BYTES) return 'fail';
    const tmp = destOf(w) + '.part';
    fs.writeFileSync(tmp, buf);
    fs.renameSync(tmp, destOf(w));
    return 'ok';
  } catch (e) {
    return 'fail';
  }
}

/**
 * @param {string[]} words  词（大小写无所谓）
 * @param {{concurrency?:number, deadlineMs?:number, quiet?:boolean}} [opt]
 * @returns {Promise<{ok:string[], skip:number, miss:string[], fail:string[], timedOut:boolean}>}
 */
async function ensureAudio(words, opt) {
  const o = opt || {};
  const concurrency = o.concurrency || CONCURRENCY;
  const deadline = Date.now() + (o.deadlineMs || 60000);
  fs.mkdirSync(DEST, { recursive: true });

  const uniq = [...new Set((words || [])
    .filter(Boolean)
    .map(w => String(w).trim().toLowerCase())
    .filter(w => /^[a-z][a-z-]{1,20}$/.test(w)))];

  const res = { ok: [], skip: 0, miss: [], fail: [], timedOut: false };
  let i = 0;

  async function worker() {
    while (i < uniq.length) {
      if (Date.now() > deadline) { res.timedOut = true; return; }
      const w = uniq[i++];
      const st = await fetchOne(w);
      if (st === 'ok') res.ok.push(w);
      else if (st === 'skip') res.skip++;
      else if (st === '404') res.miss.push(w);
      else res.fail.push(w);
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, uniq.length || 1) }, worker));
  return res;
}

/* 一次性小结，供 build.js 复用 */
function summary(r) {
  if (!r) return '';
  const parts = [];
  if (r.ok.length) parts.push(`新补 ${r.ok.length} 个发音`);
  if (r.miss.length) parts.push(`${r.miss.length} 个 atlas 未收录(回落 TTS)`);
  if (r.fail.length) parts.push(`${r.fail.length} 个下载失败(可重跑)`);
  if (r.timedOut) parts.push('超时已放弃剩余');
  return parts.join('，');
}

/* --------------------------- CLI --------------------------- */
async function cli() {
  const args = process.argv.slice(2).filter(a => !a.startsWith('-'));
  let words;
  if (args.length) {
    words = args;
  } else {
    const dir = path.join(__dirname, 'words');
    words = fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => {
      try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).word; }
      catch (e) { return ''; }
    });
  }
  console.log(`扫描 ${words.length} 个词，检查 ${DEST} …`);
  const r = await ensureAudio(words, { deadlineMs: 600000 });
  console.log(`完成：${summary(r) || '全部已有'}`);
  if (r.miss.length) console.log('atlas 未收录：' + r.miss.join(' '));
  if (r.fail.length) console.log('失败：' + r.fail.join(' '));
}

if (require.main === module) {
  cli().catch(e => { console.error('✗ ' + e.message); process.exit(1); });
}

module.exports = { ensureAudio, hasAudio, summary, DEST };
