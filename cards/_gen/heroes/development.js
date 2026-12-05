'use strict';
/* 眉头：田垄起伏（一垄一垄的土），字母像插下的苗，一节一节往上长。
   band 皮肤会在字母后面垫 accent 底色块，字母只用 --hero-word / --cb-2。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'development',
  art: 'hills',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-2', '--hero-word', '--cb-2', '--hero-word', '--cb-2'], step: 0.045 }
});
