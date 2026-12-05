'use strict';
/* 眉头：刻度点阵（集市摊位排开的格子），字母一颗颗弹出来，像传单一张张递出去。
   注：原用 ribbon，浅底上两侧 accent 面积块会发灰，换成点阵更干净。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'campaign',
  art: 'grid',
  letters: { preset: 'pop', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-3', '--hero-word'], step: 0.045 }
});
