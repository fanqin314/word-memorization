'use strict';
/* 眉头：双层远山（小路两侧的缓坡），字母自下浮起，像一路跟着往上走。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'concern',
  art: 'hills',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent'], step: 0.045 }
});
