'use strict';
/* 眉头：涟漪（脚边绕过去的那道弧），字母被一个一个绕开、往侧边挪，
   像脚尖从积木边上滑过去。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'avoid',
  art: 'ripple',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--cb-3', '--hero-word'], step: 0.07 }
});
