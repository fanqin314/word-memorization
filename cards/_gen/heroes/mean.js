'use strict';
/* 眉头：地平线（桌沿与窗外那条线），字母一颗颗冒出来，像话一句句往外说。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'mean',
  art: 'horizon',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-3', '--hero-word'], step: 0.08 }
});
