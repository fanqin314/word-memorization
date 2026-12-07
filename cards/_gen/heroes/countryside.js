'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'countryside',
  art: 'grid',
  letters: { preset: 'slide', colors: ["#4E6A62","#A8793C","#7A4A3A"] }
});
