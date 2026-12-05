'use strict';
/* 眉头：左右斜带（盘山路扫过的轨迹），字母带倾斜落下，像车随手动。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'drive',
  art: 'ribbon',
  letters: { preset: 'tilt', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3'], step: 0.06 }
});
