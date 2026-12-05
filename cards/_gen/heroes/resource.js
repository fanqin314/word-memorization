'use strict';
/* 眉头：涟漪（蓄水池那几圈水纹），字母从水面一层层涌上来，色偏湖青。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'resource',
  art: 'ripple',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--cb-3', '--cb-2'], step: 0.055 }
});
