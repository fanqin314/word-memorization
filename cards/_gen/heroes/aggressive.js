'use strict';
/* 眉头：铁艺门框（门内那条狗），字母带着压上来的落势，一个个印到位置上。
   split 皮肤的斜线会压住眉线，先关掉。 */
const { hero } = require('../hero-kit');
const h = hero({
  word: 'aggressive',
  art: 'frame',
  letters: { preset: 'stamp', colors: ['--cb-accent', '--hero-word', '--cb-accent', '--cb-3'], step: 0.055 }
});
h.css = '.hero::before{display:none!important}\n' + h.css;
module.exports = h;
