# Fly2Sun 星海短片 · 制作提示词与分镜

## 系列方向

为第一次接触天文的观众拍一组无旁白科普短片，每集只回答一个能用眼睛验证的问题。让镜头承担解释，字幕只提示下一处值得看的细节。镜头运动应当连续、有尺度感，避免过度闪烁。深蓝黑背景、暖金色细刻度、左上角系列编号、右上角随时间变化的观测量或仪器名。26 秒以后让画面暗下，留出乐音衰减和站标出现的空间。用域名把观众带回图鉴和课堂。

每段 30 秒、900 帧，画幅 1600 × 900。三首曲子分别按下方提示生成，均要求原创器乐、无旁白。音乐提示描述的是目标，实际乐器和入点可能有差异。

## 01 · [黑洞的光环](https://fly2sun.eu.org/#films/umbra)

**镜头提示词**

从倾斜的高处俯瞰一张炽热的吸积盘。沿盘面流动的细丝有疏有密，中心留出深黑的阴影。用一个缓慢下降的连续镜头，把视线从盘面上方约 60° 降至约 5°，再稍稍拉远。让盘背后的光从阴影上方和下方露出来。左侧向镜头运动的气体更亮，暗侧仍可辨认。不要把圆弧画成另外两条环。

| 时间 | 观看线索 |
| --- | --- |
| 0–10 秒 | 先找到发光的盘，让观众注意观察视角 α 的变化。 |
| 10–21 秒 | 追踪盘后半圈的光如何绕过黑洞。 |
| 21–26 秒 | 比较左右亮度，引出相对论性增亮。 |

**制作与依据**

画面为 Fly2Sun 自行渲染。以史瓦西半径为长度单位，按不同光线的碰撞参数预计算平面内的光路，解 `u″ = 1.5u² − u`，其中 `u` 为史瓦西半径与当前半径之比，导数相对于轨道极角。按盘面交点采样发光纹理，结合视向运动近似亮度变化。盘的发射、色温、背景星点、辉光和时间流速均为示意，未拟合具体天体。物理说明可对照 [NASA SVS 的黑洞可视化与 Jeremy Schnittman 的解读](https://svs.gsfc.nasa.gov/13326/)。

**配乐提示词**

> An original 30-second instrumental orchestral miniature for a planetarium short on warped light around a black hole. 60 bpm, immense depth, restrained awe, wide but clear cinematic stereo. Begin immediately with resonant bowed double bass and a quiet low organ fifth, distant glints of bell harmonics. From 6s a slowly turning irregular figure in divided low cellos, 13s slowly expanding muted French horn harmony, a vast suspended minor ninth at 21s with one deep orchestral drum, settle into a dark open fifth at 26s, leave the final four seconds for a beautiful natural decay. No voices, speech, lyrics or choir. No trailer effects or beat drop.

## 02 · [太阳上的雨](https://fly2sun.eu.org/#films/rain)

**镜头提示词**

从一轮完整的红日开始，向右下方的耀斑推进。让发光的弧线充满画面，再缓缓后退，露出整道磁环。保留原始观测的细丝和回落方向，禁止添加虚构雨滴或火花。右上角以 UTC 显示观测时刻，颜色表现 30.4 nm 极紫外辐射强度。

| 时间 | 观看线索 |
| --- | --- |
| 0–5 秒 | 2012 年 7 月 19 日 04:30 UTC 左右开始，找到日面右下边缘的活动区。 |
| 5–16 秒 | 画面推进到日面边缘，认识耀斑后冷却、聚集的等离子体。 |
| 16–26 秒 | 跟随亮丝，看不可见的磁场如何通过日冕雨显出轮廓。 |

**制作与依据**

采用 [NASA SVS 的 2012 年 7 月日冕雨](https://svs.gsfc.nasa.gov/4026/) 4096 × 4096 无声 AIA 304 Å 序列。SDO/AIA 每约 12 秒获取一帧，本片每三帧取一帧，以每秒 30 帧播放。每秒约对应太阳上的 18 分钟。剪辑做了取景、变速、色调和标注处理。观测署名为 NASA / SDO，科学可视化为 Tom Bridgman（Global Science and Technology, Inc.）/ NASA SVS。

**配乐提示词**

> A complete original instrumental film cue, 30 seconds, 72 bpm, for the arc of plasma rising and raining onto the Sun. Monumental and warm, deep organic orchestral sonority, elegant. Start at once with cellos pulsing in triplets under a low dark brass chord, evolving over a deep fundamental. Around 8 seconds introduce a luminous rising line in violas and horns. A single majestic tutti crest over rolling timpani at 17s, then cascading legato strings falling through changing minor harmony. Resolve by second 26 to a warm sonorous sustained low chord with a clean spacious decay. No voice, no choir, no narration, no electronic dance beat.

## 03 · [飞入猎户座](https://fly2sun.eu.org/#films/nursery)

**镜头提示词**

从银河的尘带中找到猎户座，推近猎户座大星云。进入发光云壁之间时保持机位同步，引入一道缓缓扫过的光线。左侧展示斯皮策红外视野，右侧保持哈勃可见光视野，让藏在尘埃里的星点自己出现。穿过星团后回到可见光全景，给观众时间辨认被恒星风吹出的空腔。

| 时间 | 观看线索 |
| --- | --- |
| 0–6 秒 | 从宽视场定位星云。 |
| 6–15 秒 | 从可见光飞行开始，在同一条路径上对照红外视野。 |
| 15–26 秒 | 由星点和尘埃引出波长，再由云壁和空腔引出年轻恒星的反馈。 |

**制作与依据**

采用 [NASA SVS 的猎户座星云双波段飞行](https://svs.gsfc.nasa.gov/30957/) 中的无声广角序列、可见光和红外独立视图。重新剪辑、配准时间、调色和制作分界转场。模型基于哈勃与斯皮策观测，纵深和飞行轨迹属于三维重建。关于星风与空腔，见 [NASA 对星云核心的解释](https://science.nasa.gov/missions/hubble/chaos-at-the-heart-of-orion/)。

原可视化署名为 NASA、ESA、STScI、Caltech/IPAC。可视化由 Frank Summers、Greg Bacon、Robert Hurt、Martin Kornmesser 完成，图像处理为 Zoltan Levay、Lisa Frattare、Joseph DePasquale，科学顾问为 Massimo Robberto、Mario Gennaro，原视频编辑为 Leah Hustak。

**配乐提示词**

> Original instrumental orchestral space nocturne in a broad slow 6/8, 54 bpm, 30 seconds, the birth of stars within columns of interstellar dust. Profound and majestic, delicate star-like high notes over an enormous foundation, clear cinematic mix. Begin with dark low string choir of instruments and bass clarinet, slowly spaced distant celesta notes. At 8s an expressive solo cello starts a rising line. From 15s grow into full luminous strings, French horns and organ bass, opening into a major added-ninth harmony by 22s. A soft returning celesta note at 26s dissolves into the final chord through second 30. Entirely instrumental, no human voices or choir, no drums or narration.

## 维护

- 影片使用 H.264、4:2:0 像素采样和双声道 AAC，索引在文件头。网站用浏览器原生播放器，只有打开短片才会创建视频元素。
- 每集保留一份无硬字幕的 MP4、一个 WebP 封面和七份 WebVTT 字幕。各语言时间轴保持同步。影片编号、关联课程和图鉴由 `js/films.js` 管理。
- 直接打开本地 HTML 时，浏览器可能拦截外部字幕，因此另备离线字幕。编辑 WebVTT 后执行 `node tests/films.cjs --sync` 重建 `films/offline.js`，再执行 `node tests/films.cjs` 复核。
- 更换素材要同步更新播放器和本文的署名。原始观测和第三方可视化的权利归各自持有人。
