'use strict';
/* 眉头：双线框（路沿与支架两道平行线），字母像零件一个个被拆下来摆好。
   浅底卡：字母深墨与青蓝、赭交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'condition',
  art: 'frame',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word', '--cb-accent', '--hero-word', '--cb-c2'], step: 0.05 }
});
