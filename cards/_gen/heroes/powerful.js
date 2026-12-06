'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'powerful',
  art: 'beam',
  letters: { preset: 'stamp', colors: ["#5A4A6E","#A8793C","#4E6A5E"] }
});
