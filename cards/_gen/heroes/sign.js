'use strict';
/* 眉头：涟漪（头顶压下来的那几层云），字母先淡后显，像征兆一点点看得出来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'sign',
  art: 'ripple',
  letters: { preset: 'fade', colors: ['--hero-word', '--cb-accent', '--cb-2', '--hero-word'], step: 0.06 }
});
