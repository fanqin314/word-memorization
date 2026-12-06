'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'bar',
  art: 'frame',
  letters: { preset: 'fade', colors: ["#6E3B2E","#A8894A","#45625E"] }
});
