'use strict';
/* 眉头：方格（货架上一只只壶的格位），只有一个字母亮起来、其余压暗——
   这一排里只认这一只。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'particular',
  art: 'grid',
  letters: { preset: 'pop', colors: ['--cb-3', '--cb-3', '--cb-accent', '--hero-word', '--cb-3'], step: 0.045 }
});
