'use strict';
/* 眉头：光柱（桌角那束窗光，一柱一柱斜切进来），字母被照亮似的浮起来。
   深底卡：字母用实色米白 / 浅金 / 浅橄榄，accent 已压暗，只作面积。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'figure',
  art: 'beam',
  letters: { preset: 'fade', colors: ['#FFF6E2', '#D8B478', '#FFF6E2', '#A9BFA6', '#FFF6E2', '#D8B478'], step: 0.07 }
});
