'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'variety',
  art: 'hills',
  letters: { preset: 'fade', colors: ["#7A5A3E","#4E6A5E","#8A4A3A"] }
});
