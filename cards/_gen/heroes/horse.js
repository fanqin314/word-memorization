'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'horse',
  art: 'hills',
  letters: { preset: 'rise', colors: ["#A8793C","#7A4A3A","#4E6A62"] }
});
