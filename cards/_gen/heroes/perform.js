'use strict';
/* 眉头：斜光（顶灯打下来那一束），深底卡，字母用浅实色，一个一个立到光里，
   四周暗、只剩这一处。 */
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'perform',
  art: 'beam',
  letters: { preset: 'rise', colors: ['#F5EEE1', '#DCC08A', '#F5EEE1', '#A9B6C0'], step: 0.075 }
});
