'use strict';
/* 眉头：底部横波（掌心与水面），字母一颗颗弹出来像被拢住。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'capture',
  art: 'ripple',
  letters: { preset: 'pop', colors: ['--hero-word', '--cb-3', '--hero-word', '--cb-2'], step: 0.07 }
});
