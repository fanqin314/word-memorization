'use strict';
/* 眉头：方格（一摞摞码起来的书），字母带着往下压的落势，一个压一个。
   split 皮肤的斜线会压住眉线，先关掉。 */
const { hero } = require('../hero-kit');
const h = hero({
  word: 'pressure',
  art: 'grid',
  letters: { preset: 'drop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.06 }
});
h.css = '.hero::before{display:none!important}\n' + h.css;
module.exports = h;
