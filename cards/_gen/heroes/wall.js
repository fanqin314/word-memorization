'use strict';
/* 眉头：双线框（上下两道砖层），字母像砖块一块块压下来对齐。
   split 皮肤的斜线会压住眉线，先关掉。 */
const { hero } = require('../hero-kit');
const h = hero({
  word: 'wall',
  art: 'frame',
  letters: { preset: 'stamp', colors: ['--cb-accent', '--hero-word', '--cb-accent', '--hero-word'], step: 0.09 }
});
h.css = '.hero::before{display:none!important}\n' + h.css;
module.exports = h;
