'use strict';
/* 眉头：刻度点阵（裁布桌上的方格尺），字母横滑到位，像布被拉平对齐。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'material',
  art: 'grid',
  letters: { preset: 'slide', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent', '--hero-word'], step: 0.04 }
});
