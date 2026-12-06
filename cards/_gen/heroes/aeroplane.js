'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'aeroplane',
  art: 'ripple',
  letters: { preset: 'stamp', colors: ["#4E6A62","#A8793C","#7A4A3A"] }
});
