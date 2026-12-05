'use strict';
/* 眉头：刻度点阵（集市的摊位格），字母一个个往下掉，像钱从手里出去。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'spend',
  art: 'grid',
  letters: { preset: 'drop', colors: ['--cb-accent', '--hero-word', '--cb-3', '--hero-word', '--cb-2'], step: 0.07 }
});
