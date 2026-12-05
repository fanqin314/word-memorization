'use strict';
/* 眉头：地平线（桌沿那道横线，越靠边越悬），字母一个个向外倾，像要掉下去。
   深底卡：字母用实色米白 / 浅赭 / 浅青，accent 压暗只作面积。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'risk',
  art: 'horizon',
  letters: { preset: 'tilt', colors: ['#FFF8EC', '#D8B486', '#FFF8EC', '#9FBFBF'], step: 0.1 }
});
