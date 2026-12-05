'use strict';
/* 眉头：刻度点阵（一层层码齐的货架格），字母一格一格亮起，像商品被摆上架。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'product',
  art: 'grid',
  letters: { preset: 'type', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-2'], step: 0.045 }
});
