'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'cucumber',
  art: 'horizon',
  letters: { preset: 'stamp', colors: ["#7A4A3A","#4E6A62","#A8793C"] }
});
