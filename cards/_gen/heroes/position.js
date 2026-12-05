'use strict';
/* 眉头：方格（屋里的地砖与墙面分格），字母像一件件家具，一格一格被安置进去。
   浅底卡：字母深墨与蓝、赭交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'position',
  art: 'grid',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word', '--cb-accent', '--hero-word', '--cb-c2'], step: 0.05 }
});
