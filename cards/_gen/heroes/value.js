'use strict';
/* 眉头：门拱（天平托盘的两道弧），字母像砝码一样压下去。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'value',
  art: 'arch',
  letters: { preset: 'drop', colors: ['--cb-accent', '--hero-word', '--cb-3', '--hero-word', '--cb-accent'], step: 0.075 }
});
