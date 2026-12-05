'use strict';
/* 眉头：两上角光束（聚焦到那只鸟），字母略带倾斜落下。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'identify',
  art: 'beam',
  letters: { preset: 'tilt', colors: ['--cb-accent', '--cb-2', '--cb-3', '--hero-word'], step: 0.07 }
});
