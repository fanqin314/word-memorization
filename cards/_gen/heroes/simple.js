'use strict';
/* 眉头：方框（拼图的边框），字母一块一块落进框里，落稳就不再动。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'simple',
  art: 'frame',
  letters: { preset: 'drop', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-accent'], step: 0.075 }
});
