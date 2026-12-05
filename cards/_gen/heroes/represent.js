'use strict';
/* 眉头：双线框（讲台与地面的两道线），字母缓缓淡入，像代表一个个到场。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'represent',
  art: 'frame',
  letters: { preset: 'fade', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-accent', '--hero-word', '--cb-3', '--hero-word', '--cb-2'], step: 0.035 }
});
