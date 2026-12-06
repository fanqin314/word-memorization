'use strict';
/* 眉头：方格（棋盘上的一格格落点），字母一个一个落子，末三个换色——
   想的是十步之后。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'strategy',
  art: 'grid',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2'], step: 0.06 }
});
