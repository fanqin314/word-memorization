'use strict';
/* 眉头：双层远山（走了很久才到的那片山），字母缓缓上浮。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'eventually',
  art: 'hills',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-3', '--hero-word', '--cb-accent'], step: 0.075 }
});
