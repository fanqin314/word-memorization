'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'item',
  art: 'grid',
  letters: { preset: 'drop', colors: ["#6E6A5E","#A8793C","#4E6A62"] }
});
