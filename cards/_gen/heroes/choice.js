'use strict';
/* 眉头：双线框（桌面与两盘菜的边线），字母一颗颗弹出来，像逐个被挑中。
   band 皮肤会给大字垫 accent 底色，字母色避开 accent。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'choice',
  art: 'frame',
  letters: { preset: 'pop', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-2'], step: 0.075 }
});
