'use strict';
/* 眉头：方框（墙上那块亮着的屏幕与长桌的边），字母一位一位压下来，
   像一条折线一路爬上去。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'executive',
  art: 'frame',
  letters: { preset: 'drop', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-accent'], step: 0.05 }
});
