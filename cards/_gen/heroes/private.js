'use strict';
/* 眉头：双线框（矮墙与地面两道线），字母缓缓淡入，像院里的东西不声张。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'private',
  art: 'frame',
  letters: { preset: 'fade', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-accent', '--hero-word', '--cb-3', '--hero-word'], step: 0.06 }
});
