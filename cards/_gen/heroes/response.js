'use strict';
/* 眉头：拱形（树下那片圆弧的树冠），字母像递出去的果子，一颗一颗弹出。
   浅底卡：字母深墨与松绿、赭交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'response',
  art: 'arch',
  letters: { preset: 'pop', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word', '--cb-accent', '--hero-word'], step: 0.05 }
});
