'use strict';
/* 眉头：地平线（公园小径与湖岸那条线），字母整齐地压下来，像队列站定。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'officer',
  art: 'horizon',
  letters: { preset: 'stamp', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-accent', '--hero-word', '--cb-2'], step: 0.06 }
});
