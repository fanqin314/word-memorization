'use strict';
/* 眉头：拱门（攀岩墙的拱形轮廓与岩点），字母像岩点一样一个个往上凸起。
   浅底卡：字母深墨与松绿、陶土交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'opportunity',
  art: 'arch',
  letters: { preset: 'pop', colors: ['--hero-word', '--cb-c2', '--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word', '--cb-accent', '--hero-word'], step: 0.045 }
});
