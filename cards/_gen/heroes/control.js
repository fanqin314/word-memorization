'use strict';
/* 眉头：左右斜带（绷紧的风筝线），字母略带倾斜落下。
   浅底上斜带面积大容易发灰，单卡把填充压淡一档。 */
const { hero } = require('../hero-kit');
const h = hero({
  word: 'control',
  art: 'ribbon',
  letters: { preset: 'tilt', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-accent', '--hero-word', '--cb-3'], step: 0.05 }
});
h.css += '\n.hero-art .kit-soft{fill-opacity:.06}\n.hero-art .kit-line{opacity:.3}';
module.exports = h;
