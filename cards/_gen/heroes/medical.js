'use strict';
/* 眉头：双线框（诊床与柜面两道横线），字母自下浮起，像一项项检查做上来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'medical',
  art: 'frame',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent'], step: 0.045 }
});
