'use strict';
/* 眉头：湖面三层涟漪（她举盘的湖边），字母从水里一个个浮起来，色偏湖绿与赭。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'actually',
  art: 'ripple',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--cb-3', '--cb-2'], step: 0.075 }
});
