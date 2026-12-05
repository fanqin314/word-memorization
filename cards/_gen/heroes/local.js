'use strict';
/* 眉头：刻度点阵（一条街的铺面格子），字母逐个点亮。
   band 皮肤会给大字垫 accent 底色，字母色避开 accent。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'local',
  art: 'grid',
  letters: { preset: 'type', colors: ['--cb-2', '--cb-3', '--hero-word', '--cb-3', '--hero-word'], step: 0.055 }
});
