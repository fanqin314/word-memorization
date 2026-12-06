'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'exciting',
  art: 'horizon',
  letters: { preset: 'slide', colors: ["#A8793C","#7A4A5A","#4E6A62"] }
});
