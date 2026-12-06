'use strict';
/* 眉头：一排竖线（法庭墙上那一列条文与栏柱），字母一位一位压下来，像一句句落到纸上。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'legal',
  art: 'frame',
  letters: { preset: 'drop', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.085 }
});
