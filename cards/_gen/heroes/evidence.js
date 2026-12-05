'use strict';
/* 眉头：双线框（地板与墙脚的界线），字母像盖章一样压下来，一桩桩落定。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'evidence',
  art: 'frame',
  letters: { preset: 'stamp', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent', '--cb-2'], step: 0.035 }
});
