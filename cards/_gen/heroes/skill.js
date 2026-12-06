'use strict';
/* 眉头：涟漪（陶轮转开的一圈圈泥纹），字母一圈圈涌上来，像手在泥里一圈圈收口。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'skill',
  art: 'ripple',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--cb-3', '--hero-word', '--cb-2'], step: 0.075 }
});
