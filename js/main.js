const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s))
const get = (k) => {
  try {
    return localStorage.getItem(k)
  } catch {
    return null
  }
}
const save = (k, v) => {
  try {
    localStorage.setItem(k, v)
    return true
  } catch {
    return false
  }
}
const preferred = new URLSearchParams(location.search).get('lang') || get('fly.lang') || 'zh'
lang = Object.keys(languages).includes(preferred) ? preferred : 'zh'
let en = lang !== 'zh',
  slide = 0,
  stop = 0,
  route = '',
  saved = new Set((get('fly.saved') || '').split(',').filter(Boolean))
const t = (a, b) => (en ? localize(b) : a),
  pad = (n) => String(n).padStart(2, '0')
const nav = {
  home: ['首页', 'Home'],
  trip: ['宇宙漫游', 'Journey'],
  atlas: ['天体图鉴', 'Atlas'],
  learn: ['天文课堂', 'Learn'],
  history: ['探索历程', 'Milestones'],
  sky: ['观星指南', 'Night sky'],
  games: ['星际游戏', 'Games'],
  guest: ['留言板', 'Guestbook'],
}
const paths = {
  search: 'M20.5 20.5 16 16M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
  mark: 'M6 3h12q1 0 1 1v17l-7-4.5L5 21V4q0-1 1-1Z',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c6 5 6 15 0 20-6-5-6-15 0-20',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5 5 19',
  left: 'M15 5 8 12l7 7',
  right: 'M9 5l7 7-7 7',
  arrow: 'M3 12h18m-7-7 7 7-7 7',
  up: 'M5 19 19 5M6 5h13v13',
  shuffle: 'M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-5q2-3 5-3h2m-3-3 3 3-3 3',
  aim: 'M12 1v5m0 12v5M1 12h5m12 0h5m-3 0a8 8 0 1 1-16 0 8 8 0 1 1 16 0M11 12h2',
  play: 'M6 4v16l13-8Z',
  pause: 'M8 5v14M16 5v14',
  sound: 'M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-10v6',
  star: 'M12 0C13.7 9 15 10.3 24 12 15 13.7 13.7 15 12 24 10.3 15 9 13.7 0 12 9 10.3 10.3 9 12 0Z',
}
const icon = (key, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="${key === 'star' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="${key === 'star' ? 0 : 1.7}"><path d="${paths[key]}"/></svg>`
const btn = (key, id, label, cls = '') =>
  `<button class="ib ${cls}" data-do="${id}" title="${label}" aria-label="${label}">${icon(key)}</button>`
const brand = () =>
  `<a class="brand" href="#home"><img width="46" height="44" src="logo.svg" alt="">Fly2Sun</a>`
const link = (url, title) =>
  `<a class="link" href="${url}" target="_blank" rel="noopener noreferrer">${title} ${icon('up', 15)}</a>`
const jump = (url, title, cls = 'link') =>
  `<a class="${cls}" href="#${url}">${title} ${icon('arrow', 18)}</a>`
const section = (cn, eng, url) =>
  `<div class="sectionHead"><h2>${icon('star', 25)}${t(cn, eng)}${en ? '' : `<small>${eng}</small>`}</h2>${jump(url, t('查看全部', 'View all'))}</div>`
const title = (cn, eng, desc) =>
  `<div class="title"><div class="kicker">${icon('star', 18)}${en || cn === eng ? 'FLY2SUN' : eng}</div><h1>${cn === eng ? cn : t(cn, eng)}</h1><p>${desc}</p></div>`
function chromeUI() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang
  const navItems = Object.entries(nav)
    .map(([k, v]) => `<a href="#${k}" ${k === route ? 'aria-current="page"' : ''}>${t(...v)}</a>`)
    .join('')
  $('header').innerHTML =
    `<div class="bar wrap">${brand()}<nav>${navItems}</nav><div class="tools">${btn('search', 'search', t('搜索', 'Search'))}${btn('mark', 'saved', t('我的收藏', 'Bookmarks'))}<label class="language">${icon('globe', 18)}${lang.toUpperCase()}<select id="language" aria-label="${t('语言', 'Language')}">${Object.entries(
      languages,
    )
      .map(([id, label]) => `<option value="${id}" ${id === lang ? 'selected' : ''}>${label}</option>`)
      .join('')}</select></label>${btn('menu', 'menu', t('菜单', 'Menu'), 'menu')}</div></div>`
  $('footer').innerHTML =
    `<div class="wrap foot">${brand()}<span>${t('资料截至 2026 年 12 月 21 日', 'Updated 21 Dec 2026')}</span><a href="#about">${t('关于与资料来源', 'About & credits')}</a>${link('https://github.com/Miki-Hunter/Miki-Hunter.github.io', 'GitHub')}</div>`
}
const mark = (id) =>
  `<button class="ib bookmark ${saved.has(id) ? 'selected' : ''}" aria-label="${t('收藏', 'Bookmark')}" aria-pressed="${saved.has(id)}" data-save="${id}">${icon('mark', 18)}</button>`
function photo(id, alt = '', full = false) {
  id = getObj(id)?.reference || id
  return `<img class="photo" src="${picture(id, full)}" alt="${alt}" ${full ? '' : 'loading="lazy"'}>`
}
const getObj = (id) => atlas.find((o) => o.id === id)
function cards(items) {
  return `<div class="grid">${items
    .map((obj) => {
      const o = entry(obj)
      return `<div class="card"><a href="#object/${o.id}">${photo(o.id)}<div class="legend"><small>${o.code} &nbsp; / &nbsp; ${o.cat}</small><h3>${o.name}</h3></div></a>${mark(o.id)}</div>`
    })
    .join('')}</div>`
}
function articles(limit, filter = '') {
  return `<div class="grid lessons">${lessons
    .slice(0, limit)
    .map(([id, , cn, eng], i) =>
      filter && !related[i].split(' ').some((k) => getObj(k).cat === filter)
        ? ''
        : `<a href="#lesson/${i}">${photo(id)}<small>${t('第 ' + pad(i + 1) + ' 课', 'LESSON ' + pad(i + 1))}</small><h3>${t(cn, eng)[0]}</h3><p>${t(cn, eng)[1]}</p></a>`,
    )
    .join('')}</div>`
}
const slides = [
  ['galaxy', '螺旋星系', 'Spiral Galaxy', 'lesson/1'],
  ['hole', '黑洞与吸积盘', 'Black hole', 'lesson/0'],
  ['weic2205a', '宇宙悬崖', 'Cosmic Cliffs', 'object/weic2205a'],
  ['heic0506a', '涡状星系', 'Whirlpool Galaxy', 'object/heic0506a'],
]
function heroArt() {
  const [id, cn, eng, url] = slides[slide]
  return `<img class="heroImage ${slide > 1 ? 'sideArt' : ''}" src="media/${id}.webp" alt="${t(cn, eng)}${slide < 2 ? ' · ' + t('艺术想象', 'Illustration') : ''}" fetchpriority="high">`
}
function heroLabel() {
  const [, cn, eng, url] = slides[slide]
  return `<a class="caption" href="#${url}">${icon('aim', 19)}${t(cn, eng)}<span>${en ? localize(slide > 1 ? 'Telescope image' : 'Illustration') : eng}</span>${icon('up', 15)}</a>`
}
const sound = () =>
  `<button class="audio ${audioCtx ? 'playing' : ''}" data-do="audio" aria-label="${t('首页环境音', 'Home ambient sound')}" aria-pressed="${!!audioCtx}">${icon('sound', 19)}${t('环境音', 'Audio')} <span>${audioCtx ? t('开', 'On') : t('关', 'Off')}</span></button>`
function home() {
  return `<section class="hero">
 <div id="art">${heroArt()}</div><div class="glow"></div><div class="sparks" aria-hidden="true">${Array.from({ length: 35 }, (_, i) => `<i style="left:${(i * 73) % 99}%;top:${(i * 41) % 97}%;animation-delay:-${i * 0.37}s"></i>`).join('')}</div>
 <div class="wrap stage"><div class="intro">
 <div class="kicker"><b></b>${t('探索宇宙', 'FLY2SUN  /  SPACE EXPLORER')}</div>
 <h1>${t('奔赴星海', 'Into the<br> Cosmos')}</h1>
 <p>${t('从一颗行星，到千亿星系。<br>跟随光的足迹，回望 138 亿年的宇宙。', 'From a single planet to billions of galaxies.<br>Follow light back through 13.8 billion years.')}</p>
 <div class="actions">${jump('trip', t('开始漫游', 'Start journey'), 'primary')}<button data-do="random" class="outline">${icon('shuffle', 18)}${t('随机探索', 'Surprise me')}</button></div></div>
 <div class="heroBar"><div class="controls">${btn('left', 'prev', t('上一幅', 'Previous slide'), 'round')}${btn('right', 'next', t('下一幅', 'Next slide'), 'round')}<span id="index">${pad(slide + 1)}</span><div class="meter"><b style="width:${25 * (slide + 1)}%"></b></div><span class="dim">04</span></div><div id="credit" aria-live="polite">${heroLabel()}</div>${sound()}</div>
 </div></section>
 <div class="wrap home">
 ${filmShelf()}
 ${section('天体图鉴', 'Celestial Atlas', 'atlas')}${cards([deep[0], deep[1], getObj('saturn'), deep[2]])}
 <a class="pair" href="#object/heic1501a/compare"><div><div class="kicker">${icon('star', 18)} ${t('波段实验室', 'WAVELENGTH LAB')}</div><h2>${t('穿过尘埃，看见创生之柱', 'Through the Pillars of Creation')}</h2><p>${t('移动分界线，看看哈勃在可见光和近红外下拍到了什么。', 'Slide between Hubble’s visible and near-infrared views of the same pillars.')}</p><span class="link">${t('对照两种波长', 'Compare wavelengths')} ${icon('arrow', 18)}</span></div><div class="pairImg">${photo('heic1501b')}<div>${photo('heic1501a')}</div></div></a>
 ${section('天文课堂', 'Astronomy Lab', 'learn')}${articles(3)}
 <a class="skyPromo" href="#sky"><div><div class="kicker">${icon('star')} ${t('观星指南', 'Night sky')}</div><h2>${t('今晚，抬头看什么？', 'What’s up tonight?')}</h2><p>${t('选择城市和时刻，打开你的星图。', 'Set your city and time to see the stars above you.')}</p></div>${icon('up', 32)}</a><a class="skyPromo guestPromo" href="#guest"><div><div class="kicker">${icon('star')} FLY2SUN · ${t('社区', 'Community')}</div><h2>${g('title')}</h2><p>${g('intro')}</p></div>${icon('up', 32)}</a></div>`
}
function cycle(dir) {
  slide = (slide + dir + slides.length) % slides.length
  $('#art').innerHTML = heroArt()
  $('#credit').innerHTML = heroLabel()
  $('#index').textContent = pad(slide + 1)
  $('.meter b').style.width = 25 * (slide + 1) + '%'
}
function gallery(cat) {
  if (!Object.prototype.hasOwnProperty.call(categories, cat)) cat = '全部'
  const list =
    cat === '太阳系'
      ? atlas.filter(
          (a) => a.id === 'sun' || ['系内行星', '主要卫星', '彗星', '小行星', '矮行星'].includes(a.cat),
        )
      : cat === '全部'
        ? atlas
        : atlas.filter((a) => a.cat === cat)
  return (
    title(
      '天体图鉴',
      'Celestial Atlas',
      t(
        '从太阳系到深空，细读每一束光留下的线索。',
        'Look closer at planets, stellar nurseries and galaxies beyond the Milky Way.',
      ),
    ) +
    `<div class="tabs">${Object.keys(categories)
      .map((c) => `<a href="#atlas/${c}" class="${c === cat ? 'current' : ''}">${t(c, categories[c])}</a>`)
      .join('')}</div>` +
    cards(list)
  )
}
function imageInfo(id) {
  const reference = getObj(id)?.reference
  const caption = captionText[reference || id]
  const who = reference ? entry(getObj(reference)).name + ' · ' : ''
  return who + (caption ? t(...caption) + '<br>' : '')
}
function credit(id) {
  if (getObj(id)?.reference) return credit(getObj(id).reference)
  const [author, url, lic] = credits[id]
  const by = link(url, author)
  if (!lic) return by
  if (lic === 'PD') return by + ' · PD'
  const where =
    lic === 'CC0'
      ? 'publicdomain/zero/1.0'
      : 'licenses/' + lic.split(' ')[1].toLowerCase() + '/' + lic.split(' ')[2]
  return by + ' · ' + link('https://creativecommons.org/' + where + '/', lic)
}
function back(href, s) {
  return `<a href="#${href}" class="back">${icon('left', 16)}${s}</a>`
}
function objectPage(obj) {
  const o = entry(obj),
    id = o.id
  let source = obj.au || ['sun', 'moon'].includes(id) ? nasa + id + '/' : credits[id]?.[1] || obj.url
  if (id === 'weic2323a')
    source = nasa + 'missions/webb/nasas-webb-finds-carbon-source-on-surface-of-jupiters-moon-europa/'
  const idx = atlas.indexOf(obj),
    next = atlas[(idx + 1) % atlas.length]
  return `${back('atlas', t('天体图鉴', 'Atlas'))}<div class="split object"><div><button data-do="zoom" aria-label="${t('查看大图', 'View image')}" class="bigPhoto">${photo(id, o.name, true)}<span>${icon('up')}</span></button><div class="credits">${imageInfo(id)}${credit(id)}</div></div>
 <article><div class="kicker">${o.cat} / ${o.code}</div><h1>${o.name} ${mark(id)}</h1><div class="facts"><span>${o.where}</span><span>${o.distance}</span>${o.au ? `<span>${t('平均半径', 'Mean radius')} ${o.radius.toLocaleString(lang)} km</span><span>${t('公转周期', 'Orbit')} ${o.days} ${t('天', 'days')}</span>` : ''}</div>
 <p class="lead">${o.lead}</p><p>${o.body}</p><h3>${t('再看深一点', 'A closer look')}</h3><p>${o.more}</p>${link(obj.url || source, t('查阅原始资料', 'Source material'))}</article></div>
 ${relatedFilm('object', id)}
 ${fieldNotes(obj)}
 ${id === 'heic1501a' ? compare() : ''}${o.au ? planetScale(obj) : ''}
 <div class="nextRow">${jump('object/' + next.id, t('下一个天体 · ', 'Next · ') + entry(next).name)}</div>`
}
function compare() {
  return `<div class="reading" id="compare"><h2>${t('同一片天空，两种波长', 'One sky, two wavelengths')}</h2><p>${t('拖动滑块，对比左侧可见光和右侧近红外照片。', 'Move the slider to compare visible light on the left with near-infrared on the right.')}</p><div class="compare">${photo('heic1501b', '', true)}<div>${photo('heic1501a', '', true)}</div><i></i><input type="range" min="0" max="100" value="50" aria-label="${t('可见光比例', 'Visible light fraction')}" id="reveal"></div><div class="credits">${credit('heic1501a')}<br>${credit('heic1501b')}</div>${link(credits.pillarsofcreation_composite[1], t('韦布近红外与中红外合成影像', 'Webb infrared composite'))}</div>`
}
function planetScale(obj) {
  return `<div class="reading"><h2>${t('把行星放到一起', 'How big are the planets?')}</h2><p>${t('按平均半径等比例比较。1 AU 约等于地球到太阳的平均距离。', 'Mean radii shown to scale. One AU is roughly the mean Earth–Sun distance.')}</p>${planets.map((p) => `<a class="scaleRow ${p === obj ? 'chosen' : ''}" href="#object/${p.id}"><span>${entry(p).name}</span><div><b style="width:${p.radius / 699.11}%"></b></div>${(p.radius / 6371).toFixed(2)} R⊕</a>`).join('')}${link(sources.planets, 'NASA / JPL')}</div>`
}

function tripFrame() {
  const [id, cnTime, enTime, cn, enName, desc, enDesc] = journey[stop]
  const url = id === 'cmb' ? 'lesson/6' : id === 'hole' ? 'lesson/0' : 'object/' + id
  return `<div class="tripArt">${id === 'cmb' ? `<div class="waves">2.7 K</div>` : photo(id, '', true)}</div>
 <div class="tripText"><div class="kicker">${t('回望时间', 'LOOKBACK TIME')} · ${pad(stop + 1)} / ${journey.length}</div><h1>${t(cnTime, enTime)}</h1><h2>${t(cn, enName)}</h2><p>${t(desc, enDesc)}</p>${jump(url, t('深入了解', 'Read more'))}</div>`
}
function travel() {
  return `<div class="tour"><div id="frame" aria-live="polite">${tripFrame()}</div><div class="rail">${btn('left', 'near', t('上一站', 'Previous stop'), 'round')}<input aria-label="${t('漫游站点', 'Journey stop')}" id="travel" type="range" min="0" max="${journey.length - 1}" value="${stop}">${btn('right', 'far', t('下一站', 'Next stop'), 'round')}</div><div class="stops">${journey.map(([id, , , a, b], i) => `<button data-step="${i}" class="${i === stop ? 'active' : ''}">${pad(i + 1)} · ${t(a, b)}</button>`).join('')}</div>
 <p class="note">${t('拖动滑块，沿光的旅途回到过去。各站等距排列，数值为光到达地球所用的近似时间。宇宙在膨胀，遥远天体今天的距离不能直接用光速乘以回望时间得到。', 'Slide back in time. Stops are evenly spaced. Times approximate how long the light traveled to Earth. Because space expands, present distance to a distant galaxy differs from light speed times lookback time.')} ${link(sources.distance, 'NASA')}</p></div>`
}
function moveTo(n) {
  stop = Math.max(0, Math.min(journey.length - 1, n))
  $('#frame').innerHTML = tripFrame()
  $('#travel').value = stop
  all('[data-step]').forEach((el, i) => el.classList.toggle('active', i === stop))
  $('[data-do="near"]').disabled = !stop
  $('[data-do="far"]').disabled = stop === journey.length - 1
}
function lessonPage(i) {
  const [pic, src, cn, eng] = lessons[i],
    [name, lead, body, more, q, a] = t(cn, eng)
  return `<div class="reading">${back('learn', t('天文课堂', 'Astronomy Lab'))}<div class="kicker">${t('第 '+pad(i+1)+' 课','LESSON '+pad(i+1))}</div><h1>${name}</h1><p class="lead">${lead}</p>
 <p>${t(...chapters[i])[0]}</p>
 ${relatedFilm('lesson', i)}
 ${photo(pic, name, true)}<div class="credits">${imageInfo(pic)}${credit(pic)}</div>
 <h2>${t('读懂观测证据', 'Read the evidence')}</h2>
 <p>${body}</p><p>${t(...chapters[i])[1]}</p>
 <h2>${t('检验你的推测', 'Test a prediction')}</h2>
 <p>${i < 7 ? more : a}</p><p>${t(...chapters[i])[2]}</p>
 ${modelPanel(i)}
 ${
   [3, 4].includes(i)
     ? `<div class="experiment"><label for="experiment">${i === 3 ? t('红移 z', 'Redshift z') : t('行星与恒星半径比', 'Planet to star radius ratio')}</label>
 <div id="demo" aria-hidden="true"></div><input id="experiment" type="range" min="${i === 3 ? 0 : 1}" max="${i === 3 ? 1000 : 25}" value="${i === 3 ? 100 : 10}"><output></output><div class="note">${i === 3 ? t('蓝线为发射时的波形，橙线为接收时的波形。颜色仅用于区分。', 'Blue shows the emitted wave. Orange shows the received wave. Colors are labels only.') : t('右图是示意光变曲线，横轴为时间，向下的幅度代表亮度下降。', 'Schematic light curve at right. Time runs left to right. A deeper dip means more light blocked.')}</div></div>`
     : ''
 }
 ${i < 7 ? `<details><summary>${q}</summary><p>${a}</p></details>` : ''}${link(src, t('延伸阅读', 'Further reading'))}${i === 2 ? jump('object/heic1501a', t('对照两种波长', 'Compare wavelengths')) : ''}
 <h2>${t('关联图鉴', 'Atlas')}</h2>${cards(related[i].split(' ').map(getObj))}
 <div class="nextRow">${jump('lesson/' + ((i + 1) % lessons.length), t('下一课', 'Next lesson'))}</div></div>`
}
function experiment() {
  const x = +$('#experiment').value / 100
  const redshift = $('#experiment').max === '1000'
  if (redshift) {
    const wave = (z, y, color) =>
      '<polyline fill="none" stroke="' +
      color +
      '" stroke-width="2" points="' +
      Array.from(
        { length: 501 },
        (_, i) => i + ',' + (y - 18 * Math.sin((2 * Math.PI * i) / (42 * (1 + z)))).toFixed(2),
      ).join(' ') +
      '"/>'
    $('#demo').innerHTML =
      '<svg viewBox="0 0 500 124">' + wave(0, 32, '#a2cbff') + wave(x, 92, '#ff947a') + '</svg>'
  } else {
    $('#demo').innerHTML =
      '<svg viewBox="0 0 500 180"><circle cx="105" cy="90" r="82" fill="#ffda89"/><circle cx="120" cy="70" r="' +
      82 * x +
      '" fill="#090d17"/><path d="M230 42h255" stroke="#8492b2" stroke-dasharray="5 6"/><path d="M230 42h42l18 ' +
      x * x * 1664 +
      'h130l18 -' +
      x * x * 1664 +
      'h47" fill="none" stroke="#ffda89" stroke-width="3"/></svg>'
  }
  $('output').textContent = redshift
    ? `z = ${x.toFixed(2)}   ·   656.3 nm → ${(656.3 * (1 + x)).toFixed(1)} nm`
    : `${(100 * x).toFixed()}%   ·   ${t('星光减弱', 'Brightness dip')} ${(100 * x * x).toFixed(2)}%`
}
function milestones() {
  return (
    title(
      '探索历程',
      'Milestones',
      t(
        '从遥远星光到月背样品，回看改变我们认识的观测与任务。',
        'From ancient starlight to samples of the lunar far side, revisit observations and missions that changed our view.',
      ),
    ) +
    `<div class="timeline">${events.map(([date, a, b, c, d, url]) => `<article><time>${date}</time><div><h3>${link(url, t(a, b))}</h3><p>${t(c, d)}</p></div></article>`).join('')}</div>`
  )
}
function about() {
  return `<div class="reading">${title('关于本站', 'About Fly2Sun', t('给每一个抬头看星星的人。', 'For everyone who looks up at the stars.'))}
 <p>${t('个人维护的多语言天文读物。资料核对至 2026 年 12 月 21 日。距离取近似值，不同研究的测量结果可能略有差异。观星工具由浏览器本地计算，不能用于导航。语言与收藏只保存在当前浏览器。', 'An independently maintained multilingual astronomy site. Reviewed through 21 December 2026. Distances are approximate and may vary across studies. Sky calculations run locally and are unsuitable for navigation. Language and bookmarks stay in your browser.')}</p>
 <h2>${t('影像说明', 'Image credits')}</h2><p>${t('首页前两幅封面是艺术想象图。图鉴采用观测照片、拼接影像和数据图。显示色不一定是肉眼看到的颜色。图像已缩放并转换为 WebP，卡片可能裁切，来源和许可见下方。', 'The first two home covers are artistic illustrations. The atlas uses observations, mosaics and data maps. Colours may represent invisible wavelengths. Images are resized and converted to WebP. Cards may be cropped. Sources and licences appear below.')}</p>
 <div class="sources">${Object.entries(credits)
   .map(([id]) => `<p>${getObj(id) ? entry(getObj(id)).name : id} · ${credit(id)}</p>`)
   .join('')}</div>
 <h2>${t('数据与延伸阅读', 'Data & resources')}</h2><div class="sources">${Object.entries({
   'Natural Earth · world-atlas': 'licenses/world-atlas.txt',
   'mledoze/countries · ODbL 1.0': 'licenses/regions.txt',
   'NASA / JPL': sources.planets,
   'NASA Science': nasa,
   'ESA / Webb': sources.hebe,
   'NASA · TRAPPIST-1': nasa + 'exoplanets/trappist1/',
   'USNO · Sidereal time': 'https://aa.usno.navy.mil/faq/GAST',
   'Olaf Frohn · d3-celestial': 'https://github.com/ofrohn/d3-celestial',
   'Star catalog license': 'js/star-license.txt',
   Stellarium: 'https://stellarium-web.org/',
   'NASA · Solar viewing safety': nasa + 'svs/eclipse-safety-imagery-2023/',
   'NASA · Skywatching': sources.sky,
   'GitHub · Miki-Hunter': 'https://github.com/Miki-Hunter',
 })
   .map(
     ([name, url]) =>
       `<p>${link(
         url,
         name
           .split(' · ')
           .map((v) =>
             ['Sidereal time', 'Star catalog license', 'Solar viewing safety', 'Skywatching'].includes(v)
               ? t(
                   {
                     'Sidereal time': '恒星时',
                     'Star catalog license': '星表许可',
                     'Solar viewing safety': '太阳观测安全',
                     Skywatching: '观星',
                   }[v],
                   v,
                 )
               : v,
           )
           .join(' · '),
       )}</p>`,
   )
   .join('')}</div></div>`
}
const panel = $('#panel')
let dialogMode = '',
  audioCtx,
  noticeID
function notify(s) {
  clearTimeout(noticeID)
  $('#notice').textContent = s
  noticeID = setTimeout(() => ($('#notice').textContent = ''), 2100)
}
function results() {
  const key = $('#query')?.value.trim().toLowerCase() || ''
  const options = atlas.map((o) => [
    entry(o).name,
    o.code,
    'object/' + o.id,
    [...Object.values(o), ...english[o.id], ...Object.values(entry(o))].join(' '),
    o.id,
  ])
  if (dialogMode === 'search') {
    lessons.forEach(([img, , cn, eng], i) =>
      options.push([
        t(cn, eng)[0],
        t('课堂', 'Learn'),
        'lesson/' + i,
        cn.concat(eng, t(cn, eng), t(...chapters[i])).join(' '),
      ]),
    )
    events.forEach(([date, a, b, c, d, url]) =>
      options.push([t(a, b), date, url, [date, a, b, c, d, t(c, d)].join(' ')]),
    )
    for (const [k, v] of Object.entries(nav)) options.push([t(...v), 'Fly2Sun', k, v.join(' ')])
  }
  const list = options.filter(([name, code, url, terms, id]) =>
    dialogMode === 'saved' ? saved.has(id) : [name, terms].join(' ').toLowerCase().includes(key),
  )
  $('#results').innerHTML =
    list
      .map(
        ([name, code, url, , id]) =>
          `<div><a href="${url.startsWith('https:') ? url : '#' + url}" ${url.startsWith('https:') ? 'target="_blank" rel="noopener"' : ''}>${name} <small>${code}</small></a>${id ? mark(id) : ''}</div>`,
      )
      .join('') ||
    `<p>${dialogMode === 'saved' ? t('还没有收藏。点击图鉴卡片上的书签即可保存。', 'Use the bookmark on any atlas card to save it here.') : t('没有找到结果，请试试其他关键词。', 'No results. Try a different keyword.')}</p>`
}
function showPanel(mode) {
  dialogMode = mode
  panel.className = mode
  const titles = {
    search: t('搜索星海', 'Search Fly2Sun'),
    saved: t('我的收藏', 'Bookmarks'),
    zoom: t('查看大图', 'View image'),
    menu: t('导航', 'Menu'),
  }
  panel.setAttribute('aria-label', titles[mode])
  panel.innerHTML =
    btn('close', 'close', t('关闭', 'Close'), 'exit') +
    (mode === 'zoom'
      ? $('.bigPhoto img').outerHTML
      : `<h2>${titles[mode]}</h2>${mode === 'menu' ? $('nav').innerHTML : `${mode === 'search' ? `<input id="query" type="search" autocomplete="off" aria-label="${titles.search}" placeholder="${t('输入天体、编号或话题…', 'Object, ID or topic…')}">` : ''}<div id="results"></div>`}`)
  if (['search', 'saved'].includes(mode)) results()
  if (panel.showModal) panel.showModal()
  else panel.setAttribute('open', '')
  document.body.classList.add('locked')
  if (mode === 'search') $('#query').focus()
  panel.scrollTop = 0
}
function hidePanel() {
  if (panel.open && panel.close) panel.close()
  panel.removeAttribute('open')
  document.body.classList.remove('locked')
  dialogMode = ''
}
panel.onclose = () => {
  if (!panel.open) {
    dialogMode = ''
    document.body.classList.remove('locked')
  }
}
function toggleAudio() {
  try {
    if (audioCtx) {
      audioCtx.close()
      audioCtx = null
    } else {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      audioCtx = ctx
      ctx.resume()
      // Slowly beating, independently modulated sine voices. Never autoplay.
      ;[110, 164.81, 220.4, 277.18, 329.63, 493.88].forEach((hz, i) => {
        const osc = ctx.createOscillator(),
          gain = ctx.createGain()
        osc.frequency.value = hz
        const level = 0.034 / (1 + i * 0.42)
        gain.gain.value = 0
        gain.gain.linearRampToValueAtTime(level, ctx.currentTime + 1 + i * 0.32)
        const lfo = ctx.createOscillator(),
          depth = ctx.createGain()
        lfo.frequency.value = 0.043 + 0.009 * i
        depth.gain.value = level * 0.74
        lfo.connect(depth).connect(gain.gain)
        osc.connect(gain).connect(ctx.destination)
        lfo.start()
        osc.start()
      })
    }
  } catch {
    audioCtx = null
    notify(t('当前环境无法播放音频', 'Audio unavailable'))
  }
  $('.audio').outerHTML = sound()
}
function render(keep = false) {
  filmObserver?.disconnect()
  const playing = $('.cinema video')
  const resume = playing && keep && {
    time: playing.currentTime, volume: playing.volume, rate: playing.playbackRate,
    muted: playing.muted, playing: !playing.paused,
  }
  if (playing) playing.pause()
  stopGames()
  destroyGuest()
  hidePanel()
  let hash
  try {
    hash = decodeURIComponent(location.hash.slice(1))
  } catch {
    hash = 'home'
  }
  let [page, param] = hash.split('/')
  if (!['object', 'lesson', 'about', 'films', ...Object.keys(nav)].includes(page)) page = 'home'
  if (page === 'object' && !getObj(param)) page = 'atlas'
  if (page === 'lesson' && !lessons[Number(param)]) page = 'learn'
  if (page !== 'home' && audioCtx) {
    audioCtx.close()
    audioCtx = null
  }
  route = page
  const pages = {
    home,
    films: () => filmPage(param),
    atlas: () => gallery(param),
    trip: travel,
    object: () => objectPage(getObj(param)),
    learn: () =>
      title(
        '天文课堂',
        'Astronomy Lab',
        t('从一个好奇的问题开始，动手试一试。', 'Begin with a question. Put an idea to the test.'),
      ) +
      jump('films',filmLabel(filmSeries) + ' · ' + films.length,'link lessonScreenings') +
      '<div class="tabs">' +
      Object.entries(categories)
        .filter(([c]) => c !== '太阳系')
        .map(
          ([c, v]) =>
            `<a href="#learn/${c}" class="${(param || '全部') === c ? 'current' : ''}">${t(c, v)}</a>`,
        )
        .join('') +
      '</div>' +
      articles(lessons.length, param === '全部' ? '' : param),
    lesson: () => lessonPage(+param),
    history: milestones,
    about,
    sky: skyPage,
    games: gamePage,
    guest: guestPage,
  }
  chromeUI()
  document.body.classList.toggle('front', page === 'home')
  $('#main').innerHTML = page === 'home' ? home() : `<div class="wrap sub">${pages[page]()}</div>`
  document.title =
    'Fly2Sun · ' + (page === 'home' ? t('奔赴星海', 'Into the Cosmos') : $('#main h1').textContent)
  if (page === 'sky') initSky()
  if (page === 'films' && $('.cinema video')) initFilm(resume)
  if (page === 'films' && $('.filmIndex')) initFilmIndex()
  requestedFilm = ''
  if (page === 'games') initGames()
  if (page === 'guest') initGuest()
  if (page === 'trip') {
    $('[data-do="near"]').disabled = !stop
    $('[data-do="far"]').disabled = stop === journey.length - 1
  }
  if (page === 'lesson') initModel(+param)
  if ($('#experiment')) experiment()
  if (!keep) {
    if (hash === 'object/heic1501a/compare') $('#compare').scrollIntoView()
    else window.scrollTo(0, 0)
  }
}
document.addEventListener('click', (e) => {
  const target = e.target.closest('button,a')
  if (!target) {
    if (e.target === panel) {
      const r = panel.getBoundingClientRect()
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) hidePanel()
    }
    return
  }
  if (target.tagName === 'A') {
    if (target.dataset.film && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey)
      requestedFilm = target.dataset.film
    if (panel.contains(target)) hidePanel()
    if (target.getAttribute('href') === location.hash) window.scrollTo(0, 0)
    return
  }
  const { do: action, save: id, step } = target.dataset
  if (id) {
    if (saved.has(id)) saved.delete(id)
    else saved.add(id)
    const persisted = save('fly.saved', [...saved].join(','))
    all('[data-save="' + id + '"]').forEach((b) => {
      b.classList.toggle('selected', saved.has(id))
      b.setAttribute('aria-pressed', saved.has(id))
    })
    if (dialogMode === 'saved') results()
    if (!dialogMode)
      notify(
        !persisted
          ? t('仅在本次访问保存', 'Saved for this visit only')
          : saved.has(id)
            ? t('已添加到收藏', 'Bookmarked')
            : t('已取消收藏', 'Bookmark removed'),
      )
  } else if (step !== undefined) moveTo(+step)
  else if (['search', 'saved', 'menu', 'zoom'].includes(action)) showPanel(action)
  else if (action === 'close') hidePanel()
  else if (action === 'prev' || action === 'next') cycle(action === 'prev' ? -1 : 1)
  else if (action === 'near' || action === 'far') moveTo(stop + (action === 'far' ? 1 : -1))
  else if (action === 'random') location.hash = 'object/' + atlas[Math.floor(Math.random() * atlas.length)].id
  else if (action === 'audio') toggleAudio()
})
document.addEventListener('input', (e) => {
  const { id, value } = e.target
  if (id === 'query') results()
  if (id === 'travel') moveTo(+value)
  if (id === 'experiment') experiment()
  if (id === 'reveal') $('.compare').style.setProperty('--pct', value + '%')
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && dialogMode) {
    hidePanel()
    return
  }
  if (dialogMode || e.altKey || e.ctrlKey || e.metaKey || e.target.matches('input,select,textarea')) return
  if (e.key === '/') {
    e.preventDefault()
    showPanel('search')
  }
  if (route === 'home' && ['ArrowLeft', 'ArrowRight'].includes(e.key) && window.scrollY < innerHeight / 2)
    cycle(e.key === 'ArrowLeft' ? -1 : 1)
})
let startTouch
document.addEventListener(
  'touchstart',
  (e) => {
    startTouch = e.target.closest('.hero') && e.touches.length === 1 ? e.touches[0] : null
  },
  { passive: true },
)
document.addEventListener(
  'touchend',
  (e) => {
    if (!startTouch || route !== 'home') return
    const x = e.changedTouches[0].clientX - startTouch.clientX,
      y = e.changedTouches[0].clientY - startTouch.clientY
    if (Math.abs(x) > 65 && Math.abs(x) > Math.abs(y) * 2) cycle(x > 0 ? -1 : 1)
    startTouch = null
  },
  { passive: true },
)
document.addEventListener('change', (e) => {
  if (e.target.id !== 'language') return
  const form = $('#write')
  const draft = form ? { name: form.elements.nickname.value, body: form.elements.body.value } : null
  lang = e.target.value
  en = lang !== 'zh'
  save('fly.lang', lang)
  if (location.protocol !== 'file:' && location.search.includes('lang=')) {
    const url = new URL(location.href)
    url.searchParams.set('lang', lang)
    history.replaceState(null, '', url)
  }
  render(true)
  if (draft) {
    const fields = $('#write').elements
    fields.nickname.value = draft.name
    fields.body.value = draft.body
    fields.body.oninput()
  }
})
window.addEventListener('hashchange', () => render())
render()
