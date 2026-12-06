'use strict';
/* 眉头：方框（墙上那一排贴了标签的刻度框），字母一位一位落定，落稳就不再动——
   像读数对上了标准线。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'standard',
  art: 'frame',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-accent'], step: 0.055 }
});
