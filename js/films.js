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
function filmCard(f, compact = false) {
  return `<a class="filmCard${compact ? ' filmCompact' : ''}" href="#films/${f.id}" data-film="${f.id}">
    <span class="filmStill"><img loading="lazy" width="960" height="540" src="films/${f.id}.webp" alt=""><span class="filmPlay">${icon('play', 23)}</span><span class="filmDuration">00:30</span></span>
    <span class="filmCopy"><strong>${filmLabel(f.title)}</strong><span>${filmLabel(f.prompt)}</span></span>
  </a>`
}
function filmShelf() {
  return `<section class="filmShelf"><div class="sectionHead"><h2>${icon('star', 25)}${filmLabel(filmSeries)}${lang === 'zh' ? '<small>Cosmic shorts</small>' : ''}</h2></div>
    <div class="filmGrid">${films.map((f) => filmCard(f)).join('')}</div></section>`
}
function relatedFilm(key, value) {
  const f = films.find((f) => f[key] === value)
  return f ? filmCard(f, true) : ''
}
function filmPage(id) {
  const f = films.find((item) => item.id === id) || films[0]
  return `<section class="cinema">
    <div class="filmHeading">${back('home', filmLabel(filmSeries))}<span>${pad(films.indexOf(f) + 1)} / ${pad(films.length)}</span></div>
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
        <p>${filmLabel(f.note)}</p>
        ${jump('lesson/' + f.lesson, t(...lessons[f.lesson].slice(2))[0])}
        ${jump('object/' + f.object, entry(getObj(f.object)).name)}
        <details><summary>${t('影像说明', 'Image credits')}</summary><p>${f.credit}</p>${link(f.source, t('查阅原始资料', 'Source material'))}</details>
      </div>
    </div>
    <div class="filmQueue">${films
      .filter((item) => item !== f)
      .map((item) => filmCard(item, true))
      .join('')}</div>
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
