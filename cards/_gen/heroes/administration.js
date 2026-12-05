'use strict';
/* 眉头：刻度点阵（会议桌排开的格位），字母一格一格亮起，像一叠叠文件落位。
   14 个字母只用墨 / 蓝 / 金三色循环，节奏也收紧。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'administration',
  art: 'grid',
  letters: { preset: 'type', colors: ['--hero-word', '--cb-accent', '--cb-2'], step: 0.028 }
});
