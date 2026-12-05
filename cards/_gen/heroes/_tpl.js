'use strict';
/* 眉头模板 —— 复制这个文件改名成 heroes/<word>.js 即可，通常 5~8 行搞定。
 *
 * 三件事按顺序决定：
 *   1. art    —— 画面构型，8 选 1（不用手画 SVG）
 *        horizon 地平线+低丘（万能默认）      hills   双层远山
 *        ripple  底部波纹                     arch    左右立柱+拱线
 *        ribbon  两侧斜带                     beam    两上角光束
 *        grid    刻度点阵                     frame   上下细线+角标
 *   2. letters —— 字母出场，8 选 1 + 配色数组
 *        rise 上浮 / drop 下落压弹 / type 打字机 / pop 放大回弹
 *        slide 横滑 / stamp 盖章 / tilt 倾斜落下 / fade 呼吸淡入
 *   3. colors —— 逐字母循环的 CSS 变量，写 2~4 个就够
 *
 * 可选项：bands:true 顶部多色竖条；drift:true 整幅极缓漂移（够用就别开）。
 * mirror 由 hero-kit 固定为 false：构型本身已经横贯全宽，不必再镜像判断。
 */
const { hero } = require('../hero-kit');

module.exports = hero({
  word: 'example',
  art: 'horizon',
  letters: {
    preset: 'rise',
    colors: ['--cb-accent', '--ink', '--cb-2'],
    step: 0.07
  }
});
