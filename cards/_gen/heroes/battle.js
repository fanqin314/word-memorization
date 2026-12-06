'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'battle',
  art: 'hills',
  letters: { preset: 'stamp', colors: ["#6B5A3A","#8A4A3A","#3E5A78"] }
});
