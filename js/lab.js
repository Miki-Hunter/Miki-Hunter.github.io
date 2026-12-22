const related = [
  'bh heic0515a',
  'milky heic0506a potm2208a heic1502a',
  'sun heic0715a opo0840a ngc602 heic1501a heic1526a heic0414a siriusb pulsar betel vega potw1343a',
  'redshift weic2209a cmbfield',
  'trappist potw1343a',
  'dark weic2208a',
  'cmbfield weic2209a',
]
for (const row of `
rocky|类地行星|Rocky planets|earth mercury venus mars|0.39–1.52 AU|planets/|四颗内行星都能落脚，为何地貌差别很大？|Why are four solid surfaces so different?|早期高温使内盘以硅酸盐和金属凝聚物为主。碰撞积累和放射性衰变释放热量，熔融时致密的铁下沉形成核心。体积储热，表面散热，小天体通常冷却较快。|Silicates and metals condensed in the hot inner disk. Impact and radioactive heat allowed iron to sink. Small worlds lose internal heat relatively quickly.|火星半径约地球的 0.53 倍。球体表面积与体积之比为 3/R，因此单位体积对应约 1.9 倍散热面积。大气和内部成分也影响演化。|Mars has 0.53 Earth radii. Its area per volume is about 1.9 times greater by 3/R. Atmospheres and composition also matter.
giants|类木行星与冰巨星|Giant planets|jupiter saturn uranus neptune|5–30 AU|planets/|看见的条纹是哪一层？|What produces the bands?|云顶标示不同纬度的急流。木星和土星以氢氦为主，向深处压强连续上升，氢可导电。天王星和海王星含更多水、氨、甲烷等重组分，冰巨星的名称描述成分。|Jets separate cloud bands. Hydrogen becomes conducting at depth in gas giants. Ice giants contain a larger proportion of heavier compounds such as water and ammonia.|木星约 10 小时自转一圈。按半径 7 万千米估算，赤道速度约 12 千米每秒。云层差速旋转，用磁场周期与云斑计时会得到不同答案。|With 70,000 km radius and 10 h rotation, Jupiter spins at about 12 km/s at the equator. Clouds and magnetic field yield different periods.
rings|星环与共振|Planetary rings|saturn mimas enceladus weic2323a jupiter uranus neptune phobos|2:1|saturn/facts/|卡西尼缝为什么暗？|Why is the Cassini Division dark?|环中每粒冰都在独立公转。内侧轨道较快，碰撞耗散随机速度，使环趋于扁平。土卫一每绕一圈，B 环外缘附近粒子约绕两圈，周期性拉扯塑造边界。|Particles orbit independently. Collisions damp vertical motion. Particles at the outer B ring make roughly two orbits per orbit of Mimas. Repeated tugs shape the edge.|若轨道半径加倍，按开普勒第三定律周期变成约 2.83 倍。用这个关系就能理解为何宽环无法像唱片那样刚性转动。缝里也有稀薄物质。|Double the radius and the period grows by √8. A broad ring cannot rotate like a rigid disc. Even the division contains sparse particles.
belt|小行星带|Asteroid belt|vesta pallas psyche ceres bennu ryugu|2–3.5 AU|solar-system/asteroids/|飞船穿越主带要频繁躲避吗？|Must spacecraft dodge rocks constantly?|绝大部分空间是真空。木星摄动改变某些轨道的偏心率，在半长轴分布中留下柯克伍德空隙。碰撞产生的碎片族仍能从相似轨道和光谱中识别。|Most of the volume is empty. Jupiter excites eccentricities at resonances, opening Kirkwood gaps. Families of fragments share orbital properties and spectra.|木星周期 11.86 年，3:1 共振处周期约 3.95 年。用 a³≈P²（天文单位和年）得 a≈2.50。贝努和龙宫如今已在近地轨道。|At 3:1 divide 11.86 years by three. Kepler gives 2.50 AU. Bennu and Ryugu are now near-Earth objects.
kuiper|科伊伯带|Kuiper belt|pluto charon eris triton chury|30–50 AU|solar-system/kuiper-belt/facts/|冥王星为什么能与海王星长期共存？|Why does Pluto avoid Neptune?|冰质小天体组成厚盘，部分被迁移中的海王星捕获进共振。冥王星每绕两圈海王星绕三圈，相遇相位受到限制。散射盘轨道往往更偏心。|Neptune captured icy bodies into resonances as it migrated. Three Neptune orbits per two of Pluto restrict encounter geometry. Scattered objects often have more eccentric paths.|以海王星 165 年计算，冥王星约需 247.5 年。40 AU 处单位面积接收的阳光仅地球附近的 1/1600，冰的挥发速度也随之改变。|Multiply 165 years by 1.5 to predict 247.5 years. Sunlight at 40 AU drops to 1/1600 of the flux at Earth.
oort|奥尔特云与彗星|Oort cloud|hale halley encke chury|~2000–100000 AU|solar-system/oort-cloud/|从各个方向飞来的长周期彗星藏在哪里？|Why do long-period comets arrive from many directions?|近球形冰体库是假说，边界尚未直接测出。巨行星可把早期小天体散射到远方，银河潮汐和路过的恒星再改变近日点，让少数冰体重返内太阳系。|A roughly spherical reservoir is inferred. Giant planets scattered icy bodies outward. Galactic tides and passing stars can lower perihelia and return a few.|半长轴一万 AU 对应周期约百万年。短周期彗星也有来自海王星外散射盘的成员，不能把所有彗星都用同一个来源解释。|At 10,000 AU the period is a million years. Many short-period comets instead trace back to the scattered disk.
wind|太阳风与极光|Solar wind|sun earth io ganymede callisto titan titania halley|400 km/s|sun/|太阳爆发后多久会影响地球？|How soon does solar activity reach Earth?|日冕等离子体膨胀，携带磁场向外传播。行星际磁场方向有利于磁重联时，能量进入磁层，粒子沿磁力线沉降，激发高层大气中的氧和氮。|Expanding coronal plasma carries magnetic fields. Reconnection transfers energy into the magnetosphere. Precipitating particles excite oxygen and nitrogen.|以匀速 400 千米每秒走完 1.496 亿千米需约 4.3 天。耀斑光约 8 分钟到达，日冕物质抛射速度又不同，不能用这个估算代替预报。|At 400 km/s one AU takes 4.3 days. Flare light arrives in about eight minutes. Ejections vary in speed, limiting this estimate.
light|光速与回望时间|Light travel time|moon sun potw1343a heic1502a weic2209a|299792458 m/s|universe/|望远镜为什么像时间机器？|Why is a telescope a time machine?|真空光速是精确定义的常数。月球平均距离约 38.44 万千米，因此看到的月面约是 1.28 秒前的样子。光年是光在一个儒略年里走过的距离。|Vacuum light speed is exact. The Moon at 384,400 km appears 1.28 seconds in the past. A light-year measures distance travelled in one Julian year.|激光测月若往返 2.56 秒，先乘光速再除二。遥远星系的光传播期间空间也在膨胀，今天的距离不能简单用回望时间乘光速表示。|For a 2.56 s laser round trip multiply by c and halve. Cosmological expansion prevents this simple conversion for present galaxy distances.
sn|超新星爆炸|Supernovae|heic0515a pulsar siriusb betel|~8 M☉|universe/stars/|太阳也会爆炸吗？|Will the Sun explode?|单星初始质量约八个太阳以上才可能走到核心坍缩，界线随成分和失重而变。铁核失去支撑后内落，中微子加热可能帮助激波向外推进，留下中子星或黑洞。|Core collapse typically requires about eight solar masses initially. Winds and composition shift the threshold. Neutrino heating can revive a shock after collapse.|太阳预计留下白矮星。双星中的碳氧白矮星却可能发生热核失控，形成 Ia 型超新星。比较光谱中的氢线和硅线比只看亮度更能区分类别。|The Sun will leave a white dwarf. A binary carbon-oxygen dwarf may undergo a Type Ia runaway. Hydrogen and silicon features aid classification.
transits|凌日|Transits|venus mercury trappist sun|~84 ppm|exoplanets/|地球能挡住多少阳光？|How much starlight can Earth hide?|远处观察者必须接近轨道平面。忽略恒星临边昏暗，减光比例近似等于半径比的平方。重复减光的时间间隔提供周期，还需排查背景食双星。|Near the orbital plane, the depth approximates squared radius ratio if limb darkening is ignored. Repetition gives period. Blended binaries can mimic this signal.|地球与太阳半径比约 0.00916，平方后约百万分之 84。若恒星半径减半，同样的行星会产生四倍深的凌日。|Square 0.00916 to get 84 parts per million. Halving stellar radius quadruples the depth.
opposition|冲日与逆行|Opposition|mars earth jupiter saturn|180°|mars/|为什么火星冲日前后适合整夜观测？|Why watch Mars all night near opposition?|从地球看，外行星与太阳的黄经相差 180°，大致日落升起、午夜过中天。地球在内圈超越外行星时，行星相对恒星短暂向西退行。|The planet lies opposite the Sun in ecliptic longitude. It rises near sunset and appears to reverse against the stars as Earth overtakes it.|会合周期倒数等于两个公转周期倒数之差的绝对值。代入 365.26 天与 687 天，约得 780 天。椭圆轨道使最近日与冲日不一定重合。|Subtract reciprocal periods for 365.26 and 687 days and invert to get 780 days. Closest approach can differ from opposition.
solarclipse|日食|Solar eclipses|moon sun earth|~0.5°|moon/eclipses/|为什么有时还能看到一圈亮边？|Why does a bright ring remain?|朔月靠近轨道交点，月影才可能扫过地表。月球距离变化使视直径改变；若本影锥尖未抵达地面，伪本影内的人看到日环食，半影内看到偏食。|At new moon near a node the shadow may cross Earth. When the umbra falls short, observers in the antumbra see an annulus. The penumbra gives a partial eclipse.|用直径除以距离估算弧度，再乘 57.3 换算为度。切勿裸眼直视太阳或用未经专业滤光的望远镜观日，课堂可用两枚硬币模拟遮挡。|Divide diameter by distance and multiply by 57.3 for degrees. Model overlap with coins. Never look directly at the Sun through unfiltered optics.
lunarclipse|月食|Lunar eclipses|moon earth sun|~5.1°|moon/eclipses/|为什么不是每次满月都有月食？|Why do most full moons miss the shadow?|月球轨道与黄道倾斜约五度。满月靠近交点时才会穿越地影。进入本影后，地球大气折射来的阳光仍能照亮月面，短波光沿长路径更容易散射。|The orbit tilts five degrees. Full moon must be near a node. Refracted sunlight reaches the umbra after short wavelengths scatter away.|半影食亮度变化细微，偏食出现弧形暗边，全食时整个月面进入本影。比较固定曝光照片可以区分真实亮度变化与相机自动增益。|Penumbral shading is subtle. Partial phases show a curved edge. Compare fixed exposures to avoid automatic gain during totality.
`
  .trim()
  .split('\n')) {
  const [id, name, title, ids, scale, path, q, question, body, detail, more, example] = row.split('|')
  const pic = ids.split(' ')[0],
    url = science + path
  const lead = '关键量 · ' + scale,
    summary = 'Scale · ' + scale
  atlas.push({
    id,
    name,
    cat: '物理与天象',
    code: scale,
    distance: scale,
    where: name,
    lead: q,
    body,
    more,
    url,
    extra: true,
    reference: credits[id] ? null : pic,
  })
  english[id] = [title, scale, title, question, detail, example]
  lessons.push([
    pic,
    url,
    [name, q, body, lead, '怎样用数据检验？', more],
    [title, question, detail, summary, 'Check the scale', example],
  ])
  related.push(ids + ' ' + id)
}
// Match each lesson with the observation discussed in the text.
for (const [i, id] of [
  'bh',
  'heic0506a',
  'heic1501a',
  'weic2209a',
  'trappist',
  'dark',
  'cmbfield',
  'mars',
  'jupiter',
  'rings',
  'vesta',
  'pluto',
  'hale',
  'wind',
  'moon',
  'sn',
  'transits',
  'mars',
  'solarclipse',
  'lunarclipse',
].entries()) {
  lessons[i][0] = id
}
const captionText = {
  bh: [
    '事件视界望远镜重建的人马座 A* 毫米波影像。',
    'Millimetre radio image of Sagittarius A* reconstructed by the Event Horizon Telescope.',
  ],
  dark: [
    '子弹星系团。粉色表示 X 射线气体，蓝色表示从引力透镜推算的质量分布。',
    'Bullet Cluster. Pink traces gas emitting X rays. Blue shows mass inferred from gravitational lensing.',
  ],
  cmbfield: [
    '普朗克卫星的全天微波背景温度起伏图，色差经过放大。',
    'Planck map of microwave background temperature fluctuations across the sky, with exaggerated colour differences.',
  ],
  siriusb: [
    '左下方暗点是白矮星天狼星 B，明亮的是天狼星 A。',
    'The faint point at lower left is the white dwarf Sirius B. The bright star is Sirius A.',
  ],
  betel: [
    '欧洲南方天文台甚大望远镜记录的参宿四变暗前后对比。',
    'Betelgeuse before and during its dimming, observed with the Very Large Telescope.',
  ],
  wind: ['阿波罗十一号月面太阳风收集实验。', 'Apollo 11 solar wind collection experiment on the Moon.'],
  sn: [
    '星系 NGC 4526 边缘的亮点是 Ia 型超新星 SN 1994D。',
    'The bright point near the edge of galaxy NGC 4526 is the Type Ia supernova SN 1994D.',
  ],
  transits: [
    '太阳动力学天文台记录的 2012 年金星凌日。',
    'The 2012 transit of Venus observed by the Solar Dynamics Observatory.',
  ],
  pulsar: [
    '蟹状星云中心脉冲星周围的可见光与 X 射线合成图。',
    'Combined optical and X ray view around the pulsar at the centre of the Crab Nebula.',
  ],
}
const illustration = (id) => picture(getObj(id)?.reference || id)
function fieldNotes(o) {
  const links = related.flatMap((set, i) => (set.split(' ').includes(o.id) ? [i] : []))
  if (!links.length) links.push(o.cat === '星系' ? 1 : 2)
  const idx = atlas.findIndex((a) => a.id === o.id)
  const next = atlas[(idx + 1) % atlas.length]
  return `<section class="notes"><h2>${t('观测笔记', 'Field notes')}</h2>${o.au ? `<p>1 AU ≈ 149 597 871 km · ${o.au} AU × 499 s ≈ ${((o.au * 499) / 60).toFixed(2)} min · ${t('按轨道半长轴估算太阳光单程用时，实际值随轨道位置变化。', 'Sunlight travel time at the semimajor axis varies with orbital position.')}</p>` : ''}${links.length ? links.map((i) => `<details><summary>${t(...lessons[i].slice(2))[0]}</summary><p>${t(...lessons[i].slice(2))[i < 7 ? 3 : 5]}</p>${jump('lesson/' + i, t('天文课堂', 'Learn'))}</details>`).join('') : jump('object/' + next.id, entry(next).name)}</section>`
}
