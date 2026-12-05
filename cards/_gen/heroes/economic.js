'use strict';
/* 眉头：刻度点阵（摊位与厂房排开的格子），字母横滑进场，像货在通道里走。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'economic',
  art: 'grid',
  letters: { preset: 'slide', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--cb-accent'], step: 0.05 }
});
