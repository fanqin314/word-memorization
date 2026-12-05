'use strict';
/* 眉头：双层远山（一层层往上走的坡），字母自下往上顶，像一段段铺上去。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'project',
  art: 'hills',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word'], step: 0.05 }
});
