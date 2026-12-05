'use strict';
/* 眉头：拱形（拱顶烤炉的圆口），字母像一炉一炉往外冒的热气，一层层顶上来。
   浅底卡：字母深墨与焦糖、松绿交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'generate',
  art: 'arch',
  letters: { preset: 'rise', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2', '--hero-word', '--cb-accent', '--hero-word'], step: 0.05 }
});
