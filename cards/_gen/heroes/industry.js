'use strict';
/* 眉头：刻度点阵（车间里排开的机床格），字母一格格落位。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'industry',
  art: 'grid',
  letters: { preset: 'drop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent', '--hero-word'], step: 0.035 }
});
