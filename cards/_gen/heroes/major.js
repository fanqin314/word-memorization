'use strict';
/* 眉头：远山（塌下去那片屋顶的轮廓），字母带着往下砸的落势，一个一个落到位。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'major',
  art: 'hills',
  letters: { preset: 'drop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.085 }
});
