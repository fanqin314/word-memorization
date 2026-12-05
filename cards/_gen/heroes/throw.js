'use strict';
/* 眉头：左右斜带（甩出去的那道弧），字母带倾斜飞出去。
   band 皮肤会给大字垫 accent 底色，字母色避开 accent。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'throw',
  art: 'ribbon',
  letters: { preset: 'tilt', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word'], step: 0.09 }
});
