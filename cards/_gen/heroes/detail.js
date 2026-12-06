'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'detail',
  art: 'frame',
  letters: { preset: 'stamp', colors: ["#4E5C66","#A8894A","#6E4A5A"] }
});
