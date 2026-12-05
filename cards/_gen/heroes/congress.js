'use strict';
/* 眉头：门拱（议事厅的拱顶与主席台），字母像表决一样逐个压下来。
   深底卡：accent 一调暗就与背景同调，字母色改用实色浅金 / 浅青 / 米白。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'congress',
  art: 'arch',
  letters: { preset: 'stamp', colors: ['#FFF8EC', '#E0BC7C', '#FFF8EC', '#9CC0CC', '#FFF8EC', '#D08E8E', '#FFF8EC', '#E0BC7C'], step: 0.065 }
});
