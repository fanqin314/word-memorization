'use strict';
/* 眉头：双线框（并排两只杯子的桌面与杯底线），字母一颗颗弹出来，像一套里取出的两只。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'similar',
  art: 'frame',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent'], step: 0.045 }
});
