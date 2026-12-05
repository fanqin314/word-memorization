'use strict';
/* 眉头：门拱（台阶上方的门廊），字母像检阅一样逐个压下来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'president',
  art: 'arch',
  letters: { preset: 'stamp', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3'], step: 0.055 }
});
