'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'vote',
  art: 'frame',
  letters: { preset: 'drop', colors: ["#7A5A3A","#8A4A3A","#3E5A78"] }
});
