'use strict';
/* 眉头：方框（教室的一排排桌与窗框），字母一位一位就座，从前排往后排依次亮起。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'attend',
  art: 'frame',
  letters: { preset: 'fade', colors: ['--hero-word', '--cb-accent', '--cb-2', '--hero-word'], step: 0.07 }
});
