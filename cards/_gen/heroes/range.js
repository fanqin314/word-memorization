'use strict';
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'range',
  art: 'grid',
  letters: { preset: 'slide', colors: ["#46586B","#B08A4A","#6E7A62"] }
});
