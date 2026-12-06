'use strict';
/* 眉头：两根平行线（一左一右提着的两个包），字母从两边往中间一个一个对上来，
   像目光在两者之间来回挪。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'compare',
  art: 'frame',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2'], step: 0.06 }
});
