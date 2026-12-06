'use strict';
/* 眉头：方框（展柜那道横着的玻璃边），字母隔着线一个一个淡出来，
   像只能隔着玻璃看的东西。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'gun',
  art: 'frame',
  letters: { preset: 'fade', colors: ['--hero-word', '--cb-accent', '--hero-word'], step: 0.1 }
});
