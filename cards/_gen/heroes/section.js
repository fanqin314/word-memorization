'use strict';
/* 眉头：方格（摊位被木板隔出的一格一格），字母一格一格打出来，切开才卖得清。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'section',
  art: 'grid',
  letters: { preset: 'type', colors: ['--hero-word', '--cb-accent', '--cb-3', '--hero-word'], step: 0.06 }
});
