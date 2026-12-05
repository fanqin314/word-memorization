'use strict';
/* 眉头：刻度点阵（一排空车位），字母逐个点亮。
   band 皮肤会给大字垫一层 accent 底色，字母色避开 accent，改用 c2/c3/墨色。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'available',
  art: 'grid',
  letters: { preset: 'type', colors: ['--cb-2', '--cb-3', '--hero-word', '--cb-3'], step: 0.055 }
});
