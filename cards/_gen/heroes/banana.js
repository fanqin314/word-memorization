'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'banana',
  art: 'beam',
  letters: { preset: 'type', colors: ["#7A4A5A","#A8793C","#4E6A62"] }
});
