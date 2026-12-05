'use strict';
/* 眉头：双层远山（菜园背后的矮坡与田垄），字母一颗颗冒出来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'community',
  art: 'hills',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-3', '--hero-word', '--cb-2'], step: 0.055 }
});
