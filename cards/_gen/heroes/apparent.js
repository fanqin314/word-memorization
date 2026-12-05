'use strict';
/* 眉头：方框（客厅那扇窗／一屋子的框线），字母像灯一盏盏亮起来，
   先淡入再定住——「明明摆在眼前」。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'apparent',
  art: 'frame',
  letters: { preset: 'fade', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-3'], step: 0.06 }
});
