'use strict';
/* 眉头：地平线（门口那道门槛与铺进来的光），字母从地面上一位一位抬起来。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'appreciate',
  art: 'horizon',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--cb-2', '--cb-3'], step: 0.045 }
});
