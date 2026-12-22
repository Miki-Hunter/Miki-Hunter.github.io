addWords(`
Field notes|観測ノート|관측 노트|Notes d’observation|Notas de observación|Beobachtungsnotizen
Eight rounds, 100 points each. Top five per game on this browser.|全8問、各100点。ゲーム別の上位5件をこのブラウザに保存。|8문제, 각 100점. 이 브라우저에 게임별 상위 5개를 저장합니다.|8 manches de 100 points. Les 5 meilleurs scores par jeu restent dans ce navigateur.|8 rondas de 100 puntos. Se guardan aquí los 5 mejores resultados por juego.|8 Runden à 100 Punkte. Dieser Browser speichert die besten 5 je Spiel.
Rocky planets|地球型惑星|지구형 행성|Planètes telluriques|Planetas rocosos|Gesteinsplaneten
Giant planets|巨大惑星|거대 행성|Planètes géantes|Planetas gigantes|Riesenplaneten
Planetary rings|惑星の環|행성의 고리|Anneaux planétaires|Anillos planetarios|Planetenringe
Asteroid belt|小惑星帯|소행성대|Ceinture d’astéroïdes|Cinturón de asteroides|Asteroidengürtel
Kuiper belt|カイパーベルト|카이퍼대|Ceinture de Kuiper|Cinturón de Kuiper|Kuipergürtel
Oort cloud|オールトの雲|오르트 구름|Nuage d’Oort|Nube de Oort|Oortsche Wolke
Solar wind|太陽風|태양풍|Vent solaire|Viento solar|Sonnenwind
Light travel time|光の伝播時間|빛의 이동 시간|Temps de parcours de la lumière|Tiempo de viaje de la luz|Lichtlaufzeit
Supernovae|超新星|초신성|Supernovæ|Supernovas|Supernovae
Transits|通過現象|통과 현상|Transits|Tránsitos|Transite
Opposition|衝|충|Opposition|Oposición|Opposition
Solar eclipses|日食|일식|Éclipses solaires|Eclipses solares|Sonnenfinsternisse
Lunar eclipses|月食|월식|Éclipses lunaires|Eclipses lunares|Mondfinsternisse
Check the scale|数値を確認|규모 확인|Vérifier l’échelle|Verificar la escala|Größenordnung prüfen
Milky Way|天の川銀河|우리은하|Voie lactée|Vía Láctea|Milchstraße
Black holes|ブラックホール|블랙홀|Trous noirs|Agujeros negros|Schwarze Löcher
Dark matter|暗黒物質|암흑 물질|Matière noire|Materia oscura|Dunkle Materie
Cosmological redshift|宇宙論的赤方偏移|우주론적 적색편이|Décalage cosmologique|Corrimiento cosmológico|Kosmologische Rotverschiebung
Microwave background|宇宙背景放射|우주 배경 복사|Fond diffus cosmologique|Fondo de microondas|Hintergrundstrahlung
`)
const contests = [
  ['认星挑战', 'Identify'],
  ['谁的半径更大？', 'Larger radius'],
  ['谁公转更慢？', 'Longer orbit period'],
]
function gamePage() {
  return (
    title(
      '星际游戏',
      'Games',
      t(
        '每轮 8 题，答对得 100 分。各项前五名保存在本机浏览器。',
        'Eight rounds, 100 points each. Top five per game on this browser.',
      ),
    ) +
    '<div class="arena">' +
    contests
      .map(
        ([cn, eng], i) =>
          `<button data-game="${i}">${photo(['heic0506a', 'jupiter', 'neptune'][i])}<strong>${t(cn, eng)}</strong></button>`,
      )
      .join('') +
    '</div><section id="round" aria-live="polite"></section>'
  )
}
function initGames() {
  const box = $('#round')
  const pick = (a) => a[Math.floor(Math.random() * a.length)]
  document.querySelectorAll('[data-game]').forEach(
    (b) =>
      (b.onclick = () => {
        const i = +b.dataset.game,
          key = 'fly2sun.top.' + i,
          field = i === 1 ? 'radius' : 'days'
        let points = 0,
          n = 0,
          top = []
        try {
          top = JSON.parse(localStorage.getItem(key) || '[]').filter(Number.isFinite)
        } catch {}
        const pool = i ? planets : atlas.slice(0, 30)
        const used = new Set()
        function next() {
          if (n === 8) {
            top = [...top, points].sort((a, b) => b - a).slice(0, 5)
            try {
              localStorage.setItem(key, JSON.stringify(top))
            } catch {
              notify(t('仅本次访问有效', 'Saved for this visit only'))
            }
            box.innerHTML = `<h2>${points} / 800</h2><p>TOP 5 · ${top.join('　·　')}</p><button class="primary">${t('再来一轮', 'Play')}</button>`
            box.querySelector('button').onclick = () => b.click()
            return
          }
          const a = pick(pool.filter((x) => !used.has(x.id)))
          used.add(a.id)
          const choices = [a]
          while (choices.length < (i ? 2 : 4)) choices.push(pick(pool.filter((x) => !choices.includes(x))))
          const answer = i && choices[1][field] > a[field] ? choices[1] : a
          for (let j = choices.length - 1; j; j--) {
            const k = Math.floor(Math.random() * (j + 1))
            ;[choices[j], choices[k]] = [choices[k], choices[j]]
          }
          box.innerHTML = `<h2>${++n}/8 · ${t(...contests[i])}</h2>${i ? '' : photo(a.id)}<div class="arena">${choices.map((x) => `<button>${i ? photo(x.id) : ''}${entry(x).name}</button>`).join('')}</div><p></p>`
          box.querySelectorAll('button').forEach(
            (button, j) =>
              (button.onclick = () => {
                const ok = choices[j] === answer
                points += ok ? 100 : 0
                box.querySelectorAll('button').forEach((el) => (el.disabled = true))
                box.querySelector('p').innerHTML =
                  (ok ? '✓ +100' : '× ' + entry(answer).name) +
                  ' · ' +
                  (i
                    ? choices
                        .map((x) => entry(x).name + ' ' + x[field] + (i === 1 ? ' km' : ' d'))
                        .join(' / ')
                    : entry(a).lead) +
                  ' <button class="primary">→</button>'
                const go = box.querySelector('p button')
                go.onclick = next
                go.focus()
              }),
          )
        }
        next()
        box.scrollIntoView({ block: 'center' })
      }),
  )
}
for (const line of `
1990.04|哈勃升空|Hubble launches|升到大气层外消除了视宁度限制，首批影像却暴露主镜球差。1993 年航天员安装校正光学系统，使在轨维修成为任务转折点。|Above the atmosphere, a mirror flaw still blurred images. Corrective optics installed in 1993 transformed the mission.|hubble
1989.08|掠过海王星|Neptune flyby|旅行者二号借行星引力改变轨道，在最后一次行星近遇中记录大暗斑，又在海卫一发现喷流。一次飞掠留下了两类大气活动的证据。|Voyager 2 imaged a dark storm and plumes on Triton in its last planetary encounter.|voyager
1977.09|旅行者一号出发|Voyager 1 launches|利用木星和土星的接力加速，探测器在土卫六附近测量大气。近距离观测的代价是轨道转出黄道面，无法继续访问冰巨星。|A Titan encounter probed its atmosphere but deflected the craft out of the plane of the planets.|voyager
1976.07|海盗一号着陆|Viking 1 lands|着陆器在火星克律塞平原拍摄地平线，测量土壤化学性质。生命探测实验的反应有多种解释，提醒研究者引入非生物对照。|At Chryse Planitia chemical experiments gave ambiguous results. Abiotic controls matter in life detection.|viking-1
1971.11|首颗火星人造卫星|First Mars orbiter|水手九号抵达时全球沙尘遮挡地表。等待尘埃沉降后，反复测绘显露出火山、峡谷与古老河道，轨道观测克服了飞掠时间短的限制。|Mariner 9 waited out a dust storm. Repeated passes revealed volcanoes, canyons and dry channels.|mariner-9
1969.07|人类登月|First lunar footsteps|阿波罗十一号在静海着陆。带回的玄武岩可以测定火山活动年代，留在月面的反射器则使地月距离成为可反复测量的物理量。|Apollo 11 returned basalt for dating and left a reflector for repeatable Earth–Moon ranging.|apollo-11
1968.12|首次载人绕月|Humans orbit the Moon|阿波罗八号绕月十圈，航天员亲眼看到月背，并拍下地球从月面地平线上升起的景象。绕月导航和返航得到实际检验。|Apollo 8 tested navigation and return over ten lunar orbits. Earthrise framed our planet above the lunar horizon.|apollo-8
1965.07|首次近观火星|First close views of Mars|水手四号传回的少量画幅布满撞击坑。后来任务拍到了截然不同的地貌，说明有限取样很容易影响我们对整颗行星的印象。|Mariner 4 sampled cratered terrain. Later missions revealed how strongly sparse coverage biased that first picture.|mariner-4
1962.12|飞越金星|Venus encounter|水手二号用微波辐射计扫描金星，比较圆面中心与边缘的亮度，支持高温来自云层下方的解释。|Mariner 2 compared microwave brightness across Venus and located intense heat below the clouds.|mariner-2
1958.01|发现辐射带的线索|Radiation belt clues|探险者一号的计数器在部分轨道上读数为零。后续观测表明强辐射使仪器饱和，零读数也可能来自过强的信号。|Explorer 1 returned puzzling zero counts. Follow-up measurements revealed detector saturation by trapped particles.|explorer-1
1946.10|从太空拍摄地球|Earth from space|搭载在高空火箭上的相机把胶片送回地面。地球的大范围云系首次从太空高度进入镜头，为后来的气象卫星提供直观示范。|A rocket camera returned film showing broad cloud patterns from space, foreshadowing weather satellites.|-
1920s|银河系之外|Beyond the Milky Way|哈勃在仙女座辨认出造父变星，利用周期与光度的关系测距。结果远超当时银河系尺度估计，旋涡星云成为独立星系。|Cepheid periods in Andromeda implied distances beyond the Milky Way, establishing separate galaxies.|hubble
1846|由摄动寻找海王星|Predicting Neptune|天王星位置偏离预测，数学家反推未知天体的位置。柏林的观测者在预报区域找到海王星，轨道残差变成了发现工具。|Residuals in the orbit of Uranus led observers in Berlin to Neptune near a predicted position.|-
1676|光传播需要时间|Light takes time|罗默发现木卫一食的时刻随地木距离系统变化。当地球远离木星，光要多走一段路，连续多次计时后差异显现。|Rømer tracked eclipses of Io. Accumulated delays followed the changing light path between Jupiter and Earth.|-
1610|木星旁的四个光点|Four lights near Jupiter|伽利略逐夜记录光点在木星两旁换位。它们跟随木星移动却又反复穿越，说明地球以外也有天体充当运动中心。|Galileo saw points change sides while following Jupiter, revealing a centre of motion beyond Earth.|-
1054|白昼可见的客星|A daylight guest star|中国天文学家记录金牛座方向出现客星。今天将蟹状星云丝状物的膨胀向过去外推，可以同这次历史爆发相互印证。|Chinese observers recorded a guest star. Expanding filaments in the Crab connect a modern remnant to the historic event.|-
`
  .trim()
  .split('\n')) {
  const fields = line.split('|'),
    id = fields.pop()
  events.push([...fields, science + (id === '-' ? '' : 'mission/' + id + '/')])
}
