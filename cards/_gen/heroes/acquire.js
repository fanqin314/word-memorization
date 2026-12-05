'use strict';
/* 眉头：拱形（门框那道拱），字母像被抬进来的东西，一格一格挪进门。
   浅底卡：字母深墨与苔绿、陶土交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'acquire',
  art: 'arch',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word', '--cb-c3'], step: 0.07 }
});
