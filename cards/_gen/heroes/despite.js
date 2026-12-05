'use strict';
/* 眉头：涟漪（横着扫过来的风雨线），字母顶着风一个一个立起来，色偏冷青。
   split 皮肤的斜线会压住眉线，先关掉。 */
const { hero } = require('../hero-kit');
const h = hero({
  word: 'despite',
  art: 'ripple',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--cb-2', '--hero-word'], step: 0.07 }
});
h.css = '.hero::before{display:none!important}\n' + h.css;
module.exports = h;
