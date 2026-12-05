'use strict';
/* 眉头：地平线（海与天那道线），字母像视线一样从近往远推出去，最后几个颜色变淡。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'beyond',
  art: 'horizon',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-3', '--cb-accent', '--cb-2'], step: 0.07 }
});
