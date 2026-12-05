'use strict';
/* 眉头：同心波（雨点砸在湖面上的一圈圈），字母缓缓淡入，像局面慢慢显出来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'situation',
  art: 'ripple',
  letters: { preset: 'fade', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent', '--cb-2', '--hero-word', '--cb-3'], step: 0.035 }
});
