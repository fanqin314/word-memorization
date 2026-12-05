'use strict';
/* 眉头：门拱（滑梯架撑起的那道弧），字母自下往上顶，像跳起来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'energy',
  art: 'arch',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word'], step: 0.06 }
});
