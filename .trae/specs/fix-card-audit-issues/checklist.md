# Checklist

- [ ] `mobile/data/photos.js` 由脚本生成，内容与 `mobile/img/atlas/` 实际文件完全一致（104 张）
- [ ] `deck.js` 中不再存在手工 `ART_IMG` 清单，插画判断全部走 `PHOTO_SET`
- [ ] 10 个漏登记词（abundant、accelerate、accompany、accomplish、accurate、assemble、glimpse、illustrate、negotiate、postpone）在刷词页显示插画，意象区不空白
- [ ] `acquire.webp` 已处理（删除），`check.js` 不再报孤儿图片
- [ ] 114 张卡的 `ic-main` 全部以「——」或「：」落到词义，或直接出现词义词
- [ ] 移动端 `scene` 与卡片 `ic-main` 文案一致（抽查 5 个词逐字相同）
- [ ] 照片卡的 `<style>` 中不再含 `.image-card .ic-svg` 规则，且页面渲染与改动前一致
- [ ] `node cards/_gen/check.js` 输出 OK，除既有 consume / ephemeral 场景重复外无其他告警
- [ ] `node --check mobile/js/deck.js` 通过，浏览器控制台无 404 与报错
- [ ] 浏览器实测 3 张卡 + 3 张刷词卡：插画、署名、每词配色、文案均正常
