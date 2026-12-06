'use strict';
/* 眉头：方格（工地上脚手架隔出的一格格），字母一位一位落定，落稳就全场安静。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'authority',
  art: 'grid',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-accent'], step: 0.05 }
});
