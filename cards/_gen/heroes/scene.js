'use strict';
/* 眉头：双层远山（湖岸与对岸的房子轮廓），字母缓缓淡入，像一幅景慢慢显影。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'scene',
  art: 'hills',
  letters: { preset: 'fade', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3'], step: 0.07 }
});
