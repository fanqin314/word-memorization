'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'account',
  art: 'grid',
  letters: { preset: 'slide', colors: ["#3A5568","#A8793C","#4E6A5E"] }
});
