'use strict';
/* 眉头：门拱（门口那道拱），字母自下浮起，像从门外一下看清屋里。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'realize',
  art: 'arch',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent'], step: 0.055 }
});
