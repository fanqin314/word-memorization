'use strict';
/* 眉头：地平线（桌面与纸边那条线），字母自下浮起，像一行行字写上来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'author',
  art: 'horizon',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word'], step: 0.055 }
});
