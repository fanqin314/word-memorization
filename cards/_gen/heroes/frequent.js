'use strict';
/* 眉头：左右斜带（一趟趟掠过的车），字母像报站牌逐个亮起。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'frequent',
  art: 'ribbon',
  letters: { preset: 'type', colors: ['--cb-accent', '--cb-2', '--cb-3', '--hero-word'], step: 0.05 }
});
