'use strict';
/* 眉头：方格（货架一格一格的木格），字母像箱子上贴的标签，一个一个印上去。
   浅底卡：字母深墨与松绿、赭、棕交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'stock',
  art: 'grid',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word'], step: 0.1 }
});
