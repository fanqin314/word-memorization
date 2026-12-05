'use strict';
/* 眉头：门拱（老窗框的拱顶），字母缓缓淡入，像翻旧照片。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'former',
  art: 'arch',
  letters: { preset: 'fade', colors: ['--cb-accent', '--hero-word', '--c2', '--hero-word', '--cb-3', '--hero-word'], step: 0.07 }
});
