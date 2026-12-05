'use strict';
/* 眉头：双线框（沙盘的边沿），字母横滑进场，像视线扫过地形。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'view',
  art: 'frame',
  letters: { preset: 'slide', colors: ['--cb-accent', '--hero-word', '--cb-3', '--hero-word'], step: 0.07 }
});
