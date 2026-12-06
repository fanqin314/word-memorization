'use strict';
/* 眉头：方框（展柜那道横着的玻璃边），字母一位一位立起来，
   像剑竖在支架上。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'weapon',
  art: 'frame',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--cb-3', '--hero-word'], step: 0.085 }
});
