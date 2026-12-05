'use strict';
/* 眉头：刻度点阵（排开的鸟笼格），字母一颗颗冒出来，像各就各位。
   12 个字母若每色不同会发花，只用墨 / 绿 / 橙三色循环。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'organization',
  art: 'grid',
  letters: { preset: 'pop', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2'], step: 0.03 }
});
