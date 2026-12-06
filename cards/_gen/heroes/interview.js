'use strict';
/* 眉头：方框（桌面两侧对坐的那道边），字母从两头一个一个对上来——
   两个人在互相看。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'interview',
  art: 'frame',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.05 }
});
