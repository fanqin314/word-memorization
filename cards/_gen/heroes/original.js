'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'original',
  art: 'hills',
  letters: { preset: 'type', colors: ["#8A5A38","#4E6A62","#4A5A78"] }
});
