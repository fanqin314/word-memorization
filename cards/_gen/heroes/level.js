'use strict';
/* 眉头：地平线（与水面齐平的那条线），字母横着滑进来，谁也不比谁高。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'level',
  art: 'horizon',
  letters: { preset: 'slide', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-accent'], step: 0.05 }
});
