// Keep the order explicit so adding a language cannot silently swap caption tracks.
const filmLanguages = ['zh', 'en', 'ja', 'ko', 'fr', 'es', 'de']
const filmLabel = (row) => row[filmLanguages.indexOf(lang)]
const filmSeries = [
  '星海短片',
  'Cosmic shorts',
  '宇宙の短編映像',
  '우주 단편 영상',
  'Courts métrages du cosmos',
  'Cortos del cosmos',
  'Kosmische Kurzfilme',
]
const filmTranscript = [
  '分镜字幕',
  'Scene captions',
  '場面ごとの字幕',
  '장면별 자막',
  'Sous-titres par scène',
  'Subtítulos por escena',
  'Untertitel nach Szene',
]
const films = [
  {
    id: 'umbra',
    lesson: 0,
    object: 'bh',
    title: [
      '黑洞的光环',
      'The light around a black hole',
      'ブラックホールを囲む光',
      '블랙홀을 감싼 빛',
      'La lumière autour d’un trou noir',
      'El halo de un agujero negro',
      'Der Lichtkranz eines Schwarzen Lochs',
    ],
    prompt: [
      '只有一张发光的盘，为什么会看见上下两道弧？',
      'How can one glowing disk form two arcs?',
      '光る円盤は一つ。なぜ上下に弧が見える？',
      '원반은 하나인데 왜 위아래로 두 개의 호가 보일까요?',
      'Comment un seul disque lumineux forme-t-il deux arcs ?',
      '¿Cómo puede un solo disco luminoso formar dos arcos?',
      'Wie entstehen aus einer einzigen Scheibe zwei Lichtbögen?',
    ],
    note: [
      '本站模拟了光在不旋转黑洞附近的弯曲。α 是视线与盘面的夹角，色彩和时间尺度为示意。',
      'Fly2Sun simulated light bending near a non-rotating black hole. α is the viewing angle above the disk. Colours and timing are illustrative.',
      '自転しないブラックホール付近の光の曲がり方を当サイトで計算しました。αは円盤面と視線の角度。色と時間は模式的な表現です。',
      '회전하지 않는 블랙홀 근처에서 빛이 휘는 모습을 직접 모의했습니다. α는 원반 면과 시선 사이의 각도입니다. 색과 시간은 이해를 돕기 위한 표현입니다.',
      'Simulation Fly2Sun de la lumière déviée près d’un trou noir sans rotation. α indique l’angle de vue au-dessus du disque. Couleurs et durée sont indicatives.',
      'Simulación de Fly2Sun de la luz desviada cerca de un agujero negro sin rotación. α es el ángulo de visión sobre el disco. Colores y tiempos ilustrativos.',
      'Fly2Sun simuliert die Lichtablenkung an einem nicht rotierenden Schwarzen Loch. α misst den Blickwinkel zur Scheibenebene. Farben und Zeitmaßstab sind schematisch.',
    ],
    credit: 'Fly2Sun · Schwarzschild · NASA / Jeremy Schnittman',
    source: 'https://svs.gsfc.nasa.gov/13326/',
  },
  {
    id: 'rain',
    lesson: 13,
    object: 'sun',
    title: [
      '太阳上的雨',
      'Rain on the Sun',
      '太陽に降る雨',
      '태양에 내리는 비',
      'La pluie sur le Soleil',
      'Lluvia en el Sol',
      'Regen auf der Sonne',
    ],
    prompt: [
      '磁场看不见，是什么勾出了它的轮廓？',
      'What traces the invisible magnetic field?',
      '見えない磁場を描き出すものは何？',
      '보이지 않는 자기장을 그려 내는 것은 무엇일까요?',
      'Qu’est-ce qui dessine le champ magnétique invisible ?',
      '¿Qué revela la forma del campo magnético invisible?',
      'Was zeichnet das unsichtbare Magnetfeld nach?',
    ],
    note: [
      '太阳动力学天文台的极紫外实拍，颜色经过映射。跟随右上角的世界时，看看等离子体回落用了多久。',
      'Extreme ultraviolet observations from the Solar Dynamics Observatory, shown in false colour. Follow the UTC clock to time the plasma’s return.',
      '太陽観測衛星SDOの極端紫外線映像に色を付けました。右上の世界時でプラズマが戻る時間を追ってみましょう。',
      '태양활동관측위성의 극자외선 관측 영상에 색을 입혔습니다. 오른쪽 위의 세계시를 보며 플라스마가 돌아오는 시간을 재 보세요.',
      'Observations en ultraviolet extrême du satellite SDO, en fausses couleurs. Suivez l’heure UTC pour chronométrer la chute du plasma.',
      'Observaciones del ultravioleta extremo del observatorio solar SDO, en falso color. Usa el reloj UTC para medir cuánto tarda el plasma en volver.',
      'Aufnahmen des Sonnenobservatoriums SDO im extremen UV-Licht, in Falschfarben. Verfolge an der UTC-Uhr, wie lange das Plasma für den Rückweg braucht.',
    ],
    credit: 'NASA / SDO · AIA · Tom Bridgman / NASA SVS',
    source: 'https://svs.gsfc.nasa.gov/4026/',
  },
  {
    id: 'nursery',
    lesson: 2,
    object: 'heic0601a',
    title: [
      '飞入猎户座',
      'Into Orion',
      'オリオン大星雲へ',
      '오리온 대성운 속으로',
      'Voyage au cœur d’Orion',
      'Rumbo a Orión',
      'Ein Flug in den Orionnebel',
    ],
    prompt: [
      '换一双红外眼睛，星云里藏着多少颗星？',
      'How many stars emerge when we switch to infrared?',
      '赤外線で見ると、いくつの星が現れる？',
      '적외선으로 바꾸면 별이 얼마나 더 보일까요?',
      'Combien d’étoiles se révèlent dans l’infrarouge ?',
      '¿Cuántas estrellas aparecen al pasar al infrarrojo?',
      'Wie viele Sterne kommen im Infrarotlicht zum Vorschein?',
    ],
    note: [
      '根据哈勃和斯皮策的观测重建的三维飞行。分界线左侧是红外视野，右侧是可见光。云的纵深是模型推断。',
      'A 3D flight based on Hubble and Spitzer observations. Infrared appears left of the moving line, visible light on the right. Cloud depths are inferred.',
      'ハッブルとスピッツァーの観測から作った立体模型です。境界線の左は赤外線、右は可視光。雲の奥行きは推定です。',
      '허블과 스피처 관측으로 만든 입체 모형입니다. 경계선 왼쪽은 적외선, 오른쪽은 가시광선이며 구름의 깊이는 추정값입니다.',
      'Voyage en 3D d’après les observations de Hubble et de Spitzer. À gauche du trait, l’infrarouge. À droite, le visible. La profondeur des nuages est estimée.',
      'Vuelo en 3D basado en datos del Hubble y del Spitzer. A la izquierda de la línea, el infrarrojo. A la derecha, la luz visible. La profundidad de las nubes es estimada.',
      '3D-Flug nach Beobachtungen von Hubble und Spitzer. Links der Linie sieht man Infrarotlicht, rechts sichtbares Licht. Die Tiefe der Wolken ist geschätzt.',
    ],
    credit:
      'NASA, ESA, STScI, Caltech/IPAC · F. Summers, G. Bacon, R. Hurt, M. Kornmesser, Z. Levay, L. Frattare, J. DePasquale, M. Robberto, M. Gennaro, L. Hustak',
    source: 'https://svs.gsfc.nasa.gov/30957/',
  },
]
// The first three episode numbers are permanent. The classroom playlist follows lesson order.
const filmExtras = [
  '延伸短片',
  'Further viewing',
  '関連映像',
  '더 볼 영상',
  'Pour aller plus loin',
  'Más cortos',
  'Weitere Kurzfilme',
]
const filmModels = {
  comet: [
    '奥尔特云是推测模型。哈雷与恩克是两颗短周期彗星，用于展示彗发和彗尾。',
    'The Oort Cloud is a hypothesis. Halley and Encke are short-period comets shown for their coma and tail.',
    'オールトの雲は仮説上の模型です。コマと尾の例は短周期のハレー彗星とエンケ彗星です。',
    '오르트 구름은 가설 모형입니다. 코마와 꼬리의 예로 단주기 혜성 핼리와 엥케를 보여 줍니다.',
    'Le nuage d’Oort est hypothétique. Halley et Encke sont deux comètes à courte période illustrant la chevelure et la queue.',
    'La nube de Oort es hipotética. Halley y Encke son cometas de período corto que ilustran la cabellera y la cola.',
    'Die Oortsche Wolke ist hypothetisch. Die kurzperiodischen Kometen Halley und Encke zeigen Koma und Schweif.',
  ],
  clouds: [
    '木星自转画面由哈勃观测拼图投影到球面制成。',
    'Jupiter’s rotation is modelled by projecting Hubble mosaics onto a sphere.',
    '木星の自転はハッブルの合成画像を球面に投影して再現しました。',
    '허블의 관측 사진을 이어서 구에 투영해 목성의 자전을 재현했습니다.',
    'La rotation de Jupiter est reconstituée en projetant des mosaïques de Hubble sur une sphère.',
    'La rotación de Júpiter se recreó proyectando mosaicos del Hubble sobre una esfera.',
    'Für Jupiters Drehung wurden Hubble-Mosaike auf eine Kugel projiziert.',
  ],
  wind: [
    '太阳极紫外影像与空间站拍摄的极光取自不同日期，展示太阳风与极光的联系。',
    'Solar ultraviolet images and aurora photos from the ISS come from different dates.',
    '太陽の極端紫外線映像と宇宙ステーションからのオーロラの写真は撮影日が異なります。',
    '태양 극자외선 영상과 우주정거장의 오로라 사진은 서로 다른 날 촬영했습니다.',
    'Les images du Soleil en ultraviolet et les aurores vues de la station datent de jours différents.',
    'Las imágenes solares en ultravioleta y las auroras desde la estación se tomaron en fechas distintas.',
    'Die UV-Bilder der Sonne und die Polarlichtfotos von der ISS stammen von verschiedenen Tagen.',
  ],
  data: [
    '观测影像与数据',
    'Observations and data',
    '観測画像とデータ',
    '관측 영상과 자료',
    'Observations et données',
    'Observaciones y datos',
    'Beobachtungen und Daten',
  ],
  diagram: [
    '观测与模型示意',
    'Observations and models',
    '観測と模式図',
    '관측과 모형',
    'Observations et modèles',
    'Observaciones y modelos',
    'Beobachtungen und Modelle',
  ],
  stages: [
    '不同天体展示的演化阶段',
    'Stages shown by different objects',
    '別々の天体で見る進化の段階',
    '여러 천체로 보는 진화 단계',
    'Étapes illustrées par des astres différents',
    'Etapas ilustradas por distintos astros',
    'Entwicklungsstadien verschiedener Sterne',
  ],
  orbit: [
    '实拍与简化轨道示意，大小和距离未按比例',
    'Observations and simplified orbits. Sizes and distances are not to scale.',
    '観測画像と軌道の模式図。大きさと距離の縮尺は異なります。',
    '관측 영상과 단순화한 궤도입니다. 크기와 거리는 실제 비율과 다릅니다.',
    'Observations et orbites simplifiées. Tailles et distances hors échelle.',
    'Observaciones y órbitas simplificadas. Tamaños y distancias sin escala.',
    'Aufnahmen und vereinfachte Bahnen. Größen und Entfernungen sind nicht maßstäblich.',
  ],
  time: [
    '观测序列，时间加速',
    'Observation sequence in time-lapse',
    '観測画像のタイムラプス',
    '관측 영상의 시간 압축',
    'Observations en accéléré',
    'Observaciones a cámara rápida',
    'Beobachtungen im Zeitraffer',
  ],
}
const observationLinks = {
  sdo: ['NASA / SDO · AIA · T. Bridgman', 'https://svs.gsfc.nasa.gov/4026/'],
  nir: [
    'NASA, ESA, CSA, STScI · JWST / NIRSpec',
    'asset/webb/webbs-first-deep-field-nirspec-msa-emission-spectra',
  ],
  photometry: [
    'NASA/JPL-Caltech · Spitzer / TRAPPIST',
    'photojournal/trappist-1-planetary-orbits-and-transits',
  ],
  layers: ['Chandra / HST · 1E 0657-56', 'https://chandra.harvard.edu/photo/2006/1e0657/more.html'],
  opal: ['NASA, ESA · Hubble OPAL · A. Simon, M. Wong, G. Orton', 'svs/hubble-maps-jupiter-in-4k-ultra-hd'],
  hst: ['NASA, ESA · A. Simon, M. H. Wong, L. Hustak (STScI)', 'asset/hubble/rotation-of-jupiter'],
  cassini: [
    'NASA/JPL-Caltech/Space Science Institute · PIA21886',
    'photojournal/cassinis-inside-out-rings-movie',
  ],
  dawn: ['NASA/JPL-Caltech/UCLA/MPS/DLR/IDA · PIA18920', 'photojournal/ceres-awaits-dawn'],
  nh: ['NASA/JHUAPL/SwRI · PIA19688', 'photojournal/pluto-and-charon-in-color-barycentric-view-animation'],
  crab: [
    'NASA, ESA · Hubble / ACS · J. Hester (Arizona State University)',
    'image-detail/hs201637aanimatedgif',
  ],
  venusObs: ['NASA/SDO · HMI & AIA · T. Bridgman', 'svs/venus-transit-2012-from-solar-dynamics-observatory'],
  solarObs: ['NASA/SDO · AIA · Scott Wiessinger', 'svs/sdos-view-of-the-august-21-solar-eclipse'],
  glasses: ['NASA · ISO 12312-2', 'eclipses/safety'],
}
function nasaFrames(author, ids) {
  for (const id of ids.split(' '))
    observationLinks[id] = [author + ' · ' + id, 'https://images.nasa.gov/details/' + id]
}
nasaFrames('NASA / Aubrey Gemignani', 'NHQ201708210103 NHQ201708210102 NHQ201708210100 NHQ201708210104')
nasaFrames('NASA / Joel Kowsky', 'NHQ202211080009 NHQ202211080005 NHQ202211080006 NHQ202211080007')
nasaFrames('NASA / DSCOVR · EPIC', 'GSFC_20171208_Archive_e000670')
nasaFrames('NASA / ISS', 'iss030e119777')
nasaFrames('NASA / JAXA · Koichi Wakata', 'iss039e018322')
nasaFrames('NASA / ESA · Alexander Gerst', 'iss040e064832')
const classroomReels = [
  [
    'spirals',
    'heic0506a',
    'data',
    'heic0506a potm2208a',
    '谁住在旋臂里|Inside a spiral arm|渦巻きの腕の中へ|나선팔 속으로|Dans les bras d’une galaxie|Dentro de un brazo espiral|Im Spiralarm',
  ],
  [
    'lifetime',
    'heic1501a',
    'stages',
    'heic1501a heic1526a sdo heic0414a heic0515a',
    '恒星一生的岔路|Two fates for a star|星の二つの運命|별의 두 가지 운명|Deux destins pour une étoile|Dos destinos para una estrella|Zwei Wege für einen Stern',
  ],
  [
    'spectrum',
    'redshift',
    'diagram',
    'weic2209a nir',
    '追踪远去的谱线|The shifting lines of light|動くスペクトル線|움직이는 스펙트럼선|Les raies qui se décalent|Las líneas que se desplazan|Verschobene Spektrallinien',
  ],
  [
    'worlds',
    'trappist',
    'diagram',
    'trappist photometry',
    '星光里的七个世界|Seven worlds in starlight|星明かりの中の七つの世界|별빛 속 일곱 세계|Sept mondes dans la lumière|Siete mundos en la luz estelar|Sieben Welten im Sternenlicht',
  ],
  [
    'mass',
    'dark',
    'data',
    'dark layers',
    '子弹星系团的错位|The Bullet Cluster puzzle|弾丸銀河団のずれ|총알 은하단의 어긋남|Le mystère de l’amas du Boulet|El enigma del Cúmulo Bala|Das Rätsel des Bullet-Clusters',
  ],
  [
    'echo',
    'cmbfield',
    'data',
    'weic2209a cmbfield',
    '宇宙最初的余辉|The first afterglow|宇宙最初の残光|우주 최초의 잔광|La première lueur|El primer resplandor|Das erste Nachglühen',
  ],
  [
    'rock',
    'rocky',
    'diagram',
    'mercury venus earth mars',
    '四颗岩石，四种命运|Four rocky worlds|四つの岩石の世界|네 암석 행성의 운명|Quatre mondes rocheux|Cuatro mundos rocosos|Vier Felswelten',
  ],
  [
    'giants',
    'giants',
    'clouds',
    'opal hst saturn uranus neptune',
    '云顶之下|Beneath the clouds|雲の下には|구름 아래의 세계|Sous les nuages|Bajo las nubes|Unter den Wolken',
  ],
  [
    'rings',
    'rings',
    'orbit',
    'rings cassini mimas saturn',
    '土星环的节拍|The rhythm of Saturn’s rings|土星の環のリズム|토성 고리의 리듬|Le rythme des anneaux de Saturne|El ritmo de los anillos de Saturno|Der Takt der Saturnringe',
  ],
  [
    'belt',
    'belt',
    'orbit',
    'vesta dawn ceres',
    '穿越小行星带|Crossing the asteroid belt|小惑星帯を横切る|소행성대를 지나서|Traversée de la ceinture d’astéroïdes|Cruzar el cinturón de asteroides|Durch den Asteroidengürtel',
  ],
  [
    'kuiper',
    'kuiper',
    'orbit',
    'neptune pluto nh charon',
    '海王星之外|Beyond Neptune|海王星の向こうへ|해왕성 너머|Au-delà de Neptune|Más allá de Neptuno|Jenseits von Neptun',
  ],
  [
    'oort',
    'oort',
    'comet',
    'halley encke',
    '彗星从哪里来|Where comets come from|彗星はどこから来る？|혜성은 어디서 올까|D’où viennent les comètes ?|¿De dónde vienen los cometas?|Woher kommen Kometen?',
  ],
  [
    'aurora',
    'wind',
    'wind',
    'sdo iss039e018322 iss030e119777 iss040e064832',
    '从太阳到极光|From Sun to aurora|太陽からオーロラへ|태양에서 오로라까지|Du Soleil aux aurores|Del Sol a la aurora|Von der Sonne zum Polarlicht',
  ],
  [
    'lookback',
    'light',
    'data',
    'GSFC_20171208_Archive_e000670 sdo potw1343a heic1502a weic2209a',
    '光到达之前|Before light arrives|光が届くまで|빛이 도착하기까지|Le voyage de la lumière|El viaje de la luz|Unterwegs mit dem Licht',
  ],
  [
    'supernova',
    'sn',
    'stages',
    'sn weic2207a heic0515a crab pulsar',
    '爆炸之后的心跳|The pulse after the blast|爆発の後の鼓動|폭발 뒤의 맥박|Après l’explosion, une pulsation|El pulso tras la explosión|Der Puls nach der Explosion',
  ],
  [
    'transit',
    'transits',
    'diagram',
    'venusObs',
    '太阳上的黑点|A dot across the Sun|太陽を渡る点|태양을 가로지르는 점|Un point devant le Soleil|Un punto frente al Sol|Ein Punkt vor der Sonne',
  ],
  [
    'retrograde',
    'opposition',
    'orbit',
    'mars',
    '超越火星|Overtaking Mars|火星を追い越す|화성을 추월하다|Doubler Mars|Adelantar a Marte|Den Mars überholen',
  ],
  [
    'totality',
    'solarclipse',
    'time',
    'NHQ201708210103 solarObs NHQ201708210102 NHQ201708210100 NHQ201708210104 glasses',
    '最后一缕阳光|The last ray of sunlight|最後のひとすじの光|마지막 한 줄기 햇빛|Le dernier rayon de soleil|El último rayo de sol|Der letzte Sonnenstrahl',
  ],
  [
    'bloodmoon',
    'lunarclipse',
    'time',
    'NHQ202211080009 NHQ202211080005 NHQ202211080006 NHQ202211080007',
    '月亮穿过地影|Through Earth’s shadow|地球の影を渡る月|지구 그림자 속으로|Dans l’ombre de la Terre|Por la sombra de la Tierra|Durch den Erdschatten',
  ],
]
for (const [index, [id, object, type, assets, titles]] of classroomReels.entries()) {
  const lesson = index + 1
  films.push({
    id,
    object,
    lesson,
    title: titles.split('|'),
    note: filmModels[type],
    assets: assets.split(' '),
  })
}
const episodes = [films[0], ...films.slice(3)]
const extras = films.slice(1, 3)
const playlist = [...episodes, ...extras]
function filmSources(f) {
  if (!f.assets) return '<p>' + f.credit + '</p>' + link(f.source, t('查阅原始资料', 'Source material'))
  return f.assets
    .map((key) => {
      if (!observationLinks[key]) return '<p>' + credit(key) + '</p>'
      const [label, path] = observationLinks[key]
      return (
        '<p>' +
        link(path.startsWith('https://') ? path : 'https://science.nasa.gov/' + path + '/', label) +
        '</p>'
      )
    })
    .join('')
}

function filmCard(f, compact = false, defer = false) {
  return `<a class="filmCard${compact ? ' filmCompact' : ''}" href="#films/${f.id}" data-film="${f.id}">
    <span class="filmStill"><img loading="lazy" decoding="async" width="960" height="540" ${defer ? 'data-src' : 'src'}="films/${f.id}.webp" alt=""><span class="filmPlay">${icon('play', 23)}</span><span class="filmDuration">00:30</span></span>
    <span class="filmCopy"><strong>${filmLabel(f.title)}</strong><span>${f.prompt ? filmLabel(f.prompt) : t(...lessons[f.lesson].slice(2))[0]}</span></span>
  </a>`
}
function filmShelf() {
  return `<section class="filmShelf"><div class="sectionHead"><h2>${icon('star', 25)}${filmLabel(filmSeries)}${lang === 'zh' ? '<small>Cosmic shorts</small>' : ''}</h2>${jump('films', t('查看全部', 'View all') + ' · ' + films.length)}</div>
    <div class="filmGrid">${films
      .slice(0, 3)
      .map((f) => filmCard(f))
      .join('')}</div></section>`
}
function relatedFilm(key, value) {
  const f = playlist.find((f) => f[key] === value)
  return f ? filmCard(f, true) : ''
}
function filmIndex() {
  const list = (items) => items.map((f) => filmCard(f, false, true)).join('')
  return `<section class="filmIndex">${back('learn', t('天文课堂', 'Astronomy Lab'))}
   <div class="kicker">FLY2SUN · ${films.length} × 00:30</div>
   <h1>${filmLabel(filmSeries)}</h1>
   <div class="filmGrid">${list(episodes)}</div>
   <h2>${filmLabel(filmExtras)}</h2>
   <div class="filmGrid">${list(extras)}</div></section>`
}
// Native lazy loading can fetch most of a long list on a fast connection.
let filmObserver
function initFilmIndex() {
  const loadPoster = (img) => {
    img.src = img.dataset.src
    img.removeAttribute('data-src')
  }
  const posters = all('.filmIndex img[data-src]')
  if (!window.IntersectionObserver) return posters.forEach(loadPoster)
  filmObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting || !target.isConnected) continue
        observer.unobserve(target)
        loadPoster(target)
      }
    },
    { rootMargin: '180px 0px' },
  )
  posters.forEach((img) => filmObserver.observe(img))
}
function filmPage(id) {
  if (!id) return filmIndex()
  const f = playlist.find((item) => item.id === id)
  if (!f) return filmIndex()
  const idx = playlist.indexOf(f)
  const adjacent = [
    playlist[(idx + playlist.length - 1) % playlist.length],
    playlist[(idx + 1) % playlist.length],
  ]
  return `<section class="cinema">
    <div class="filmHeading">${back('films', filmLabel(filmSeries))}<span>${extras.includes(f) ? filmLabel(filmExtras) : t('第 ' + pad(f.lesson + 1) + ' 课', 'LESSON ' + pad(f.lesson + 1))}</span></div>
    <div class="screening">
      <div>
        <video aria-label="${filmLabel(f.title)}" data-id="${f.id}" preload="none" controls playsinline poster="films/${f.id}.webp" width="1600" height="900" src="films/${f.id}.mp4">
          ${filmLanguages.map((code) => `<track kind="subtitles" srclang="${code}" label="${languages[code]}" ${location.protocol === 'file:' ? '' : `src="films/${f.id}.${code}.vtt"`} ${lang === code ? 'default' : ''}>`).join('')}
          <a href="films/${f.id}.mp4">${filmLabel(f.title)}</a>
        </video>
        <details class="filmWords" hidden><summary>${filmLabel(filmTranscript)}</summary><div></div></details>
      </div>
      <div class="filmNotes">
        <div class="kicker">FLY2SUN · 00:30</div><h1>${filmLabel(f.title)}</h1>
        <p>${f.assets ? t(...lessons[f.lesson].slice(2))[1] : filmLabel(f.note)}</p>${f.assets ? `<p class="filmFormat">${filmLabel(f.note)}</p>` : ''}
        ${jump('lesson/' + f.lesson, t(...lessons[f.lesson].slice(2))[0])}
        ${jump('object/' + f.object, entry(getObj(f.object)).name)}
        <details><summary>${t('影像说明', 'Image credits')}</summary>${filmSources(f)}</details>
      </div>
    </div>
    <div class="filmQueue">${adjacent.map((item) => filmCard(item, true)).join('')}</div>
  </section>`
}
// An explicit poster click can start playback. Opening a shared URL stays quiet.
let requestedFilm = ''
let localCues
// Browsers can block file:// WebVTT even beside a local video.
function readLocalCues() {
  if (!localCues) {
    localCues = new Promise((resolve) => {
      const script = document.createElement('script')
      script.src = 'films/offline.js'
      script.onload = () => resolve(window.flyFilmCaptions)
      document.head.append(script)
    })
  }
  return localCues
}
function initFilm(resume) {
  const video = $('.cinema video')
  const subtitles = video.querySelector('track[default]')
  const words = $('.filmWords')
  function transcript() {
    if (!subtitles.track.cues) return
    const items = Array.from(subtitles.track.cues, (cue) => {
      const button = document.createElement('button')
      const time = document.createElement('span')
      time.textContent = '00:' + pad(Math.floor(cue.startTime))
      button.append(time, cue.text.replace(/\n/g, lang === 'zh' || lang === 'ja' ? '' : ' '))
      button.onclick = () => {
        video.currentTime = cue.startTime + 0.01
        video.play().catch(() => {})
      }
      return button
    })
    words.querySelector('div').replaceChildren(...items)
    words.hidden = !items.length
  }
  if (location.protocol === 'file:' && window.VTTCue) {
    readLocalCues().then((all) => {
      if (!video.isConnected) return
      for (const el of video.querySelectorAll('track')) {
        for (const cue of all[video.dataset.id][el.srclang]) el.track.addCue(new VTTCue(...cue))
      }
      transcript()
    })
  } else subtitles.addEventListener('load', transcript)
  for (const el of video.querySelectorAll('track')) el.track.mode = el === subtitles ? 'showing' : 'disabled'
  if (subtitles.readyState === 2) transcript()
  if (resume) {
    video.currentTime = resume.time
    video.volume = resume.volume
    video.muted = resume.muted
    video.playbackRate = resume.rate
  }
  if (resume?.playing || requestedFilm === video.dataset.id) video.play().catch(() => {})
}
