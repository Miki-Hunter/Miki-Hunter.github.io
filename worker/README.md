# 星际留言板维护

[公开页面](https://fly2sun.eu.org/#guest) 使用同域 /api/guestbook/*。GitHub Pages 管理前端，Cloudflare Worker 和 D1 独立发布，均名为 fly2sun-guestbook。静态预览不写生产库。

## 自动审核

普通留言和回复通过 Turnstile、频率及文本规则检查后直接公开。疑似广告、链接、联系方式、重复刷屏和部分辱骂用语转入待审核列表。规则只在 Worker 内运行，不调用外部审核模型，可能误判和漏判。通过 v 检查已公开内容，p 查看待复核。手动删除和封禁功能继续有效。旧待审核留言不会批量自动公开。

## 审核

在完成部署的 Windows 账号下双击根目录 moderate.bat。只在私人环境打开窗口，它会显示访客提交时的 IP。不要分享窗口截图。令牌通过 Windows DPAPI 加密保存在该用户的 LocalAppData/Fly2Sun 目录，仓库不包含密钥。封禁按提交 IP 匹配，共享网络可能影响其他用户。

| 命令 | 作用 |
|---|---|
| p 或 v | 待审核或已公开列表。按回车刷新 |
| n | 下一页 |
| a 12 | 公开编号 12 |
| d 12 | 删除编号 12 及关联回复、点赞，需输入 YES 确认 |
| b 12 | 删除并封禁对应 IP 七天。仅在提交后七天内可操作，需输入 YES |
| q | 退出 |

发布和删除后公开缓存可能保留 45 秒。访客可选择展示 IP 所属国家或地区，默认关闭。仅依据 Cloudflare 提供的国家或地区代码，地图使用地区参考点，网络出口与实际所在地可能不同。公开 API 不返回 IP、其片段或管理用标识。

## 限制与保留

- 昵称最多 24、正文最多 280 个 UTF-16 码元。每个 IP 60 秒内 1 条，滚动 24 小时内最多 3 条。最多 10 条直接回复，每条留言最多 64 个点赞。点赞用逐条派生的标识去重，随原帖删除。
- 记录容量上限 5000 条（含待审和回复）。达到上限暂停新增，需管理员清理。未审核超过 30 天的记录自动清除。正常运转时每小时第 17 分钟清除已满七天的加密 IP 和关联标识，七天后管理接口立即隐藏 IP。D1 服务自身的恢复窗口和平台日志另计。
- UTC 每日未命中缓存的读取最多 4000 次，通过验证的投稿尝试 200 次，点赞尝试 1200 次，授权管理操作 750 次。超限返回 429。公开列表每页 12 条，缓存 45 秒，地区计数采用触发器维护。上述是应用操作预算，并非 Cloudflare 实际计费行数。失败请求、索引、删除级联、清理和账户内其他项目也会消耗额度。
- 在 Cloudflare 控制台 D1 → fly2sun-guestbook 查看行读写和存储。保持 Workers Free，不要为这个站点自动升级付费方案。检查 [D1 价格与账户上限](https://developers.cloudflare.com/d1/platform/pricing/) 和 [单库限制](https://developers.cloudflare.com/d1/platform/limits/)。
- Turnstile 仅在留言板加载。前端提交的令牌经服务端 Siteverify 校验主机名和 action。管理员访问仅接受 Worker Secret 认证。

## 发布

运行 node tests/guest.mjs（Node 24，内存 SQLite 和模拟的 Siteverify），node tests/content.cjs 和 node tests/languages.cjs。初次建库用 schema.sql，已有库修改结构前先备份和编写迁移。生产配置位于 worker/wrangler.jsonc，含公开站点键和资源标识。GitHub 不会自动部署 Worker。更新代码可在项目根目录运行 wrangler deploy --config worker/wrangler.jsonc。密钥必须使用 Worker Secrets 管理，不要写进配置、网页、命令参数或 Git。

- TURNSTILE_SECRET 与公开站点键配对。
- ADMIN_KEY 是随机管理凭据，轮换时同步更新本机加密文件。
- IP_KEY 是 32 字节随机密钥的 Base64，供 AES-GCM 加密。不要直接替换仍在使用的密钥，需先迁移或等待旧 IP 过期。
- PEPPER 用于生成防滥用的 HMAC 标识，变更将使旧的去重和封禁标识失效。

地图底图根据 [Natural Earth](https://www.naturalearthdata.com/) 经 [world-atlas](https://github.com/topojson/world-atlas) 生成。js/regions.js 根据 [mledoze/countries](https://github.com/mledoze/countries) 转换到地图坐标，采用 ODbL 1.0，许可见 licenses。

## 发信与版本归档

Worker 的 MAIL 绑定使用已启用的 alerts.fly2sun.eu.org 发信。RECIPIENT 是 earth@fly2sun.eu.org 所对应、经验证的最终收件地址，作为 Worker Secret 保存。别名转发目标变化后，同步更新该密钥和 MAIL 的收件限制。邮件仅含数量、编号和审核提示。新待审记录触发通知，两次尝试至少间隔 15 分钟，定时任务每小时补查。邮件故障不阻塞发帖。

每小时第 17 分钟检查 main 最新提交。同一小时内多次发布合并检查。新版本触发对 90 天无活动、全部公开的完整对话的归档。ARCHIVE 是 Workers KV，guestbook.json 只含公开字段与点赞总数。下一轮读回一致后才按原帖分组清理 D1，每次最多 50 组。有新回复或点赞变化则不删除。KV 中间副本与实时列表短期可能重叠。归档不再接收回复和点赞，地图统计实时库。超过 24 MB 会停止归档并保留 D1 数据，需要维护者先分卷。归档后的删除需单独维护 KV 文件。公开只读接口为 [archive.json](https://fly2sun.eu.org/api/guestbook/archive.json)。

## 游戏成绩

玩家主动提交后，POST /api/guestbook/score 接收游戏编号、浏览器随机标识和最多 150 条操作。Worker 与页面共用 js/mission.js，按 30 Hz 重新模拟。客户端提供的分数不参与计算。仅保存匿名代号、游戏编号、最好成绩和时间。每项最多五行，三项共十五行。重复提交不会降低原分数。分数表不存 IP 或操作记录。沿用留言板的短期防滥用限速。

GET /api/guestbook/scores 返回榜单，边缘最多缓存 60 秒。独立 UTC 预算为每天 1500 次未命中缓存的榜单读取、400 次提交尝试。预算是应用调用次数，实际 D1 用量还受其他服务和数据库索引影响。重放校验不能辨别手动操作与脚本，也无法阻止同一人更换设备身份。

变更模拟规则时同步发布 Worker 和网页，先运行三个游戏的测试，必要时按版本区分新旧成绩。Wrangler 通过 worker.mjs 引入上级目录的 js/mission.js。手工上传模块时需要将此文件一并打包，并使导入路径与模块名一致。
