'use strict';
/* 眉头：涟漪（瓶里摇开的那一圈圈浑纹），字母一个高一个低地摆进来，
   像手腕上下那两下。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'shake',
  art: 'ripple',
  letters: { preset: 'tilt', colors: ['--hero-word', '--cb-accent', '--cb-3', '--hero-word', '--cb-2'], step: 0.08 }
});
