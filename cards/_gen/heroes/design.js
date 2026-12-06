'use strict';
/* 眉头：拱形（裁片领口那条弧），字母顺着弧一个一个描出来，像铅笔沿着纸样勾线。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'design',
  art: 'arch',
  letters: { preset: 'rise', colors: ['--cb-accent', '--hero-word', '--cb-3', '--hero-word'], step: 0.07 }
});
