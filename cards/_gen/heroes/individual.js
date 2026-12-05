'use strict';
/* 眉头：方格（一人一格的位置），字母一格一格滑进来，各就各位。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'individual',
  art: 'grid',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--cb-2', '--cb-3'], step: 0.04 }
});
