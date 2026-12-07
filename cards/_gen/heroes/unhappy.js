'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'unhappy',
  art: 'horizon',
  letters: { preset: 'stamp', colors: ["#4E6A62","#A8793C","#7A4A3A"] }
});
