'use strict';
/* 眉头：水波（一层层往外散的血流），字母像管子里的液滴，一颗颗被推上来。
   浅底卡：字母深墨与砖红、青灰交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'blood',
  art: 'ripple',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word'], step: 0.08 }
});
