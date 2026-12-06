'use strict';
/* 眉头：涟漪（湖面推开的几圈水纹），字母一个一个抬起来、越说越大，
   可水面还是平的——话还没被验过。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'claim',
  art: 'ripple',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--cb-2', '--hero-word'], step: 0.08 }
});
