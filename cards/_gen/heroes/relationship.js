'use strict';
/* 眉头：同心波（两个人之间一圈圈荡开的线），字母缓缓淡入。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'relationship',
  art: 'ripple',
  letters: { preset: 'fade', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-2', '--cb-accent'], step: 0.02 }
});
