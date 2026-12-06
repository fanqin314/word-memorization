'use strict';
/* 眉头：两层低丘（碗里堆起的那座小丘），字母一位一位浮上来，像面粉一点点堆高。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'amount',
  art: 'hills',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--cb-3', '--cb-2'], step: 0.075 }
});
