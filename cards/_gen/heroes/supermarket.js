'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'supermarket',
  art: 'horizon',
  letters: { preset: 'slide', colors: ["#7A4A5A","#A8793C","#4E6A62"] }
});
