'use strict';
/* 眉头：远山加低丘（菜园背后的坡），字母像苗一样一个个顶出土来，配色取菜叶绿与土赭。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'adopt',
  art: 'hills',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.08 }
});
