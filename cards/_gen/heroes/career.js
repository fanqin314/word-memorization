'use strict';
/* 眉头：刻度点阵（一级级升上去的台面），字母自下往上顶，一格一格爬。
   深底卡：字母用实色米白 / 浅金 / 浅绿 / 浅紫。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'career',
  art: 'grid',
  letters: { preset: 'rise', colors: ['#FFF8EC', '#DDBE7E', '#FFF8EC', '#B5C9A2', '#FFF8EC', '#BFA6BE'], step: 0.055 }
});
