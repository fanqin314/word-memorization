'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'advertisement',
  art: 'hills',
  letters: { preset: 'drop', colors: ["#7A4A5A","#A8793C","#4E6A62"] }
});
