'use strict';
/* 眉头：涟漪（纸上写到一半又划掉的那一圈），字母一个一个落下来，
   落到最后几个颜色变淡——写废的比留下的多。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'writer',
  art: 'ripple',
  letters: { preset: 'drop', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-3', '--cb-3'], step: 0.075 }
});
