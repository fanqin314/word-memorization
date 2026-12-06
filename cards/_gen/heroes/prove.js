'use strict';
/* 眉头：两层低丘（松过的土垄），字母一个一个从土里顶出来，
   像那块被挖出来的东西。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'prove',
  art: 'hills',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--cb-3', '--hero-word'], step: 0.09 }
});
