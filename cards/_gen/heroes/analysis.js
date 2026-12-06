'use strict';
/* 眉头：方格（记录本上那些一行行小格），字母像样本被一一归位，一个接一个落稳。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'analysis',
  art: 'grid',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-accent', '--cb-2', '--hero-word'], step: 0.055 }
});
