'use strict';
/* 眉头：地平线 + 两侧小丘（伸手去够的远方），字母自下浮起。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'attempt',
  art: 'horizon',
  letters: { preset: 'rise', colors: ['--cb-accent', '--cb-3', '--hero-word', '--cb-2'], step: 0.08 }
});
