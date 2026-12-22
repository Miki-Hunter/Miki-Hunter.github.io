const missionText = [
  [
    '静海降落',
    'Tranquility landing',
    '按住左右键控制横向推力，按 ↑ 或空格向上喷推。落在青色区域，接地时水平速度不超过 1.5 m/s，下降速度不超过 2.5 m/s。落点越准、速度越低、余油越多，分数越高。',
    'Hold left or right for lateral thrust. Hold the up arrow or space for lift. Land on the cyan pad with horizontal speed at most 1.5 m/s and descent at most 2.5 m/s. Precision, gentle contact and spare fuel earn points.',
  ],
  [
    '引力穿门',
    'Gravity slalom',
    '在探测器上方点选发射方向和速度，或调节滑块。虚线只预测前 1.5 秒。依次穿过三道光环，每道 1000 分，全部通过还有时间奖励。撞向行星、飞出屏幕或超时都会结束。',
    'Aim above the probe or use the sliders to set direction and speed. Dots predict only the first 1.5 seconds. Pass three gates in order for 1000 points each and a time bonus for all three. Collision, escape or timeout ends the flight.',
  ],
  [
    '近地防线',
    'Orbital defence',
    '点击陨石即将经过的位置。拦截弹约 0.43 秒后起爆，冷却 0.4 秒。提前瞄准，高空命中并维持连击。守住 45 秒，最多允许三颗陨石穿过防线。也可用方向键移动准星，空格发射。',
    'Tap where a rock will be in a moment. Charges explode after about 0.43 seconds and need 0.4 seconds to reload. Aim ahead for altitude and streak bonuses. Defend for 45 seconds and lose fewer than four shields. You can also aim with arrows and fire with space.',
  ],
]
let stopGames = () => {}
function gamePage() {
  return (
    title(
      '星际游戏',
      'Games',
      t(
        '三次任务，三种飞行难题。先在本机练习，完成后可选择提交成绩。',
        'Three missions in space. Practise locally and choose whether to submit your score after each run.',
      ),
    ) +
    `<div id="missions"><div class="switcher">${missionText.map(([c, e], i) => `<button data-mode="${i}"><span>0${i + 1}</span> ${t(c, e)}</button>`).join('')}</div>
 <div class="consoleGrid"><section><div class="display"><canvas tabindex="0" width="1080" height="630"></canvas><div class="hud"></div></div>
 <div id="controls"></div><div class="run"><button id="run" class="primary"></button><button id="restart" class="outline">${t('重置', 'Reset')}</button><button id="upload" class="outline" hidden>${t('提交成绩', 'Submit score')}</button></div>
 <p id="report" role="status"></p></section>
 <aside><h2 id="missionName"></h2><p id="brief"></p>
 <h3>${t('全球前五名', 'Global top five')}</h3><ol id="leaders"></ol><h3>${t('本机前五名', 'Local top five')}</h3><p id="records"></p>
 <p class="note">${t('提交时发送随机设备编号和本局操作，由服务器复算。榜单仅公开代号和分数，每个代号取最高分。', 'Submitting sends a random device identifier and the controls used during this run for server verification. The board shows only a pilot code and the best score per pilot.')}</p></aside></div></div>`
  )
}
function initGames() {
  const canvas = $('#missions canvas'),
    c = canvas.getContext('2d'),
    hud = $('.hud'),
    run = $('#run'),
    report = $('#report'),
    upload = $('#upload')
  const buttons = all('[data-mode]'),
    listeners = [],
    cursor = [360, 205],
    keys = new Set(),
    touch = new Map()
  let s,
    mode,
    log,
    queued,
    held,
    paused,
    running,
    raf,
    last,
    elapsed = 0,
    device = get('flight.id'),
    board = null,
    pilot = get('flight.pilot')
  const listen = (el, type, cb) => {
    el.addEventListener(type, cb)
    listeners.push(() => el.removeEventListener(type, cb))
  }
  const dot = (x, y, r, color, stroke = false) => {
    c.beginPath()
    c.arc(x, y, r, 0, 2 * Math.PI)
    if (stroke) {
      c.strokeStyle = color
      c.stroke()
    } else {
      c.fillStyle = color
      c.fill()
    }
  }
  const line = (a, b, x, y, color, width = 1) => {
    c.lineWidth = width
    c.strokeStyle = color
    c.beginPath()
    c.moveTo(a, b)
    c.lineTo(x, y)
    c.stroke()
  }
  const mint = '#76ffdb',
    gold = '#ffce78',
    red = '#ff907d'
  const backdrop = document.createElement('canvas')
  backdrop.width = 1080
  backdrop.height = 630
  const bg = backdrop.getContext('2d')
  const buildSky = () => {
    const grad = bg.createRadialGradient(540, 382, 0, 540, 360, 700)
    grad.addColorStop(0, ['#162643', '#132d47', '#291d49'][mode])
    grad.addColorStop(1, '#030911')
    bg.fillStyle = grad
    bg.fillRect(0, 0, 1080, 630)
    for (let i = 0; i < 320; i++) {
      bg.fillStyle = ['#bef4ff77', '#ffffff99', '#cdadff77'][i % 3]
      bg.fillRect(
        (i * 613) % 1080,
        Math.floor(Math.abs(Math.sin(i * 22.13)) * 628),
        i % 6 ? 1 : 2,
        i % 6 ? 1 : 2,
      )
    }
  }
  const label = (txt, x, y, color, size = 16) => {
    c.fillStyle = color
    c.font = 'bold ' + size + 'px monospace'
    c.textAlign = 'center'
    c.fillText(txt, x, y)
  }
  function paint() {
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.drawImage(backdrop, 0, 0)
    c.scale(1.5, 1.5)
    c.lineWidth = 1.5
    let text = ''
    if (mode === 0) {
      for (let n = 0; n < 2; n++) {
        c.beginPath()
        c.moveTo(0, 420)
        for (let x = 0; x <= 720; x += 8)
          c.lineTo(x, n ? 377 + 4 * Math.sin(x / 16) : 352 + 17 * Math.cos(x / 53) + 6 * Math.sin(x / 8))
        c.lineTo(720, 420)
        c.fillStyle = n ? '#364158' : '#192942'
        c.fill()
      }
      for (let x = 25; x < 720; x += 44) {
        c.beginPath()
        c.ellipse(x, 398 + 10 * Math.sin(x), 10, 3, 0, 0, 7)
        c.fillStyle = '#121f35'
        c.fill()
      }
      line(s.pad - 62, 376, s.pad + 62, 376, mint, 5)
      for (const x of [s.pad - 62, s.pad + 62]) {
        line(x, 376, x, 350, mint)
        dot(x, 350, 3, mint)
      }
      c.setLineDash([4, 7])
      line(s.x, s.y + 14, s.x, 375, '#c7eaff88')
      c.setLineDash([])
      c.save()
      c.translate(s.x, s.y)
      for (const k of [-1, 1]) {
        line(k * 5, 2, k * 14, 13, '#bed9f4', 3)
        line(k * 9, 13, k * 19, 13, 'white', 2)
        if (held & (k < 0 ? 2 : 1) && s.fuel && running) line(k * 10, 0, k * 25, 0, gold, 4)
      }
      if (held & 4 && s.fuel && running) {
        line(0, 6, 0, 22 + 4 * Math.sin(s.tick * 2), gold, 7)
        line(0, 6, 0, 19, '#fff', 3)
      }
      c.fillStyle = '#e8eef8'
      c.fillRect(-10, -8, 20, 15)
      c.fillStyle = '#5484b5'
      c.fillRect(-7, -6, 14, 6)
      c.fillStyle = gold
      c.fillRect(-12, 3, 24, 5)
      c.restore()
      for (const [x, y, v] of [
        [90, 61, s.vx],
        [90, 88, s.vy],
      ])
        label(
          (y === 61 ? '↔ ' : '↕ ') + v.toFixed(1) + ' m/s',
          x,
          y,
          Math.abs(v) <= (y === 61 ? 1.5 : 2.5) ? mint : gold,
          18,
        )
      text =
        '↥ ' +
        Math.max(0, (362 - s.y) / 4).toFixed(1) +
        ' m　 ◩ ' +
        Math.ceil(s.fuel / 2.8) +
        '%　' +
        (s.tick / 30).toFixed(1) +
        ' s'
    } else if (mode === 1) {
      const grad = c.createRadialGradient(338, 192, 4, 360, 218, 58)
      grad.addColorStop(0, '#ffcea7')
      grad.addColorStop(0.6, '#c36449')
      grad.addColorStop(1, '#170f28')
      dot(360, 218, 54, grad)
      dot(360, 218, 58, '#ffc29355', true)
      for (let i = 0; i < 5; i++) dot(360, 218, 90 + i * 38, '#85cceb18', true)
      Flight.gates.forEach(([x, y], i) => {
        const color = i < s.pass ? mint : i === s.pass ? gold : '#85a6ce'
        c.lineWidth = 3
        dot(x, y, 29, color, true)
        label(i < s.pass ? '✓' : i + 1, x, y + 7, color, 20)
      })
      if (!s.launched) {
        const prediction = { ...s }
        Flight.launch(prediction, +$('#angle').value, +$('#speed').value)
        for (let i = 0; i < 45; i++) {
          if (Flight.gravity(prediction)) break
          if (i % 3 === 0) dot(prediction.x, prediction.y, 2, mint)
        }
      }
      for (const [x, y] of s.trail) dot(x, y, 1.5, '#5ffaea88')
      dot(s.x, s.y, 12, '#82ffff40')
      dot(s.x, s.y, 5, 'white')
      text = s.pass + ' / 3　✦ ' + s.score + '　' + ((1200 - s.tick) / 30).toFixed(1) + ' s'
    } else {
      for (let i = 0; i < 4; i++)
        line(10 + i * 177, 383, 179 + i * 177, 383, i < s.life ? mint : '#572c47', 5)
      for (const r of s.rocks) {
        line(r.x - r.vx * 0.34, r.y - r.vy * 0.34, r.x, r.y, '#ff896e55', 9)
        line(r.x - r.vx * 0.25, r.y - r.vy * 0.25, r.x, r.y, gold, 3)
        dot(r.x, r.y, r.r, red)
        dot(r.x + 1, r.y - 1, r.r - 3, '#784048')
        dot(r.x + 5 * Math.cos(r.spin + s.tick / 18), r.y - 3, 3, '#492631')
      }
      for (const b of s.bursts) {
        const r = b.age < 13 ? 18 - b.age : 2 * (b.age - 12)
        dot(b.x, b.y, r, '#52faff33')
        c.lineWidth = 2
        dot(b.x, b.y, r, b.age < 13 ? gold : mint, true)
      }
      const [x, y] = cursor
      dot(x, y, 14, s.cool ? gold : mint, true)
      line(x - 22, y, x + 22, y, 'white')
      line(x, y - 22, x, y + 22, 'white')
      text = '✦ ' + s.score + '　 ×' + s.combo + '　 ◇ ' + s.life + '　 ' + Math.ceil(45 - s.tick / 30) + ' s'
    }
    if (hud.textContent !== text) hud.textContent = text
  }
  function ranks() {
    const rows = board?.filter((r) => r.mode === mode)
    $('#leaders').innerHTML = rows?.length
      ? rows
          .map(
            (r, i) =>
              `<li class="${r.pilot === pilot ? 'mine' : ''}">${i + 1}　${r.pilot} <b>${r.points}</b></li>`,
          )
          .join('')
      : '<li>' + (board === false ? t('暂时离线', 'Offline') : board ? '—' : '…') + '</li>'
    $('#records').textContent = records().join(' · ') || '—'
  }
  function records() {
    try {
      return JSON.parse(get('mission.' + mode) || '[]').filter(Number.isFinite)
    } catch {
      return []
    }
  }
  function reset(m) {
    cancelAnimationFrame(raf)
    mode = m
    s = Flight.start(mode)
    paused = running = false
    keys.clear()
    touch.clear()
    held = queued = 0
    log = []
    elapsed = 0
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === m))
    const [cn, enTitle, desc, eng] = missionText[m]
    canvas.style.touchAction = m === 0 ? 'pan-y' : 'none'
    $('#missionName').textContent = canvas.ariaLabel = t(cn, enTitle)
    $('#brief').textContent = t(desc, eng)
    upload.hidden = true
    upload.disabled = false
    report.textContent = ''
    run.textContent = t('开始', 'Play')
    const controls = $('#controls')
    if (m === 0)
      controls.innerHTML = [1, 4, 2]
        .map((v, i) => `<button data-thrust="${v}">${['◀', '▲', '▶'][i]}</button>`)
        .join('')
    if (m === 1)
      controls.innerHTML = `<label>${t('角度', 'Angle')} <output></output><input type="range" min="5" max="135" value="80" id="angle"></label><label>${t('速度', 'Speed')} <output></output><input type="range" min="45" max="150" value="86" id="speed"></label>`
    if (m === 2) controls.innerHTML = ''
    if (!m)
      for (const btn of all('[data-thrust]')) {
        btn.onpointerdown = (e) => {
          e.preventDefault()
          btn.setPointerCapture(e.pointerId)
          touch.set(e.pointerId, +btn.dataset.thrust)
        }
        btn.onlostpointercapture = btn.onpointerup = btn.onpointercancel = (e) => touch.delete(e.pointerId)
      }
    buildSky()
    ranks()
    if (m === 1) aim()
    else paint()
  }
  function aim() {
    for (const input of all('#controls input'))
      input.previousElementSibling.value = input.value + (input.id === 'angle' ? '°' : '')
    paint()
  }
  $('#controls').oninput = aim
  buttons.forEach((b, i) => (b.onclick = () => reset(i)))
  $('#restart').onclick = () => reset(mode)
  function pause() {
    if (!running) return
    running = false
    paused = true
    keys.clear()
    touch.clear()
    queued = 0
    cancelAnimationFrame(raf)
    run.textContent = t('继续', 'Resume')
  }
  run.onclick = () => {
    if (running) {
      pause()
      return
    }
    if (s.over) {
      reset(mode)
      return
    }
    if (mode === 1 && !paused) {
      log = [+$('#angle').value, +$('#speed').value]
      Flight.launch(s, ...log)
      all('#controls input').forEach((x) => (x.disabled = true))
    }
    running = true
    paused = false
    last = performance.now()
    run.textContent = t('暂停', 'Pause')
    canvas.focus({ preventScroll: true })
    if (canvas.getBoundingClientRect().top < 50 || run.getBoundingClientRect().bottom > innerHeight)
      canvas.closest('section').scrollIntoView({ block: 'center' })
    raf = requestAnimationFrame(frame)
  }
  function finish() {
    running = false
    run.textContent = t('再来一局', 'Retry')
    report.textContent =
      (s.won
        ? t('任务完成', 'Mission complete')
        : mode === 0
          ? t('着陆失败', 'Landing failed')
          : t('任务结束', 'Mission ended')) +
      ' · ' +
      s.score
    if (s.score > 0) {
      save('mission.' + mode, JSON.stringify([...records(), s.score].sort((a, b) => b - a).slice(0, 5)))
      ranks()
      upload.hidden = log.length > 150
      if (upload.hidden)
        report.textContent += ' · ' + t('操作记录过长，仅保存在本机。', 'Long replay saved locally only.')
    }
  }
  function frame(time) {
    if (!running) return
    elapsed += Math.min(120, time - last)
    last = time
    while (elapsed >= 1000 / 30 && !s.over) {
      elapsed -= 1000 / 30
      let cmd = 0
      if (mode === 0) {
        cmd =
          (keys.has('ArrowLeft') ? 1 : 0) |
          (keys.has('ArrowRight') ? 2 : 0) |
          (keys.has('ArrowUp') || keys.has('Space') ? 4 : 0)
        for (const v of touch.values()) cmd |= v
        if (cmd !== held) log.push([s.tick, cmd])
        held = cmd
      }
      if (mode === 2) {
        cursor[0] = Math.max(
          0,
          Math.min(720, cursor[0] + 8 * (keys.has('ArrowRight') - keys.has('ArrowLeft'))),
        )
        cursor[1] = Math.max(0, Math.min(380, cursor[1] + 8 * (keys.has('ArrowDown') - keys.has('ArrowUp'))))
        if ((queued || keys.has('Space')) && s.cool <= 1) {
          cmd = [...cursor]
          log.push([s.tick, ...cmd])
          queued = 0
        }
      }
      Flight.step(s, cmd)
    }
    paint()
    if (s.over) finish()
    else raf = requestAnimationFrame(frame)
  }
  function pointer(e) {
    const rect = canvas.getBoundingClientRect(),
      x = ((e.clientX - rect.left) * 720) / rect.width,
      y = ((e.clientY - rect.top) * 420) / rect.height
    if (mode === 1 && !s.launched && e.buttons) {
      $('#angle').value = Math.round((Math.atan2(s.y - y, x - s.x) * 180) / Math.PI)
      $('#speed').value = Math.round(Math.hypot(s.y - y, x - s.x) / 1.65)
      aim()
    }
    if (mode === 2) {
      cursor[0] = Math.min(720, Math.max(0, Math.round(x)))
      cursor[1] = Math.min(380, Math.max(0, Math.round(y)))
      if (e.type === 'pointerdown' && running) queued = 1
    }
  }
  canvas.onpointerdown = canvas.onpointermove = pointer
  listen($('#panel'), 'focusin', pause)
  listen(window, 'blur', pause)
  listen(document, 'visibilitychange', () => {
    if (document.hidden) pause()
  })
  listen(window, 'keydown', (e) => {
    if (
      !running ||
      dialogMode ||
      !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space', 'Escape'].includes(e.code)
    )
      return
    e.preventDefault()
    if (e.code === 'Escape') pause()
    else keys.add(e.code)
  })
  listen(window, 'keyup', (e) => keys.delete(e.code))
  stopGames = () => {
    cancelAnimationFrame(raf)
    listeners.forEach((f) => f())
    stopGames = () => {}
  }
  let submitted = false
  upload.onclick = async () => {
    const session = s
    upload.disabled = true
    try {
      if (!device) {
        device = Array.from(crypto.getRandomValues(new Uint8Array(16)), (v) =>
          v.toString(16).padStart(2, '0'),
        ).join('')
        save('flight.id', device)
      }
      const result = await guestAPI('score', { mode, log, device })
      if (!canvas.isConnected) return
      submitted = true
      board = result.entries
      pilot = result.pilot
      save('flight.pilot', pilot)
      ranks()
      if (s === session) {
        upload.hidden = true
        report.textContent = t('成绩已核验', 'Score verified') + ' · ' + pilot + ' · ' + result.points
      }
    } catch {
      if (canvas.isConnected && session === s) {
        upload.disabled = false
        report.textContent = t('提交失败，已保留本机成绩。', 'Upload failed. Your local score is safe.')
      }
    }
  }
  reset(0)
  guestAPI('scores')
    .then((r) => {
      if (!submitted && canvas.isConnected) {
        board = r.entries
        ranks()
      }
    })
    .catch(() => {
      if (!submitted && canvas.isConnected) {
        board = false
        ranks()
      }
    })
}
