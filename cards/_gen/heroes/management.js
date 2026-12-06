'use strict';
/* 眉头：方格（仓库货架一格格的位置），字母一格一格落下去，落定整排就齐了。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'management',
  art: 'grid',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-accent'], step: 0.045 }
});
