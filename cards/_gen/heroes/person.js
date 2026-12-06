'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'person',
  art: 'hills',
  letters: { preset: 'slide', colors: ["#7A4A5A","#A8793C","#4E6A62"] }
});
