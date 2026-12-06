'use strict';
/* 眉头：方框（法庭那面挂徽的墙与围住的高台），字母一位一位印上去，像一桩桩按规格摆好的程序。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'lawyer',
  art: 'frame',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-accent', '--cb-2', '--hero-word'], step: 0.07 }
});
