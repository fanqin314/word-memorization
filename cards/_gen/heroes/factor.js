'use strict';
/* 眉头：双线框（画框与柜面两道线），字母像一件件被拿起来端详，微微侧过来。
   浅底卡：字母深墨与蓝、陶土交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'factor',
  art: 'frame',
  letters: { preset: 'tilt', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word', '--cb-c3'], step: 0.07 }
});
