'use strict';
/* 眉头：方格（共享单车一格一格的车位），字母一格一格亮起来，
   像扫一下、账就记上了。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'charge',
  art: 'grid',
  letters: { preset: 'pop', colors: ['--hero-word', '--cb-accent', '--cb-2', '--hero-word'], step: 0.07 }
});
