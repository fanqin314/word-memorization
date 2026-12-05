'use strict';
/* 眉头：地平线（球场的边线），字母横滑进场像带球往前趟。
   split 皮肤的斜线会压住眉线，先关掉。 */
const { hero } = require('../hero-kit');
const h = hero({
  word: 'player',
  art: 'horizon',
  letters: { preset: 'slide', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-accent', '--hero-word'], step: 0.055 }
});
h.css = '.hero::before{display:none!important}\n' + h.css;
module.exports = h;
