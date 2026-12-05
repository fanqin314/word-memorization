'use strict';
/* 眉头：方格表（一页一页对好的表格），字母像打上去的字符，一格一格印出来。
   浅底卡：字母深墨与靛蓝、赭交替。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'data',
  art: 'grid',
  letters: { preset: 'type', colors: ['--hero-word', '--cb-accent', '--cb-c2', '--hero-word'], step: 0.11 }
});
