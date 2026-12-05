'use strict';
/* 眉头：同心波（气味一圈圈散开），字母缓缓淡入，像慢慢闻到。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'sense',
  art: 'ripple',
  letters: { preset: 'fade', colors: ['--hero-word', '--cb-accent', '--cb-3', '--hero-word', '--cb-2'], step: 0.08 }
});
