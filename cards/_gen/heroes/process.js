'use strict';
/* 眉头：地平线（三步并排走过的那条线），字母自下浮起，一层层往上。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'process',
  art: 'horizon',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-3', '--cb-2', '--hero-word', '--cb-accent'], step: 0.05 }
});
