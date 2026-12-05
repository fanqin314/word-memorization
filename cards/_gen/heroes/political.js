'use strict';
/* 眉头：门拱（议会大厅的拱顶），字母像表决一样逐个压下来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'political',
  art: 'arch',
  letters: { preset: 'stamp', colors: ['--cb-accent', '--hero-word', '--cb-accent', '--hero-word', '--cb-2'], step: 0.05 }
});
