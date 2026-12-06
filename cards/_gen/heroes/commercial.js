'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'commercial',
  art: 'grid',
  letters: { preset: 'stamp', colors: ["#A8793C","#4C6A72","#7A4A3A"] }
});
