'use strict';
/* 眉头：方格（一条街上一个挨一个的摊位格），字母各带一点不同的落法与颜色，
   没有两个一样。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'various',
  art: 'grid',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--cb-3', '--hero-word', '--cb-accent'], step: 0.065 }
});
