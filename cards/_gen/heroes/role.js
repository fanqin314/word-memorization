'use strict';
/* 眉头：双线框（一张长条柜台/门框），字母像一个个就位的人，啪地站到自己位置上。
   split 皮肤的斜线会压住眉线，先关掉。 */
const { hero } = require('../hero-kit');
const h = hero({
  word: 'role',
  art: 'frame',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2'], step: 0.1 }
});
h.css = '.hero::before{display:none!important}\n' + h.css;
module.exports = h;
