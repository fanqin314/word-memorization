'use strict';
/* 眉头：刻度点阵（摊子一格一格排开的市集），字母逐个亮起，像一户户开张。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'economy',
  art: 'grid',
  letters: { preset: 'type', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent'], step: 0.045 }
});
