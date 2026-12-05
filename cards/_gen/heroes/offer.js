'use strict';
/* 眉头：门拱（车厢车窗的弧顶），字母自下浮起，像座位被递上来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'offer',
  art: 'arch',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-accent'], step: 0.065 }
});
