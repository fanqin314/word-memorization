'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'stuff',
  art: 'grid',
  letters: { preset: 'tilt', colors: ["#8A7448","#4E6A5E","#7A4A3A"] }
});
