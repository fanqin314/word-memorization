'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'water',
  art: 'arch',
  letters: { preset: 'stamp', colors: ["#A8793C","#7A4A5A","#4E6A62"] }
});
