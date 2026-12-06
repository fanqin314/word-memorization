'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'department',
  art: 'arch',
  letters: { preset: 'type', colors: ["#42606B","#A8793C","#6B5A7A"] }
});
