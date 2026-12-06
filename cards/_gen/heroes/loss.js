'use strict';
/* 眉头：涟漪（站牌下那几圈散开的空），字母一个一个往下沉，沉到最后淡掉——
   丢东西时那种"摸了个空"。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'loss',
  art: 'ripple',
  letters: { preset: 'drop', colors: ['--hero-word', '--cb-accent', '--cb-3', '--hero-word'], step: 0.09 }
});
