'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'medicine',
  art: 'arch',
  letters: { preset: 'fade', colors: ["#7A4A5A","#A8793C","#4E6A62"] }
});
