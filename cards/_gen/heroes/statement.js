'use strict';
/* 眉头：一排竖线（会议室里坐着的一圈人），字母只有中间那几个亮起来——
   这屋子里现在只有一个人在说。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'statement',
  art: 'frame',
  letters: { preset: 'fade', colors: ['--cb-3', '--hero-word', '--cb-accent', '--hero-word', '--cb-3', '--cb-3'], step: 0.055 }
});
