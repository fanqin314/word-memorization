'use strict';
/* 眉头：门拱（那根柱子撑起的屋顶弧线），字母像一块块压下来，稳稳落位。
   band 皮肤会给大字垫 accent 底色，字母色避开 accent。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'significant',
  art: 'arch',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word', '--cb-2', '--hero-word', '--cb-3'], step: 0.03 }
});
