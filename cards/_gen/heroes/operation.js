'use strict';
/* 眉头：方格（无影灯打下来的几个方格子），字母一格一格落定，各就各位、互不越界。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'operation',
  art: 'grid',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-accent'], step: 0.045 }
});
