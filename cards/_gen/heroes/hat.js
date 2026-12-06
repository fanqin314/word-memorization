'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'hat',
  art: 'horizon',
  letters: { preset: 'type', colors: ["#A8793C","#4E6A62","#7A4A3A"] }
});
