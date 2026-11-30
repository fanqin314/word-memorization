/* 意象场景公用工具：标签芯片、虚线连接、文案取值 */
const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const chip = (x, y, text, w) => {
  const t = String(text == null ? '' : text);
  const width = w || Math.max(40, 18 + t.length * 11);
  return `<g class="sc-label"><rect x="${x - width / 2}" y="${y - 11}" width="${width}" height="22" rx="11" fill="#FBF6EC" stroke="rgba(20,15,12,.18)"/>`
    + `<text x="${x}" y="${y + 4}" text-anchor="middle">${esc(t)}</text></g>`;
};
const link = (x1, y1, x2, y2) => `<path class="sc-link" d="M${x1} ${y1}L${x2} ${y2}"/>`;
const L1 = (L, i, d) => (L[i] == null ? d : L[i]);

module.exports = { esc, chip, link, L1 };
