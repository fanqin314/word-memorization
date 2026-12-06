'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'specific',
  art: 'frame',
  letters: { preset: 'stamp', colors: ["#47624B","#9A6B3E","#4E5A78"] }
});
