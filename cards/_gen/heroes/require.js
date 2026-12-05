'use strict';
/* 眉头：水波纹（一壶水浇下去摊开的圈），字母像水珠一颗颗落进去。
   浅底卡：字母深墨与苔绿、陶土交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'require',
  art: 'ripple',
  letters: { preset: 'drop', colors: ['--hero-word', '--cb-accent', '--cb-c2', '--hero-word', '--cb-accent', '--hero-word', '--cb-c2'], step: 0.06 }
});
