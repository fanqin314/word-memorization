'use strict';
/* 眉头：拱形（广场两侧对称的门廊），字母从正中向两边一个一个印上去，像八条路从圆心散开。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'central',
  art: 'arch',
  letters: { preset: 'stamp', colors: ['--cb-2', '--hero-word', '--cb-accent', '--hero-word', '--cb-3'], step: 0.075 }
});
