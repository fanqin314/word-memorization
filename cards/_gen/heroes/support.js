'use strict';
/* 眉头：同心波（湖面一圈圈荡开），字母自下往上托起来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'support',
  art: 'ripple',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent'], step: 0.045 }
});
