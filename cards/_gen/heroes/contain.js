'use strict';
/* 眉头：双线框（一只摊开的箱盖），字母弹进各自的格子。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'contain',
  art: 'frame',
  letters: { preset: 'pop', colors: ['--cb-accent', '--cb-3', '--cb-2', '--hero-word'], step: 0.065 }
});
