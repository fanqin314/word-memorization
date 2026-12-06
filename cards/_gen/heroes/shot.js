'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'shot',
  art: 'beam',
  letters: { preset: 'stamp', colors: ["#A85434","#4E6A5E","#4A5A78"] }
});
