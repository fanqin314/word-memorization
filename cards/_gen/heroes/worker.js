'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'worker',
  art: 'grid',
  letters: { preset: 'rise', colors: ["#4E6A62","#A8793C","#7A4A3A"] }
});
