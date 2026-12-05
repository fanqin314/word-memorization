'use strict';
/* 眉头：地平线（草地与湖岸那条线），字母带倾斜飞出去，像球甩过那条线。
   band 皮肤会给大字垫 accent 底色，字母色避开 accent；原 ribbon 的灰块已弃用。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'throw',
  art: 'horizon',
  letters: { preset: 'tilt', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word'], step: 0.09 }
});
