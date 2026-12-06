'use strict';
/* 眉头：斜光（街口拐过来那道越来越近的灯），字母带着压低的侧势一个个贴进来，
   末尾两个颜色转冷——那只手已经伸过去了。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'crime',
  art: 'beam',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2'], step: 0.085 }
});
