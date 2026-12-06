'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'strong',
  art: 'beam',
  letters: { preset: 'stamp', colors: ["#A8793C","#7A4A3A","#4E6A62"] }
});
