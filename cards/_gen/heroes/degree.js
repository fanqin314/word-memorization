'use strict';
/* 眉头：拱形（礼堂台口那道弧），字母沿着台阶一级一级升上来，越往后越亮。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'degree',
  art: 'arch',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-3', '--cb-accent', '--cb-2', '--cb-accent', '--hero-word'], step: 0.075 }
});
