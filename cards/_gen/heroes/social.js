'use strict';
/* 眉头：刻度点阵（院子里的方砖地），字母一颗颗冒出来像人陆续到场。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'social',
  art: 'grid',
  letters: { preset: 'pop', colors: ['--hero-word', '--cb-accent', '--cb-3', '--hero-word', '--cb-2'], step: 0.06 }
});
