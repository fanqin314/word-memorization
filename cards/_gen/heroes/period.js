'use strict';
/* 眉头：刻度点阵（日历一格一格），字母缓缓淡入，像一段段排过去。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'period',
  art: 'grid',
  letters: { preset: 'fade', colors: ['--cb-accent', '--hero-word', '--cb-3', '--hero-word', '--cb-2', '--hero-word'], step: 0.055 }
});
