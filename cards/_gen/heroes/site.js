'use strict';
/* 眉头：刻度点阵（工地划出的方格网），字母逐个落位。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'site',
  art: 'grid',
  letters: { preset: 'drop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.09 }
});
