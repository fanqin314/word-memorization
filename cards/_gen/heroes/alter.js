'use strict';
/* 眉头：方格（石板路两侧一格一格的花盆位），字母像被挪动的花盆，一个接一个滑进来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'alter',
  art: 'grid',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--cb-3', '--cb-2'], step: 0.07 }
});
