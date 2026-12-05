'use strict';
/* 眉头：层叠台架（一排排木架起落），字母像标签一样一个个敲上去。
   浅底卡：字母深墨与苔绿交替，accent 只作面积。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'case',
  art: 'hills',
  letters: { preset: 'type', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-c2'], step: 0.07 }
});
