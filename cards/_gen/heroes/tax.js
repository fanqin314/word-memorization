'use strict';
/* 眉头：刻度点阵（公粮摊开的格子），字母逐个落位，像一捧捧往里倒。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'tax',
  art: 'grid',
  letters: { preset: 'type', colors: ['--cb-accent', '--hero-word', '--cb-2'], step: 0.1 }
});
