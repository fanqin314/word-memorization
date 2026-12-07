'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'noisy',
  art: 'beam',
  letters: { preset: 'pop', colors: ["#7A4A5A","#A8793C","#4E6A62"] }
});
