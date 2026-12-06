'use strict';
/* 眉头：方格（显微镜里那一格一格的小间），字母一格一格亮起来，像一个个被照到的细胞。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'cell',
  art: 'grid',
  letters: { preset: 'pop', colors: ['--cb-2', '--hero-word', '--cb-accent', '--hero-word'], step: 0.1 }
});
