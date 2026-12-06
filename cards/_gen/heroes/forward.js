'use strict';
/* 眉头：斜光（门廊尽头透进来的那片亮），字母从左往右一路滑出来，
   肩膀都朝一头，不回头。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'forward',
  art: 'beam',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2'], step: 0.055 }
});
