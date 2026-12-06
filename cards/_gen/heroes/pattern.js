'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'pattern',
  art: 'grid',
  letters: { preset: 'stamp', colors: ["#4B5E6B","#A8834A","#6E4A5A"] }
});
