'use strict';
/* 眉头：双层远山（林间草坡），字母一个个冒出来，像东西忽然露面。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'appear',
  art: 'hills',
  letters: { preset: 'pop', colors: ['--cb-accent', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent'], step: 0.055 }
});
