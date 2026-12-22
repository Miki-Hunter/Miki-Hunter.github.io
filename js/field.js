addWords(`
Games|ゲーム|게임|Jeux|Juegos|Spiele
Planets|惑星|행성|Planètes|Planetas|Planeten
Moons|衛星|위성|Satellites|Satélites|Monde
Asteroids|小惑星|소행성|Astéroïdes|Asteroides|Asteroiden
Comets|彗星|혜성|Comètes|Cometas|Kometen
Dwarf planets|準惑星|왜행성|Planètes naines|Planetas enanos|Zwergplaneten
Physics|物理|물리|Physique|Física|Physik
Archive|アーカイブ|기록|Archives|Archivo|Archiv
Larger radius|半径が大きい|더 큰 반지름|Plus grand rayon|Mayor radio|Größerer Radius
Longer orbit period|公転周期が長い|공전 주기가 긴 것|Période plus longue|Periodo más largo|Längere Umlaufzeit
Identify|名前を当てる|이름 맞히기|Identifier|Identificar|Erkennen
Play|開始|시작|Jouer|Jugar|Spielen
`)
Object.assign(categories, {
  系内行星: 'Planets',
  主要卫星: 'Moons',
  小行星: 'Asteroids',
  彗星: 'Comets',
  矮行星: 'Dwarf planets',
  物理与天象: 'Physics',
})
for (const o of atlas) {
  if (o.au) o.cat = '系内行星'
  if (['moon', 'weic2323a'].includes(o.id)) o.cat = '主要卫星'
  if (o.id === 'sun') o.cat = '恒星'
}
const science = 'https://science.nasa.gov/',
  factsUrl = 'https://ssd.jpl.nasa.gov/sats/phys_par/'
const kinds = {
  星系: ['太阳至银心', 'Sun to centre', science + 'universe/galaxies/'],
  主要卫星: ['平均半径', 'Mean radius', factsUrl],
  小行星: ['尺度约', 'Approx. size', science + 'solar-system/asteroids/'],
  彗星: ['公转周期约', 'Approx. period', science + 'solar-system/comets/'],
  矮行星: ['直径约', 'Approx. diameter', science + 'dwarf-planets/'],
  恒星: ['特征', 'Signature', science + 'universe/stars/types/'],
  物理与天象: ['尺度', 'Scale', science + 'universe/'],
}
const diagrams = new Map()
function plate(id, k) {
  const seed = [...id].reduce((n, c) => n * 31 + c.charCodeAt(0), 0) >>> 0
  const hue = seed % 360,
    rock = k === '小行星',
    star = k === '恒星',
    comet = k === '彗星'
  const marks = Array.from(
    { length: 32 },
    (_, i) =>
      `<circle cx="${220 + ((seed + i * 71) % 360)}" cy="${120 + (((seed % 43) + i * 113) % 340)}" r="${4 + ((i * 11 + seed) % 25)}" fill="#001224" opacity=".18" stroke="#fff"/>`,
  ).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600"><defs><radialGradient id="g" cx="28%" cy="23%" r="77%"><stop stop-color="#fff"/><stop offset=".48" stop-color="hsl(${hue},55%,61%)"/><stop offset="1" stop-color="#071125"/></radialGradient><clipPath id="p"><circle cx="400" cy="300" r="190"/></clipPath></defs><rect width="800" height="600" fill="#040a16"/>${comet ? '<path fill="#67bfff" opacity=".6" d="M210 362 Q470 260 800 180 L800 0Z"/><circle cx="210" cy="360" r="57" fill="url(#g)"/>' : `<g transform="rotate(${seed % 150} 400 300)"><ellipse cx="400" cy="300" rx="350" ry="96" stroke="#9deaff" fill="none"/><g clip-path="url(#p)">${rock ? '<path d="M200 312 L302 149 480 130 580 286 478 448 240 420Z" fill="url(#g)"/>' : '<circle cx="400" cy="300" r="190" fill="url(#g)"/>'}${star ? '' : marks}</g></g>`}</svg>`
  diagrams.set(id, 'data:image/svg+xml,' + encodeURIComponent(svg))
}
const picture = (id, full = false) => diagrams.get(id) || (full ? 'media/' : 'thumb/') + id + '.webp'
for (const line of `
主要卫星|mimas|土卫一|Mimas|198 km|0.942 d|土星|Saturn|赫歇尔撞击坑直径约为卫星本身的三分之一。它与土星环边缘的轨道周期近似整数比，反复的引力作用限制了环粒子的运动。|Herschel crater spans roughly a third of the moon. Repeated gravitational tugs at resonances constrain ring particles.
主要卫星|io|木卫一|Io|1822 km|1.769 d|木星|Jupiter|轨道共振保持偏心率，潮汐反复揉搓岩石。火山把二氧化硫送上高空，逃逸物质沿木星磁场形成等离子体环。|Orbital resonance sustains eccentricity. Tidal flexing heats rock and volcanic ejecta feed a plasma torus around Jupiter.
主要卫星|ganymede|木卫三|Ganymede|2631 km|7.155 d|木星|Jupiter|它比水星大，质量却更小。暗色老地形与明亮沟槽带相交，自身磁场在木星磁层内部撑起一个小磁层。|Larger but less massive than Mercury, it has grooved terrain cutting older plains and a magnetosphere nested inside Jupiter’s.
主要卫星|callisto|木卫四|Callisto|2410 km|16.69 d|木星|Jupiter|远离内侧三颗大卫星的共振链。瓦尔哈拉撞击盆地外围的同心环记录了冰壳在巨大撞击后的变形。|Outside the inner resonance chain, it preserves concentric fractures around Valhalla from deformation after a giant impact.
主要卫星|titan|土卫六|Titan|2575 km|15.95 d|土星|Saturn|浓氮大气散射可见光，雷达却能辨认极区海岸线。约 94 K 的地表允许甲烷参与蒸发、降雨与径流。|Radar sees polar shorelines through nitrogen-rich haze. At 94 K methane can evaporate, rain and flow in channels.
主要卫星|enceladus|土卫二|Enceladus|252 km|1.37 d|土星|Saturn|南极平行裂隙喷出冰粒，补充土星 E 环。卡西尼号穿过喷流测得盐和分子氢，为海底水岩反应提供线索。|South polar fractures feed the E ring. Salts and hydrogen sampled by Cassini suggest interactions between water and rock.
主要卫星|triton|海卫一|Triton|1353 km|5.88 d|海王星|Neptune|逆行轨道支持引力俘获假说。旅行者二号看到暗色喷流及随风偏折的沉积带，表面有挥发性氮冰。|Its retrograde orbit suggests capture. Voyager 2 saw dark plumes and wind-swept streaks on nitrogen ice.
主要卫星|phobos|火卫一|Phobos|11.1 km|7.65 h|火星|Mars|它绕火星一圈比火星自转一周还快，从地面看自西升起。潮汐使轨道缓慢缩小，未来可能碎裂成环。|Orbiting faster than Mars spins, it rises in the west. Tides shrink its orbit and may ultimately tear it into a ring.
主要卫星|deimos|火卫二|Deimos|6.2 km|30.3 h|火星|Mars|松散尘埃填平许多小坑，使轮廓比火卫一平滑。它位于同步轨道之外，潮汐演化方向与火卫一相反。|Dust softens small craters. Beyond synchronous orbit, it drifts outward as Phobos spirals inward.
主要卫星|charon|冥卫一|Charon|606 km|6.39 d|冥王星|Pluto|两者相互潮汐锁定，质心位于冥王星外。赤道附近的大裂谷可能记录了内部海洋冻结时的体积膨胀。|Both bodies keep the same faces together. Their barycentre lies outside Pluto. Canyons may trace expansion as water froze.
主要卫星|titania|天卫三|Titania|789 km|8.71 d|天王星|Uranus|旅行者二号只拍到部分表面，深谷切过撞击坑。由交切关系可判断断裂晚于被切开的坑。|Voyager 2 imaged only part of the surface. Fractures cutting craters reveal that extension followed those impacts.
小行星|vesta|灶神星|Vesta|525 km|3.63 yr|4|4|南极巨盆地挖出了深层物质。玄武岩光谱和部分陨石匹配，说明这个小世界早期曾熔化并分异。|A south polar basin exposed deep layers. Basalt spectra match meteorites that record early melting and differentiation.
小行星|pallas|智神星|Pallas|512 km|4.62 yr|2|2|轨道倾角约 35°，穿越主带平面时相对速度可以很高。密布的撞击坑留下了高能碰撞的记录。|An inclination near 35° allows high relative speeds at crossings. Heavy cratering records energetic collisions.
小行星|bennu|贝努|Bennu|490 m|1.20 yr|101955|101955|碎石依靠微弱自引力聚集，赤道有突出脊线。2023 年返回的样品使实验室能排除许多地球风化干扰。|A rubble pile with an equatorial ridge, it yielded samples in 2023 that avoid much terrestrial weathering.
小行星|ryugu|龙宫|Ryugu|900 m|1.30 yr|162173|162173|隼鸟二号用撞击器揭开表层。返回的含水矿物表明母体上发生过液态水参与的化学变化。|Hayabusa2 excavated subsurface material. Hydrated minerals record past alteration by liquid water on a parent body.
小行星|psyche|灵神星|Psyche|226 km|5.0 yr|16|16|雷达反射较强，提示金属丰富。体密度还取决于孔隙和岩石比例，单靠反射率无法证明它是一颗裸露星核。|Strong radar echoes suggest metal. Porosity and rock fraction affect density, so the echoes alone cannot establish a stripped core.
彗星|halley|哈雷彗星|Halley|76 yr|1P|逆行|Retrograde|上一次过近日点是 1986 年。地球每年两次穿过它留下的尘埃带，产生宝瓶座 η 和猎户座流星雨。|Last at perihelion in 1986, it left dust that produces the Eta Aquariids and Orionids at two annual crossings.
彗星|chury|丘留莫夫－格拉西缅科彗星|Churyumov–Gerasimenko|6.45 yr|67P|木星族|Jupiter family|罗塞塔号跟随双瓣彗核绕日。受光变化会移动活跃区，同一彗核在近日点前后可以喷出不同数量的尘埃。|Rosetta followed a two-lobed nucleus. Seasonal illumination shifts active areas and changes dust production around perihelion.
彗星|encke|恩克彗星|Encke|3.3 yr|2P|短周期|Short period|频繁回归便于测量轨道偏差。喷气像微小火箭，累积的非引力效应会改变下一次回归时间。|Frequent returns reveal small orbital deviations. Outgassing acts like a rocket and shifts the timing of the next return.
彗星|hale|海尔－波普彗星|Hale–Bopp|~2500 yr|C/1995 O1|长周期|Long period|1997 年过近日点时蓝色离子尾与弯曲尘尾分明。行星摄动改变轨道，因此周期只能指明特定历元的估计。|Its blue ion tail and curved dust tail separated in 1997. Planetary perturbations make periods epoch-dependent.
矮行星|pluto|冥王星|Pluto|2377 km|248 yr|科伊伯带|Kuiper belt|与海王星保持 3:2 共振。斯普特尼克平原上多边形胞状结构提示氮冰存在缓慢对流，能不断更新地表。|In 3:2 resonance with Neptune, Pluto renews Sputnik Planitia through slow convection in nitrogen ice.
矮行星|ceres|谷神星|Ceres|940 km|4.6 yr|主带|Main belt|黎明号在奥卡托坑发现富含碳酸盐的亮斑。含盐液体上升后水分逸散，盐沉积保留下来。|Dawn found bright carbonates in Occator crater. Brines reached the surface and lost water, leaving salt deposits.
矮行星|eris|阋神星|Eris|2326 km|~559 yr|散射盘|Scattered disk|掩星计时约束直径，卫星轨道约束质量。两种独立测量结合表明它比冥王星小一些却更重。|Occultations constrain size and a moon constrains mass. Together they reveal a smaller but more massive body than Pluto.
恒星|siriusb|天狼星 B|Sirius B|~1 M☉|~25000 K|白矮星|White dwarf|质量接近太阳却只有地球般大。电子简并压支持它抵抗引力，光谱线离开强引力场时发生可测的红移。|Earth-sized yet nearly solar in mass, it is supported by electron degeneracy. Spectral lines show gravitational redshift.
恒星|betel|参宿四|Betelgeuse|M|~3500 K|红超巨星|Red supergiant|低温表面依靠巨大面积发出强光。2019 至 2020 年变暗与局部冷却和尘埃遮挡有关，亮度骤降不能预测爆发日期。|An enormous area offsets a cool surface. Cooling and dust helped produce the Great Dimming, which cannot date a future explosion.
恒星|vega|织女星|Vega|A0 V|~25 ly|主序星|Main sequence|从接近自转轴的方向看去，赤道高速运动在视线上的投影较小。高速自转使赤道鼓起，极区比赤道更热。|Seen nearly pole-on, Vega hides much of its spin in line-of-sight measurements. Rotation makes the equator bulge and cool.
恒星|pulsar|蟹状星云脉冲星|Crab pulsar|~33 ms|PSR B0531+21|中子星|Neutron star|磁轴与转轴错开，辐射束每秒扫过约 30 圈。逐渐变慢的自转释放能量，持续驱动周围的粒子风。|Misaligned axes sweep a beam around about 30 times per second. Lost rotational energy powers the surrounding particle wind.
恒星|trappist|特拉普斯特一号|TRAPPIST-1|M8|~40 ly|超冷红矮星|Ultracool dwarf|七颗已知行星从恒星前方经过。行星之间的引力使凌日略有早晚，配合半径可以估计质量和平均密度。|Seven planets transit this star. Mutual tugs shift transit times, constraining masses and, with radii, mean densities.
星系|milky|银河系|Milky Way|~26000 ly|Sgr A*|棒旋星系|Barred spiral|太阳到银心的距离可由恒星轨道等方法约束。尘埃会遮住可见光，用射电观测中性氢的 21 厘米谱线，能追踪银盘中的气体。|Stellar orbits constrain the distance to the centre. The 21 cm hydrogen line traces disk gas behind obscuring dust.
物理与天象|redshift|宇宙学红移|Cosmological redshift|656.3 nm|Hα|氢谱线|Hydrogen|当同一组谱线的波长一起加倍时，红移为 1。若完全由宇宙膨胀引起，光发出时宇宙尺度因子只有今天的一半。|A doubling of wavelengths gives z=1. For purely cosmological redshift the scale factor at emission was half its present value.
物理与天象|bh|黑洞与吸积盘|Black holes|~4 million M☉|Sgr A*|银河中心|Galactic centre|追踪 S2 等恒星绕行可以测量中心质量。事件视界附近热等离子体发出毫米波，光线偏折形成明亮的环。|Tracking the orbit of S2 constrains the mass. Hot plasma emits millimetre waves bent into a bright ring.
物理与天象|cmbfield|微波背景|Microwave background|2.725 K|z ≈ 1100|早期宇宙|Early universe|氢原子形成后自由电子减少，光子得以长途传播。今天看到十万分之一级的温度起伏，保留了早期声波的信息。|Hydrogen formation reduced scattering. Temperature ripples of order one part in 100,000 retain acoustic information.
物理与天象|dark|暗物质|Dark matter|~27%|ΛCDM|宇宙能量预算|Cosmic energy budget|旋转曲线和引力透镜分别用天体运动与光路弯曲称量物质。标准模型下多种证据需要额外引力来源，粒子身份依然未知。|Rotation and lensing weigh matter independently. Multiple observations require extra gravitating mass in the standard model. Its particle identity remains unknown.
`
  .trim()
  .split('\n')) {
  const [cat, id, name, title, value, code, where, place, body, explain] = line.split('|')
  const [label, key, url] = kinds[cat]
  const distance = label + ' · ' + value
  const lead =
    cat === '主要卫星'
      ? '绕' + where + '一周 · ' + code
      : cat === '小行星' || cat === '矮行星'
        ? '绕日周期 · ' + code
        : where + ' · ' + code
  let more =
    cat === '主要卫星'
      ? '用平均半径估算球体体积时半径要取三次方。小卫星形状不规则，平均值不能代表每个方向的尺寸。'
      : cat === '彗星'
        ? '彗尾方向主要由太阳风和辐射压决定，离开太阳时尾巴甚至可以指向前进方向。'
        : '读数时请区分直接观测与模型推断。点击下方课堂，对照同类对象，看看哪些量可以独立测得。'
  if (cat === '主要卫星') {
    const r = parseFloat(value),
      period = parseFloat(code) * (code.endsWith('h') ? 1 : 24)
    more +=
      ' 按等体积球计算，体积约为地球的 ' +
      Math.pow(r / 6371, 3).toPrecision(3) +
      ' 倍。假设同步自转，赤道线速度约 ' +
      ((2 * Math.PI * r) / period).toFixed(1) +
      ' 千米/小时。'
  }
  if (['小行星', '矮行星', '彗星'].includes(cat)) {
    const period = parseFloat((cat === '彗星' ? value : code).replace('~', ''))
    more =
      '取太阳质量远大于小天体质量，用开普勒第三定律 a ≈ P^(2/3)，由周期 ' +
      period +
      ' 年估得半长轴约 ' +
      Math.pow(period, 2 / 3).toPrecision(3) +
      ' AU。这是轨道大小，不能当作今天到地球的距离。' +
      (cat === '彗星' ? more : '')
  }
  atlas.push({ cat, id, name, code, distance, where, lead, body, more, url, extra: true })
  english[id] = [
    title,
    key + ' · ' + value,
    place,
    place + ' · ' + code,
    explain,
    'Compare the measurements with the linked lesson. Sizes are approximate and orbital periods can vary with perturbations.',
  ]
  plate(id, cat)
}
