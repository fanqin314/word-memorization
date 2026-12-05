'use strict';
/* 眉头：刻度点阵（一排空车位），字母逐个点亮。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'available',
  art: 'grid',
  letters: { preset: 'type', colors: ['--cb-accent', '--cb-3', '--cb-2'], step: 0.055 }
});
