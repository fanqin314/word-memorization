'use strict';
/* 眉头：双层远山（菜园的垄与远坡），字母一颗颗冒出土面。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'ground',
  art: 'hills',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-3', '--hero-word', '--cb-2'], step: 0.07 }
});
