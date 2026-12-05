'use strict';
/* 眉头：双线框（讲台与地面的两道线），字母缓缓淡入，像代表一个个到场。
   深底卡：字母用实色浅金 / 浅绿 / 浅青，避免 accent 变暗后糊进背景。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'represent',
  art: 'frame',
  letters: { preset: 'fade', colors: ['#FFF8EC', '#D9B979', '#FFF8EC', '#B7CBA4', '#FFF8EC', '#9DBBC0', '#FFF8EC', '#D9B979', '#FFF8EC'], step: 0.035 }
});
