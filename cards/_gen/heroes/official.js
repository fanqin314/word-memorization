'use strict';
/* 眉头：双线框（卷宗与桌沿的两道横线），字母像盖章一样压下来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'official',
  art: 'frame',
  letters: { preset: 'stamp', colors: ['--cb-accent', '--hero-word', '--cb-3', '--hero-word', '--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.04 }
});
