'use strict';
/* 眉头：左右斜带（一波波递出去的传单），字母一颗颗弹出来，像被塞到手里。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'campaign',
  art: 'ribbon',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word'], step: 0.045 }
});
