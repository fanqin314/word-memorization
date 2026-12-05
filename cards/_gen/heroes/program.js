'use strict';
/* 眉头：双线框（桌面上摊开的相册格），字母横滑落位，像照片被拖进格子。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'program',
  art: 'frame',
  letters: { preset: 'slide', colors: ['--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-2', '--hero-word'], step: 0.05 }
});
