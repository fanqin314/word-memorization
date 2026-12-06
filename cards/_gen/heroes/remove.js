'use strict';
/* 眉头：方格（架子上一格一格的位子），字母被一个一个抽走，抽掉的位置空出来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'remove',
  art: 'grid',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--cb-3', '--hero-word'], step: 0.075 }
});
