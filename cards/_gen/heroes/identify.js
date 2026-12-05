'use strict';
/* 眉头：地平线（观鸟的野外），字母略带倾斜落下。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'identify',
  art: 'horizon',
  letters: { preset: 'tilt', colors: ['--cb-accent', '--cb-2', '--cb-3', '--hero-word'], step: 0.07 }
});
