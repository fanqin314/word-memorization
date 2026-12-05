'use strict';
/* 眉头：涟漪（素色桌布上那几圈浅浅的褶），字母从桌面上浮起来，配色只有墨与赭，不添花。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'simply',
  art: 'ripple',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-3', '--hero-word', '--cb-2'], step: 0.07 }
});
