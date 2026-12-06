'use strict';
/* 眉头：方格（台后并排站的几个位置），字母一格一格打出来，各就各位。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'staff',
  art: 'grid',
  letters: { preset: 'type', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-accent', '--hero-word'], step: 0.09 }
});
