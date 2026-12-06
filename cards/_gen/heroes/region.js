'use strict';
/* 眉头：两层山脊（从高处望下去那道海岸弧与山脊），字母像地势一样一层层铺开。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'region',
  art: 'hills',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-3'], step: 0.08 }
});
