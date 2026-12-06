'use strict';
/* 眉头：两层低丘（菜畦一垄高过一垄的土），字母一垄一垄往上抬，
   像同块地里的三种光景。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'stage',
  art: 'hills',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--cb-3', '--hero-word'], step: 0.095 }
});
