'use strict';
/* 眉头：底部横波（湖面与托盘边沿），字母自下浮起像端上来的东西。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'service',
  art: 'ripple',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-3', '--cb-2'], step: 0.06 }
});
