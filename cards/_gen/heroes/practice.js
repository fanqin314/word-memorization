'use strict';
/* 眉头：水波纹（一遍一遍摊开的圈），字母像一下一下弹出的音符。
   浅底卡：字母深墨与陶土、松绿交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'practice',
  art: 'ripple',
  letters: { preset: 'pop', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word', '--cb-accent', '--hero-word', '--cb-c2'], step: 0.06 }
});
