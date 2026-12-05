'use strict';
/* 眉头：双层远山（风筝放上去的那道草坡），字母带倾斜落下，像线被风拽着。
   浅底上 currentColor 的填充会发灰，这里让山丘跟 accent 走，灰变淡青；
   .kit-soft.mid 特异性高于单类，必须连同 .mid 一起覆盖才生效。 */
const { hero } = require('../hero-kit');
const h = hero({
  word: 'control',
  art: 'hills',
  letters: { preset: 'tilt', colors: ['--cb-accent', '--hero-word', '--cb-2', '--hero-word', '--cb-accent', '--hero-word', '--cb-3'], step: 0.05 }
});
h.css += '\n.hero-art .kit-soft{fill:var(--cb-accent);fill-opacity:.10}\n.hero-art .kit-soft.mid{fill:var(--cb-accent);fill-opacity:.19}';
module.exports = h;
