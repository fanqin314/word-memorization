'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'address',
  art: 'frame',
  letters: { preset: 'slide', colors: ["#8A4A3A","#4E6A62","#4A5A78"] }
});
