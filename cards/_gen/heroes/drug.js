'use strict';
/* 眉头：刻度点阵（药柜一格一格），字母一个个落位，像抽屉被拉开。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'drug',
  art: 'grid',
  letters: { preset: 'drop', colors: ['--cb-accent', '--hero-word', '--cb-3', '--hero-word'], step: 0.09 }
});
