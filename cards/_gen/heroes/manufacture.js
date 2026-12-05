'use strict';
/* 眉头：刻度点阵（流水线的节拍），字母一格一格落位。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'manufacture',
  art: 'grid',
  letters: { preset: 'drop', colors: ['--hero-word', '--cb-3', '--cb-2'], step: 0.06 }
});
