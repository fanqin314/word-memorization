'use strict';
/* 眉头：双线框（分隔原告席与被告席的木栏），字母像宣判一样压下去。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'court',
  art: 'frame',
  letters: { preset: 'stamp', colors: ['--cb-accent', '--hero-word', '--c2', '--hero-word'], step: 0.09 }
});
