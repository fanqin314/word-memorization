'use strict';
/* 眉头：地平线（街口那道边线），字母带着回头的侧势一个一个歪进来，
   末两个换色——那一眼认出的瞬间。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'recognize',
  art: 'horizon',
  letters: { preset: 'tilt', colors: ['--hero-word', '--cb-3', '--hero-word', '--cb-accent'], step: 0.055 }
});
