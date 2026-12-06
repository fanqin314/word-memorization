'use strict';
/* 眉头：方格（货架一格格与排班表的格子），字母一格一格落下来干活，
   落稳就整排齐了。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'employee',
  art: 'grid',
  letters: { preset: 'drop', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-accent'], step: 0.07 }
});
