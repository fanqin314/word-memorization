'use strict';
/* 眉头：方格（两只筐、一堆待分的果子占的格位），字母一格一格弹出来，
   像一颗颗果子被分进筐里。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'sort',
  art: 'grid',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.085 }
});
