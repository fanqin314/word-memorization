'use strict';
/* 眉头：方框（桥的两条主梁与横撑），字母一位一位落上去、一根根对齐。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'structure',
  art: 'frame',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-accent', '--cb-2', '--hero-word'], step: 0.055 }
});
