'use strict';
/* 眉头：水波（一层层往前推的流），字母像漂在水上，慢慢显出来。
   浅底卡：字母深墨与茶绿、赭、水青交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'current',
  art: 'ripple',
  letters: { preset: 'fade', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word', '--cb-c3', '--hero-word'], step: 0.06 }
});
