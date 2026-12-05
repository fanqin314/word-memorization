'use strict';
/* 眉头：方格（搬家的纸箱一格一格的封条），字母像从箱里一件件拿出来。
   浅底卡：字母深墨与橄榄、赭交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'recently',
  art: 'grid',
  letters: { preset: 'pop', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word', '--cb-c3', '--hero-word'], step: 0.05 }
});
