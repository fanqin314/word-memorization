'use strict';
/* 眉头：拱形（车轮那道圆弧），字母沿弧一个一个拧到位，拧紧就不再动。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'determine',
  art: 'arch',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2'], step: 0.055 }
});
