'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'student',
  art: 'arch',
  letters: { preset: 'pop', colors: ["#A8793C","#7A4A5A","#4E6A62"] }
});
