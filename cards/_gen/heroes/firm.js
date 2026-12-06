'use strict';
/* 眉头：地平线（柜台那条横边与地面），字母一个一个稳稳落下来，落定就不再动。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'firm',
  art: 'horizon',
  letters: { preset: 'stamp', colors: ['--hero-word', '--cb-accent', '--cb-3', '--hero-word'], step: 0.09 }
});
