'use strict';
/* 眉头：方框（桌上一叠账单围出的框），字母一位一位压下来，像一笔一笔往下销账。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'financial',
  art: 'frame',
  letters: { preset: 'drop', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.05 }
});
