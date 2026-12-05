'use strict';
/* 眉头：双线框（一只摊开的箱盖），字母弹进各自的格子。
   band 底色块是 accent，字母色不再用 accent，避免同色糊成一片。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'contain',
  art: 'frame',
  letters: { preset: 'pop', colors: ['--cb-2', '--cb-3', '--hero-word', '--cb-2'], step: 0.065 }
});
