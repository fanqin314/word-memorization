'use strict';
/* 眉头：刻度点阵（骨牌一张贴一张排开），字母横滑接上，像前一张推倒后一张。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'series',
  art: 'grid',
  letters: { preset: 'slide', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word'], step: 0.05 }
});
