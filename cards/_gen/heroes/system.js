'use strict';
/* 眉头：双线框（房屋剖面的楼层横线），字母像管线上的节点逐个亮起。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'system',
  art: 'frame',
  letters: { preset: 'type', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-3', '--cb-2', '--hero-word'], step: 0.055 }
});
