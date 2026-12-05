'use strict';
/* 眉头：双层远山（一层层退远的山谷），字母自下往上顶，像最后一步登顶。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'finally',
  art: 'hills',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-accent', '--hero-word'], step: 0.055 }
});
