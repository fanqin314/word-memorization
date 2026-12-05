'use strict';
/* 眉头：刻度点阵（柜台隔出的一格格工位），字母横滑到位，像一单单事办过去。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'agency',
  art: 'grid',
  letters: { preset: 'slide', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word'], step: 0.055 }
});
