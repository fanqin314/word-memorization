'use strict';
/* 眉头：同心波（球落下来荡开的一圈），字母一颗颗弹出来，像伸手接住。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'catch',
  art: 'ripple',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3'], step: 0.075 }
});
