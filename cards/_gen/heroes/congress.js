'use strict';
/* 眉头：门拱（议事厅的拱顶与主席台），字母像表决一样逐个压下来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'congress',
  art: 'arch',
  letters: { preset: 'stamp', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-accent', '--hero-word'], step: 0.065 }
});
