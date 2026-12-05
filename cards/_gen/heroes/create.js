'use strict';
/* 眉头：同心波（陶轮转出来的圈），字母自下浮起像泥坯一点点长高。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'create',
  art: 'ripple',
  letters: { preset: 'rise', colors: ['--cb-accent', '--cb-2', '--hero-word', '--cb-3', '--hero-word'], step: 0.065 }
});
