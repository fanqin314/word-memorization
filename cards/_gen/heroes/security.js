'use strict';
/* 眉头：双线框（门框与地面两道线），字母像落锁一样压下来。
   band 皮肤会给大字垫 accent 底色，字母色避开 accent。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'security',
  art: 'frame',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-2', '--hero-word'], step: 0.04 }
});
