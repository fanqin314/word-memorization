'use strict';
/* 眉头：拱形（礼帽的帽檐弧），深底卡，字母用浅实色（accent 调暗后不能拿来写字），
   一个个弹出来，像花瓣涌出帽口。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'amaze',
  art: 'arch',
  letters: { preset: 'pop', colors: ['#FFF8EC', '#E3BE80', '#FFF8EC', '#C9A24E', '#FFF8EC'], step: 0.075 }
});
