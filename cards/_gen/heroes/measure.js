'use strict';
/* 眉头：刻度（木工台两侧那几道短刻度），字母一位一位对上去，
   差一毫米都不许。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'measure',
  art: 'grid',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2'], step: 0.065 }
});
