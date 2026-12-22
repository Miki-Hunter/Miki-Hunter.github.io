const cities = [
  ['北京', 'Beijing', 39.9, 116.4, 'Asia/Shanghai'],
  ['上海', 'Shanghai', 31.23, 121.47, 'Asia/Shanghai'],
  ['广州', 'Guangzhou', 23.13, 113.26, 'Asia/Shanghai'],
  ['深圳', 'Shenzhen', 22.55, 114.06, 'Asia/Shanghai'],
  ['成都', 'Chengdu', 30.57, 104.07, 'Asia/Shanghai'],
  ['武汉', 'Wuhan', 30.59, 114.3, 'Asia/Shanghai'],
  ['西安', 'Xi’an', 34.34, 108.94, 'Asia/Shanghai'],
  ['拉萨', 'Lhasa', 29.65, 91.1, 'Asia/Shanghai'],
  ['乌鲁木齐', 'Urumqi', 43.82, 87.62, 'Asia/Shanghai'],
  ['台北', 'Taipei', 25.03, 121.56, 'Asia/Taipei'],
  ['香港', 'Hong Kong', 22.32, 114.17, 'Asia/Hong_Kong'],
  ['新加坡', 'Singapore', 1.35, 103.82, 'Asia/Singapore'],
  ['东京', 'Tokyo', 35.68, 139.69, 'Asia/Tokyo'],
  ['伦敦', 'London', 51.51, -0.13, 'Europe/London'],
  ['巴黎', 'Paris', 48.86, 2.35, 'Europe/Paris'],
  ['纽约', 'New York', 40.71, -74.01, 'America/New_York'],
  ['洛杉矶', 'Los Angeles', 34.05, -118.24, 'America/Los_Angeles'],
  ['悉尼', 'Sydney', -33.87, 151.21, 'Australia/Sydney'],
  ['开普敦', 'Cape Town', -33.92, 18.42, 'Africa/Johannesburg'],
  ['圣地亚哥', 'Santiago', -33.45, -70.67, 'America/Santiago'],
]
const names = {
  11767: ['北极星', 'Polaris'],
  32349: ['天狼星', 'Sirius'],
  91262: ['织女星', 'Vega'],
  97649: ['牛郎星', 'Altair'],
  102098: ['天津四', 'Deneb'],
  24436: ['参宿七', 'Rigel'],
  27989: ['参宿四', 'Betelgeuse'],
  37279: ['南河三', 'Procyon'],
  21421: ['毕宿五', 'Aldebaran'],
  71683: ['南门二', 'Alpha Cen'],
  30438: ['老人星', 'Canopus'],
  80763: ['心宿二', 'Antares'],
  69673: ['大角星', 'Arcturus'],
  24608: ['五车二', 'Capella'],
  65474: ['角宿一', 'Spica'],
  49669: ['轩辕十四', 'Regulus'],
  113368: ['北落师门', 'Fomalhaut'],
  61084: ['十字架一', 'Gacrux'],
  36850: ['北河二', 'Castor'],
  54061: ['天枢', 'Dubhe'],
}
function cityTime(time, zone) {
  const dt = new Intl.DateTimeFormat('en-GB', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
    timeZone: zone,
  })
  const parts = {}
  for (const p of dt.formatToParts(time)) parts[p.type] = p.value
  return parts.year + '-' + parts.month + '-' + parts.day + 'T' + parts.hour + ':00:00Z'
}
const skyState = { city: 0, date: cityTime(Date.now(), 'Asia/Shanghai').slice(0, 10), hour: 21, lines: true }
function skyPage() {
  return (
    title(
      '观星指南',
      'Night sky',
      t(
        '找到你所在的城市，看看头顶有哪些明亮的恒星。',
        'Choose a city to explore the brightest stars above its horizon.',
      ),
    ) +
    `<div class="split skyLayout"><svg role="img" aria-label="${t('全天星图', 'All-sky chart')}" viewBox="-310 -310 620 620" id="chart"></svg>
 <div class="skySettings"><label>${t('观测城市', 'Observing city')}<select id="city">${cities.map(([cn, eng], i) => `<option value="${i}" ${i === skyState.city ? 'selected' : ''}>${t(cn, eng)}</option>`).join('')}</select></label>
 <label>${t('当地日期', 'Local date')}<input type="date" id="date" value="${skyState.date}" min="2000-01-01" max="2050-12-31"></label>
 <label>${t('当地时间', 'Local time')} · <output id="hours" style="display:inline"></output><input type="range" min="0" max="23" value="${skyState.hour}" id="hour"></label>
 <label><input type="checkbox" id="lines" ${skyState.lines ? 'checked' : ''}> ${t('显示星座连线', 'Draw constellation lines')}</label>
 <h3 id="moon"></h3>
 <p class="note">${t('中心是天顶，外圈是地平线。面向北方举过头顶，东在左。星图按 J2000 坐标近似投影至当地天空，显示至 4.8 等，不含日月行星、天光与地形遮挡。月相按平均朔望月估算，可能相差约一天。', 'Zenith at center, horizon at rim. Hold overhead facing north, east to the left. Approximate J2000 projection to magnitude 4.8. Sun, Moon, planets, daylight and terrain are omitted. Mean-cycle lunar phase can differ by about a day.')}</p></div></div>
 <div class="reading skyReading"><h2>${t('第一次看星星', 'First night out')}</h2>
 <p>${t('先查云量和月相，选择安全、开阔且远离路灯的位置，结伴出行。给眼睛约 20 到 30 分钟适应黑暗，关闭白光手电，调暗屏幕。看暗淡目标时，把视线移到目标旁边试试。', 'Check cloud cover and moonlight. Go with a companion to a safe open site away from streetlights. Allow 20–30 minutes for dark adaptation. Dim your screen, avoid white lights, and look just beside a faint object to try averted vision.')}</p>
 <p>${t('肉眼先认亮星，再用双筒镜扫过星团。观测月面时挑上弦或下弦附近，沿明暗交界找环形山。切勿直视太阳，严禁用未装专业前置太阳滤镜的望远镜、双筒镜或相机对准太阳。', 'Learn bright stars with your eyes first, then sweep clusters with binoculars. Near quarter Moon, follow the shadow line to find craters. Never stare at the Sun or aim binoculars, a telescope or a camera at it without a proper front-mounted solar filter.')}</p>
 <h2>${t('2026 年 12 月观星笔记', 'December 2026 field notes')}</h2>
 <p>${t('北半球中纬度的冬夜，找出猎户座腰带的三颗星。向东南延长，找到明亮的天狼星，它和偏红的参宿四、南河三组成冬季大三角。切换到北京 12 月 21 日 22 时，试着在星图上连出三角形。', 'At mid-northern latitudes, follow Orion’s belt southeast to Sirius. Join it to reddish Betelgeuse and Procyon to outline the Winter Triangle. Try Beijing at 22:00 on December 21 and trace it on the chart.')}</p>
 <p>${t('双子座流星雨在 12 月 13 日至 14 日前后迎来极大期。看流星要给整个天空留出视野，无需望远镜。12 月 24 日北京时间 09:28 迎来满月，前后几晚的强月光会冲淡暗星云，适合转向亮星。', 'The Geminids peaked around December 13–14. Watch a wide area of sky without a telescope for meteors. Full Moon falls on December 24 at 01:28 UTC. Bright moonlight washes out faint nebulae, making bright stars a better target on nearby nights.')}</p>
 ${link(sources.sky, 'NASA · 2026.12')} ${link('https://www.timeanddate.com/moon/phases/china/beijing?year=2026', t('月相表', 'Moon phases'))} ${link('https://stellarium-web.org/', 'Stellarium')}</div>`
  )
}
function initSky() {
  if (typeof stars === 'undefined') {
    if (!$('#starData')) {
      const s = document.createElement('script')
      s.src = 'js/stars.js'
      s.id = 'starData'
      s.onload = drawSky
      s.onerror = () => {
        s.remove()
        notify(t('星表加载失败，请刷新', 'Reload to fetch the star catalog'))
      }
      document.head.append(s)
    }
  } else drawSky()
  $('.skySettings').oninput = () => {
    const date = $('#date')
    if (!date.value || !date.validity.valid) return
    Object.assign(skyState, {
      city: +$('#city').value,
      date: date.value,
      hour: +$('#hour').value,
      lines: $('#lines').checked,
    })
    drawSky()
  }
}
function drawSky() {
  if (!$('#chart') || typeof stars === 'undefined') return
  const { date, hour, city, lines } = skyState
  const [, , lat, lon, zone] = cities[city]
  // Convert the chosen civil hour to UTC including the local daylight offset.
  const civil = Date.parse(date + 'T' + pad(hour) + ':00:00Z')
  let instant = civil
  for (let i = 0; i < 3; i++) instant += civil - Date.parse(cityTime(instant, zone))
  $('#hours').textContent = cityTime(instant, zone).slice(11, 16)
  const deg = Math.PI / 180,
    days = (instant - Date.UTC(2000, 0, 1, 12)) / 86400000
  const lst = (280.46061837 + 360.98564736629 * days + lon) % 360
  const sin = Math.sin,
    cos = Math.cos,
    a = lat * deg
  function pos(ra, dec) {
    const h = (lst - ra) * deg,
      d = dec * deg
    const north = sin(d) * cos(a) - cos(d) * cos(h) * sin(a),
      west = cos(d) * sin(h)
    const up = sin(d) * sin(a) + cos(d) * cos(h) * cos(a)
    const k =
      (270 * Math.acos(Math.max(-1, Math.min(1, up)))) / (Math.PI / 2) / (Math.hypot(north, west) || 1)
    return [+(west * k).toFixed(2), +(-north * k).toFixed(2), up]
  }
  let html =
    '<defs><radialGradient id="night"><stop stop-color="#0a0d1a"/><stop offset="1" stop-color="#12203b"/></radialGradient><clipPath id="rim"><circle r="270"/></clipPath></defs><circle r="270" fill="url(#night)" stroke="#677894"/><g fill="none" stroke="#ffffff24"><circle r="180"/><circle r="90"/><path d="M0 -270V270M-270 0H270"/></g>'
  const label = (x, y, s, c = '#ffda89') =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="16">${s}</text>`
  html +=
    label(0, -282, t('北', 'N')) +
    label(0, 296, t('南', 'S')) +
    label(-291, 6, t('东', 'E')) +
    label(291, 6, t('西', 'W'))
  if (lines) {
    let path = ''
    for (const coords of skyLines) {
      const points = coords.map((p) => pos(...p))
      points.slice(1).forEach(([x, y, z], i) => {
        const [u, v, w] = points[i]
        if (z >= 0 || w >= 0) path += `M${x} ${y}L${u} ${v}`
      })
    }
    html += `<path clip-path="url(#rim)" d="${path}" fill="none" stroke="#698cc5" opacity=".5"/>`
  }
  const labels = []
  for (const [id, ra, dec, mag] of stars) {
    const [x, y, z] = pos(ra, dec)
    if (z < 0) continue
    html += `<circle cx="${x}" cy="${y}" r="${(0.65 + Math.pow(5 - mag, 1.5) * 0.26).toFixed(2)}" fill="${mag < 1 ? '#ffe2aa' : '#dce7ff'}"/>`
    if (
      names[id] &&
      Math.hypot(x, y) < 251 &&
      !labels.some(([u, v]) => Math.abs(u - x) < 76 && Math.abs(v - y) < 20)
    )
      labels.push([x, y, t(...names[id])])
  }
  $('#chart').innerHTML = html + labels.map(([x, y, s]) => label(x, y - 10, s, '#d5e4ff')).join('')
  const age = (instant - Date.UTC(2000, 0, 6, 18, 14)) / 86400000 / 29.53058885
  const phase = age - Math.floor(age)
  const name = t('新月 娥眉月 上弦月 盈凸月 满月 亏凸月 下弦月 残月'.split(' '), [
    'New Moon',
    'Waxing crescent',
    'First quarter',
    'Waxing gibbous',
    'Full Moon',
    'Waning gibbous',
    'Last quarter',
    'Waning crescent',
  ])[Math.round(phase * 8) % 8]
  $('#moon').textContent =
    name + ' · ' + (en ? '≈ ' : '照亮约 ') + Math.round(50 - 50 * cos(phase * 2 * Math.PI)) + '%'
}
