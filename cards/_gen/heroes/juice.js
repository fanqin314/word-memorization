'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'juice',
  art: 'ripple',
  letters: { preset: 'pop', colors: ["#A8793C","#4E6A62","#7A4A3A"] }
});
