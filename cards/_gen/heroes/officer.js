'use strict';
/* 眉头：地平线（公园小径与湖岸那条线），字母整齐地压下来，像队列站定。
   深底卡：字母改用实色米白 / 浅金 / 浅青，不再依赖会变暗的 accent。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'officer',
  art: 'horizon',
  letters: { preset: 'stamp', colors: ['#FFF8EC', '#DDB870', '#FFF8EC', '#9FBECC', '#FFF8EC', '#B4C79E', '#FFF8EC'], step: 0.06 }
});
