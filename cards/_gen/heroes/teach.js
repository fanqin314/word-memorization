'use strict';
/* 眉头：地平线（地板与地毯的那条边），字母一颗颗冒出来，像一步步学会。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'teach',
  art: 'horizon',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-3', '--hero-word'], step: 0.09 }
});
