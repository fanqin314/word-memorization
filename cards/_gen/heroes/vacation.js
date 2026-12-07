'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'vacation',
  art: 'hills',
  letters: { preset: 'stamp', colors: ["#A8793C","#7A4A5A","#4E6A62"] }
});
