'use strict';
/* 眉头：刻度点阵（骨牌一格一格排开），字母横着推过去，像一张撞下一张。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'effect',
  art: 'grid',
  letters: { preset: 'slide', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--cb-accent'], step: 0.05 }
});
