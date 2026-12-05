'use strict';
/* 眉头：左右斜带（被风推得斜过去的气流），字母带倾斜落下。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'force',
  art: 'ribbon',
  letters: { preset: 'tilt', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.055 }
});
