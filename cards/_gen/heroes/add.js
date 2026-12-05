'use strict';
/* 眉头：双线框（灶台与锅沿），字母一个个往下掉进锅里。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'add',
  art: 'frame',
  letters: { preset: 'drop', colors: ['--cb-accent', '--hero-word', '--cb-3', '--cb-2', '--hero-word'], step: 0.08 }
});
