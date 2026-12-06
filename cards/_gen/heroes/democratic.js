'use strict';
/* 眉头：一排竖线（队伍里一个个并列的人），字母一位一位亮起来，
   每个人手里的分量都一样。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'democratic',
  art: 'frame',
  letters: { preset: 'fade', colors: ['--hero-word', '--cb-2', '--hero-word', '--cb-accent'], step: 0.045 }
});
