'use strict';
/* 眉头：刻度点阵（一条街的铺面格子），字母逐个点亮。
   band 皮肤会给大字垫 accent 18% 底色块，字母只用深墨与棕两色，不再掺浅橄榄。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'local',
  art: 'grid',
  letters: { preset: 'type', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-2', '--hero-word'], step: 0.055 }
});
