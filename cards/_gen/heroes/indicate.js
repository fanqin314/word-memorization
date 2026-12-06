'use strict';
/* 眉头：斜光（那道指向山口的光），字母从左侧一路滑出来，像手指划过去。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'indicate',
  art: 'beam',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--cb-2', '--hero-word'], step: 0.05 }
});
