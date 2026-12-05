'use strict';
/* 眉头：远山（木椅靠背那道弧），字母一个一个落下来又稳住，像榫口一处处对齐。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'quality',
  art: 'hills',
  letters: { preset: 'drop', colors: ['--hero-word', '--cb-accent', '--cb-3', '--cb-2'], step: 0.065 }
});
