'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'somewhere',
  art: 'beam',
  letters: { preset: 'fade', colors: ["#7A4A5A","#A8793C","#4E6A62"] }
});
