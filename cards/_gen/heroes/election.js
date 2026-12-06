'use strict';
/* 眉头：方格（一排排的格位与票格），字母一格一格打出来，像一张张票被递过去。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'election',
  art: 'grid',
  letters: { preset: 'type', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-3'], step: 0.06 }
});
