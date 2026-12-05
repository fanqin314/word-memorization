'use strict';
/* 眉头：双线框（水面与滩头两道横线），字母整齐地压下来，像队伍落位。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'military',
  art: 'frame',
  letters: { preset: 'stamp', colors: ['--cb-accent', '--hero-word', '--cb-3', '--hero-word', '--cb-2', '--hero-word'], step: 0.05 }
});
