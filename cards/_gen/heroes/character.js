'use strict';
/* 眉头：方格（一块块积木的格位），字母像积木一样一个个弹出来，末尾三色错开，
   就像两个孩子搭出了不一样的塔。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'character',
  art: 'grid',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3'], step: 0.045 }
});
