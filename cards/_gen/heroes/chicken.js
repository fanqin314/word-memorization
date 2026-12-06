'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'chicken',
  art: 'ripple',
  letters: { preset: 'rise', colors: ["#A8793C","#7A4A5A","#4E6A62"] }
});
