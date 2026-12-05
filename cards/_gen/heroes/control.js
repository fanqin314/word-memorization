'use strict';
/* 眉头：双层远山（风筝放上去的那道草坡），字母带倾斜落下，像线被风拽着。
   注：原来用 ribbon，浅底上 accent 面积块会发灰（.kit-soft.c1 的特异性压住了单类覆盖），换坡线更干净。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'control',
  art: 'hills',
  letters: { preset: 'tilt', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-accent', '--hero-word', '--cb-3'], step: 0.05 }
});
