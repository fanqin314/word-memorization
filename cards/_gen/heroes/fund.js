'use strict';
/* 眉头：方格（一格格码起来的砖／罐底那层硬币），字母一个一个往上叠，像往里投钱。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'fund',
  art: 'grid',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.07 }
});
