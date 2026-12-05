'use strict';
/* 眉头：拱形台口（舞台那圈拱），字母自下往上"起身"，迟一拍地跟上指挥。
   深底卡：字母用实色米白 / 浅金 / 浅靛，accent 压暗当拱门面积。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'power',
  art: 'arch',
  letters: { preset: 'rise', colors: ['#FFF8EC', '#D9B87A', '#FFF8EC', '#9BAFD0', '#FFF8EC'], step: 0.075 }
});
