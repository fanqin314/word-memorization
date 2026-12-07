'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'cross',
  art: 'grid',
  letters: { preset: 'pop', colors: ["#A8793C","#7A4A5A","#4E6A62"] }
});
