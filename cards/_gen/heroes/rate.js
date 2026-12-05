'use strict';
/* 眉头：刻度格（一格一格的水位标尺），字母像水滴，一格一格往下落。
   浅底卡：字母深墨与青、赭交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'rate',
  art: 'grid',
  letters: { preset: 'drop', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2'], step: 0.085 }
});
