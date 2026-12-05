'use strict';
/* 眉头：刻度点阵（一级级升上去的台面），字母自下往上顶，一格一格爬。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'career',
  art: 'grid',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word'], step: 0.055 }
});
