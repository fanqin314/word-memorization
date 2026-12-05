'use strict';
/* 眉头：上下双线框（对称即平衡），split 皮肤的斜线会压住眉线，先关掉。 */
const { hero } = require('../hero-kit');
const h = hero({
  word: 'balance',
  art: 'frame',
  letters: { preset: 'slide', colors: ['--cb-accent', '--cb-3', '--cb-accent', '--cb-2', '--hero-word'], step: 0.06 }
});
h.css = '.hero::before{display:none!important}\n' + h.css;
module.exports = h;
