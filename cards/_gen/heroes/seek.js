'use strict';
/* 眉头：地平线（车头前那道停车线），字母一个一个被翻出来，从下往上顶。
   浅底卡：字母深墨与靛蓝、赭交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'seek',
  art: 'horizon',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2'], step: 0.1 }
});
