const { chip, link, L1 } = require('../scene-kit');

module.exports = L => {
    const bird = (x, y, s) => `<path d="M${x - 20 * s} ${y}q${10 * s} ${-13 * s} ${20 * s} 0q${10 * s} ${-13 * s} ${20 * s} 0"/>`;
    return `
    <path d="M180 74L110 148M180 74l70 74" fill="none" stroke="var(--sc-dim)" stroke-width="1.5" stroke-dasharray="4 7"/>
    <g fill="none" stroke="var(--sc-line)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      ${bird(180, 68, 1)}
      ${bird(144, 108, .9)}
      ${bird(216, 108, .9)}
      ${bird(108, 148, .8)}
      ${bird(252, 148, .8)}
    </g>
    <g fill="var(--cb-3)">
      <circle cx="80" cy="184" r="2.6"/><circle cx="284" cy="184" r="2.6"/><circle cx="180" cy="196" r="2.6"/>
    </g>
    ${chip(72, 40, L1(L, 0, '成群'))}
    ${chip(298, 236, L1(L, 1, '亲近'))}${link(286, 226, 236, 160)}`;
  };
