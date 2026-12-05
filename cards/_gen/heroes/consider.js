'use strict';
/* 眉头：门拱（窗框与地图摊开的边），字母缓缓淡入，像慢慢想清楚。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'consider',
  art: 'arch',
  letters: { preset: 'fade', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent', '--hero-word'], step: 0.06 }
});
