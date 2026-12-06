'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'production',
  art: 'frame',
  letters: { preset: 'slide', colors: ["#38556B","#B08A4A","#7A6A5E"] }
});
