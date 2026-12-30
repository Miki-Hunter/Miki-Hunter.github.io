# Fly2Sun · 奔赴星海

[fly2sun.eu.org](https://fly2sun.eu.org/) · 中文 / English / 日本語 / 한국어 / Français / Español / Deutsch · 内容核对至 2026-12-21

面向公众的多语言天文站。首页可切换四幅场景，播放由 Web Audio 实时合成的环境音。音乐默认关闭，离开首页停止。访客可用方向键切换场景，按 `/` 搜索，按 Esc 关闭弹窗。语言和图鉴收藏只写入当前浏览器的 localStorage。

- [宇宙漫游](https://fly2sun.eu.org/#trip) 按回望时间探索十站，间距不按比例。
- [星海短片](https://fly2sun.eu.org/#films) 覆盖 20 节课堂，另有 2 支延伸短片。每集 30 秒，附七语字幕、分镜跳转、相关课堂和图鉴。见[制作提示词与影像来源](FILMS.md)。
- [天体图鉴](https://fly2sun.eu.org/#atlas) 收录 76 个天体、区域和物理主题，包含行星半径对照和[创生之柱双波段对比](https://fly2sun.eu.org/#object/heic1501a/compare)。
- [天文课堂](https://fly2sun.eu.org/#learn) 共 20 课，含 18 个数值模型和 2 个交互演示。
- [探索历程](https://fly2sun.eu.org/#history) 收录 26 个探索节点。
- [观星指南](https://fly2sun.eu.org/#sky) 提供 20 座城市的全天亮星图、月相估算和季节观测建议。

- [星际游戏](https://fly2sun.eu.org/#games) 提供静海降落、引力穿门和近地防线。本机保留前五次成绩，玩家可选择提交本局操作，在 D1 复算结果后参加全球排名。
- [星际留言板](https://fly2sun.eu.org/#guest) 与全球星光地图，见 [审核、限额与部署说明](worker/README.md)。

## 运行与发布

直接打开 `index.html` 即可离线浏览。也可以在项目目录运行 `python -m http.server 3000 --bind 127.0.0.1`，访问 [localhost](http://127.0.0.1:3000/)。Windows 可双击 `start-preview.bat`。天文读物和星图资源都在本地，使用 HTML、CSS、原生 JavaScript 和 WebP，无需 npm 或构建步骤。外部资料、全球排行榜和留言板需要联网。七种语言的正文在本地静态资源中，五种补充语言由浏览器本地翻译工具辅助起草，另作术语校订。使用右上角选择器切换，链接可加 ?lang=de 等语言参数。

GitHub Pages 使用 main 分支根目录。保留 `CNAME` 与 `.nojekyll`。提交前执行 `node tests/content.cjs` 检查双语字段、图片、星表与域名，随后预览手机和桌面两种布局。推送后等待 Pages 部署，检查自定义域名。旧版 pages 下的 HTML 文件负责跳转，请保留已发布的地址。

## 维护

| 文件 | 内容 |
| --- | --- |
| js/atlas.js | 中文图鉴。id 同时用于链接、图片、收藏和搜索，发布后应保持稳定。 |
| js/english.js | 英文图鉴与分类。新增图鉴时同步补齐同名 id。 |
| js/stories.js | 双语课堂、漫游、时间线与参考链接。课堂按索引链接，新增课放末尾。 |
| js/chapters.js、js/lab.js、js/models.js | 课程正文、图鉴关联和数值实验。 |
| js/locale.js、js/translations.js、js/glossary.js | 英文原句对应五语译文，按日、韩、法、西、德顺序。新增或改写原句后同步修改键，执行 node tests/languages.cjs 检查。 |
| js/mission.js、js/games.js | 共享的固定步长模拟器和浏览器界面。执行 node tests/mission.cjs 和 node tests/guest.mjs。 |
| js/credits.js、js/photos.js | 观测图署名和原始链接。新的望远镜影像请保留发布机构要求的完整署名。 |
| js/sky.js | 城市与时区、天空投影、亮星名、月相和当月观星笔记。 |
| js/films.js、css/films.css、films/ | 短片索引、样式、海报、视频和字幕。改动字幕后运行 node tests/films.cjs --sync，再运行 node tests/films.cjs。 |
| js/stars.js | 仅在星图页按需加载的精简星表与连线。 |
| js/main.js | 路由、多语言界面、交互、搜索、页脚及关于页的资料日期。 |
| css/style.css | 主题、横竖屏、减少动态效果偏好及多语言排版。 |
| media 与 thumb | 每个 id 一份大图和一份列表缩略图，均为 WebP。 |

每月更新观星笔记和对应来源，核实任务状态并区分已完成事件和未来计划，更新中英文资料日期、README 和测试。修改缓存期内的 CSS 或 JS 时，建议同步变更 index.html 的资源版本号。

## 数据与局限

星图依据 [USNO 恒星时](https://aa.usno.navy.mil/faq/GAST) 的近似关系，将 J2000 赤经赤纬转到地平坐标并作等距方位投影。时间由浏览器时区库换算，夏令时切换日遇到重复时刻需另查星历。忽略岁差、自行、折射、遮挡和天光，不显示太阳、月球和行星位置。月相用 2000-01-06 18:14 UTC 的朔与平均朔望月约 29.53 天估算，不作精密预报。实验的简化假设仅供教学。

代码遵循 [MIT](LICENSE)。第三方影像和数据保留各自的权利与许可，详见[站内署名](https://fly2sun.eu.org/#about)。星表和星座线摘编自 Olaf Frohn 的 [d3-celestial](https://github.com/ofrohn/d3-celestial)，附 [BSD 许可](js/star-license.txt)。日月、行星、小天体等使用实拍、观测拼图或数据重建图。来源及许可逐图列于关于页。新图统一缩放并转换为 WebP，含相同方式共享条款的图片沿用所列原许可。首页的螺旋星系和黑洞封面为 AI 艺术想象图。哈勃和韦布的观测图来自各图注所链接的 ESA 发布页，预览有裁切和压缩，对照视图按共同恒星配准。
