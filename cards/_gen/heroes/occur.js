'use strict';
/* 眉头：斜光（窗外劈下来的那道闪电），深底卡，字母用浅实色，一个一个打出来，
   像雷声一阵一阵。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'occur',
  art: 'beam',
  letters: { preset: 'type', colors: ['#F2ECE0', '#C6AE7C', '#F2ECE0', '#9EB0C0'], step: 0.075 }
});
