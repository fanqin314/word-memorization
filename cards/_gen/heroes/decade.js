'use strict';
/* 眉头：拱形（老树撑开的那道年轮弧），字母像一圈圈年轮，自下往上慢慢显出来。
   浅底卡：字母深墨与松绿、赭交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'decade',
  art: 'arch',
  letters: { preset: 'fade', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word'], step: 0.09 }
});
