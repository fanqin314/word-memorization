'use strict';
/* 眉头：起伏的低丘（草地与远山），字母像被风推着往前，一个接一个蹿出来。
   浅底卡：字母深墨与砖红、松绿交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'quickly',
  art: 'hills',
  letters: { preset: 'slide', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word', '--cb-accent', '--hero-word'], step: 0.055 }
});
