'use strict';
/* 眉头：地平线（诊疗床那条边），字母一个一个稳稳落下来，像换药时一层一层压好的绷带。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'treatment',
  art: 'horizon',
  letters: { preset: 'drop', colors: ['--hero-word', '--cb-accent', '--hero-word', '--cb-2'], step: 0.06 }
});
