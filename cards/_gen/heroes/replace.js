'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'replace',
  art: 'frame',
  letters: { preset: 'drop', colors: ["#5A5448","#A8793C","#4E6A62"] }
});
