'use strict';
/* 眉头：同心波（泉水一圈圈荡开），字母自下浮起，像水一点点涨上来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'source',
  art: 'ripple',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-accent'], step: 0.06 }
});
