'use strict';
/* 眉头：拱形（服务员俯身放碟时那道弧），字母一个抛过去、一个回过来，
   两句都落在同一道弧上。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'respond',
  art: 'arch',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2', '--hero-word'], step: 0.065 }
});
