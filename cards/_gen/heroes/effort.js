'use strict';
/* 眉头：门拱（楼梯转角的那道弧），字母自下往上顶，一格一格挪。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'effort',
  art: 'arch',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--cb-accent'], step: 0.07 }
});
