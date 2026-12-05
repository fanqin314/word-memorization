'use strict';
/* 眉头：双线框（门框与门槛），字母像跨进门的人，一个接一个滑进来。
   浅底卡：字母深墨与靛蓝、陶土、橄榄交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'behavior',
  art: 'frame',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word', '--cb-c3', '--hero-word'], step: 0.05 }
});
