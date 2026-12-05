'use strict';
/* 眉头：两层山脊（终于站上去的那道脊线），字母一位一位从山后升起来，顶端三个换成暖赭。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'attain',
  art: 'hills',
  letters: { preset: 'rise', colors: ['--hero-word', '--hero-word', '--cb-accent', '--cb-accent', '--cb-2', '--cb-2'], step: 0.085 }
});
