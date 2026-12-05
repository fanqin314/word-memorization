'use strict';
/* 眉头：双线框（四边围住的栅栏），字母在框里逐个冒出，谁也不越界。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'within',
  art: 'frame',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.06 }
});
