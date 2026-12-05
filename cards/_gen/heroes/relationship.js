'use strict';
/* 眉头：同心波（两个人之间一圈圈荡开的线），字母缓缓淡入。
   12 个字母若每色不同会发花，改成深墨 / 蓝 / 酒红三色循环。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'relationship',
  art: 'ripple',
  letters: { preset: 'fade', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-accent'], step: 0.035 }
});
