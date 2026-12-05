'use strict';
/* 眉头：地平线（河边那条路），字母像排队上车的人，一个接一个打出来，末三个换个色做「另一条路」。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'alternative',
  art: 'horizon',
  letters: { preset: 'type', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2'], step: 0.05 }
});
