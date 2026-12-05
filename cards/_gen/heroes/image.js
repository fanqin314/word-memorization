'use strict';
/* 眉头：双线框（取景框的四条边），字母横滑到位，像画面被框住。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'image',
  art: 'frame',
  letters: { preset: 'slide', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3'], step: 0.07 }
});
