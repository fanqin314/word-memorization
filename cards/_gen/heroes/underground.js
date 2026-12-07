'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'underground',
  art: 'grid',
  letters: { preset: 'pop', colors: ["#7A4A3A","#4E6A62","#A8793C"] }
});
