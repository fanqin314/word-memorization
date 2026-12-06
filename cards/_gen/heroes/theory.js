'use strict';
/* 眉头：斜光（望远镜镜筒斜着指向天空的那道光），深底卡，字母用浅实色，
   一个一个淡出来——先看很久，才敢写。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'theory',
  art: 'beam',
  letters: { preset: 'fade', colors: ['#F2ECDF', '#D8BC84', '#F2ECDF', '#A6B4BE'], step: 0.075 }
});
