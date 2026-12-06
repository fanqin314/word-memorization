'use strict';
/* 眉头：地平线（门外那段土路与院内那条长凳的对望），字母从地面一个个抬起来，
   像一个一个落到手里的好处。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'benefit',
  art: 'horizon',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--cb-2', '--cb-3'], step: 0.065 }
});
