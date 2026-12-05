'use strict';
/* 眉头：左右斜带（绷紧的风筝线），字母略带倾斜落下，像线被拽着。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'control',
  art: 'ribbon',
  letters: { preset: 'tilt', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-accent', '--hero-word', '--cb-3'], step: 0.05 }
});
