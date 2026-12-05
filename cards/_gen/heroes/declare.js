'use strict';
/* 眉头：门拱（颁奖台的拱形），字母像盖章一样压下来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'declare',
  art: 'arch',
  letters: { preset: 'stamp', colors: ['--cb-accent', '--hero-word', '--cb-3'], step: 0.09 }
});
