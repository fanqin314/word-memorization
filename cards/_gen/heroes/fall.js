'use strict';
/* 眉头：双线框（树下与草地两道横线），字母从上面一个个掉下来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'fall',
  art: 'frame',
  letters: { preset: 'drop', colors: ['--cb-accent', '--cb-3', '--hero-word', '--cb-accent', '--hero-word'], step: 0.09 }
});
