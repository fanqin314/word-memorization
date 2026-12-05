'use strict';
/* 眉头：刻度点阵（规划沙盘的方格），字母横着挤进来像各自抢位置。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'issue',
  art: 'grid',
  letters: { preset: 'slide', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3'], step: 0.07 }
});
