const faces = ['earth', ...atlas.map((o) => o.id).filter((id) => id !== 'earth')]
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';')
function area(code) {
  try {
    return new Intl.DisplayNames([lang], { type: 'region' }).of(code)
  } catch {
    return code
  }
}
async function guestAPI(path, body) {
  const res = await fetch(
    '/api/guestbook/' + path,
    body
      ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
      : {},
  )
  const data = await res.json()
  if (!res.ok) throw new Error(data.error)
  return data
}
function guestPage() {
  return (
    title(g('title'), g('title'), g('intro')) +
    `<div id="guest">
 <section class="world"><div class="mapTitle"><h2>${icon('star')}${g('map')}</h2><div id="stats"></div></div><div class="globeMap"><div id="lights"></div></div><p>${g('desc')}</p></section>
 <div class="guestCols"><div class="feed"><div class="filter"><select id="areas" aria-label="${g('regions')}"><option>${g('all')}</option></select><button id="refresh">${g('reload')}</button><a href="#guest" id="compose">${g('new')}</a></div>
 <div id="posts" aria-live="polite">···</div><button id="older" class="outline" hidden>${g('more')}</button></div>
 <form id="write" class="skySettings"><h2>${g('new')}</h2><button type="button" id="cancelReply" hidden></button>
 <fieldset><legend>${g('avatar')}</legend>${faces.map((id, i) => `<label><input type="radio" name="avatar" value="${id}" aria-label="${esc(entry(getObj(id)).name)}" ${i === 0 ? 'checked' : ''}><img loading="lazy" title="${esc(entry(getObj(id)).name)}" src="${illustration(id)}" alt=""></label>`).join('')}</fieldset>
 <label>${g('nickname')}<input name="nickname" required maxlength="24" autocomplete="nickname"></label>
 <label>${g('message')}<textarea required name="body" maxlength="280" rows="4" dir="auto"></textarea><small id="length">0 / 280</small></label>
 <label class="opt"><input type="checkbox" name="share">${g('share')}</label>
 <label class="opt"><input type="checkbox" name="consent" required>${g('privacy')}</label>
 <div id="cf-check"></div><button class="primary" disabled>${g('send')} ${icon('arrow')}</button><div id="sent" role="status"></div>
 </form></div></div><details id="archive"><summary>${t('往期留言', 'Archive')}</summary><div></div></details>`
  )
}
function message(m, archived = false) {
  const avatar = faces.includes(m.avatar) ? m.avatar : 'moon'
  const date = new Date(m.created * 1000).toLocaleString(lang, { dateStyle: 'medium', timeStyle: 'short' })
  const code = m.region
  return `<article class="post" data-post="${m.id}"><div class="author"><img src="${illustration(avatar)}" alt=""><div><b dir="auto">${esc(m.name)}</b><br><time>${date}</time></div><small>#${String(m.id).padStart(5, '0')}</small></div>
 ${m.parent ? `<small>↳ #${m.parent} · ${esc(m.replyName || '')}</small>` : ''}<p dir="auto">${esc(m.body)}</p>
 ${
   archived
     ? '<small>♡ ' + (m.likes || 0) + ' · ' + (code ? esc(area(code)) : '') + '</small>'
     : `<div class="postBar">${code ? `<button data-region="${esc(code)}">${g('ip')} · ${esc(area(code))}</button>` : ''}
 <button data-like="${m.id}" aria-label="${g('like')}">♡ ${m.likes}</button><button data-reply="${m.parent || m.id}">${g('reply')}</button></div>`
 }
 ${m.replies?.length ? `<details open><summary>${g('reply')} · ${m.replies.length}</summary>${m.replies.map((r) => message(r, archived)).join('')}</details>` : ''}</article>`
}
function drawRegions(counts, region) {
  const active = counts.filter((o) => o.region && o.n > 0).sort((a, b) => b.n - a.n)
  $('#stats').textContent =
    counts.reduce((n, o) => n + o.n, 0) + ' ' + g('posts') + '  ·  ' + active.length + ' ' + g('regions')
  $('#areas').innerHTML =
    `<option value="">${g('all')}</option>` +
    active
      .map(
        ({ region: r, n }) =>
          `<option value="${esc(r)}" ${r === region ? 'selected' : ''}>${esc(area(r))} · ${n}</option>`,
      )
      .join('')
  $('#lights').innerHTML = active
    .map(({ region: r, n }) => {
      const point = regionPoints[r]
      if (!point) return ''
      const label = esc(area(r)) + ' · ' + n
      const [x, y] = point
      // Stable decoration around a country reference point, unrelated to individual addresses.
      const satellites = Array.from(
        { length: Math.min(n - 1, 24) },
        (_, i) => `<i style="transform:rotate(${i * 137}deg) translateX(${7 + Math.sqrt(i) * 3}px)"></i>`,
      ).join('')
      return `<button class="pin ${r === region ? 'chosen' : ''}" title="${label}" aria-label="${label}" data-region="${esc(r)}" style="left:${x / 10.8}%;top:${Math.min(97, y / 4.5)}%">${icon('star', 16)}${satellites}</button>`
    })
    .join('')
}
let destroyGuest = () => {}
function initGuest() {
  $('#archive').ontoggle = async function () {
    if (!this.open || this.dataset.loaded) return
    const target = this.querySelector('div')
    target.textContent = '…'
    try {
      const all = await guestAPI('archive.json')
      const groups = new Map()
      for (const m of all) if (!m.parent) groups.set(m.id, { ...m, replies: [] })
      for (const m of all.reverse()) if (m.parent) groups.get(m.parent)?.replies.push(m)
      target.innerHTML = [...groups.values()].map((m) => message(m, true)).join('') || '0'
      this.dataset.loaded = '1'
    } catch {
      target.textContent = g('offline')
    }
  }
  const host = $('#guest'),
    form = $('#write'),
    fields = form.elements,
    submit = form.querySelector('.primary')
  let region = '',
    before = '',
    reply = null,
    widget,
    attempt = 0,
    token = ''
  const alertBox = $('#sent'),
    list = $('#posts'),
    older = $('#older')
  destroyGuest = () => {
    if (widget !== undefined) window.turnstile?.remove(widget)
    destroyGuest = () => {}
  }
  function setup(sitekey) {
    if (!sitekey || widget !== undefined) return
    const start = () => {
      if (!host.isConnected || widget !== undefined) return
      widget = window.turnstile.render($('#cf-check'), {
        sitekey,
        action: 'guestbook',
        theme: 'dark',
        size: document.getElementById('cf-check').clientWidth < 300 ? 'compact' : 'flexible',
        language: lang === 'zh' ? 'zh-cn' : lang,
        callback: (v) => {
          token = v
          submit.disabled = false
        },
        'expired-callback': () => {
          token = ''
          submit.disabled = true
        },
        'error-callback': () => {
          alertBox.textContent = g('verify')
          token = ''
          submit.disabled = true
        },
      })
    }
    if (typeof window.turnstile?.render === 'function') return start()
    let script = $('#cfwidget')
    if (!script) {
      script = document.createElement('script')
      script.id = 'cfwidget'
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.onerror = () => {
        script.remove()
        if (host.isConnected) alertBox.textContent = g('offline')
      }
      document.head.append(script)
    }
    script.addEventListener('load', start, { once: true })
  }
  async function load(append = false) {
    if (location.protocol === 'file:') {
      list.innerHTML = '<a href="https://fly2sun.eu.org/?lang=' + lang + '#guest">' + g('title') + ' ↗</a>'
      return
    }
    const request = ++attempt
    if (!append) {
      list.textContent = '···'
      before = ''
    }
    older.hidden = true
    try {
      const res = await guestAPI('feed?region=' + encodeURIComponent(region) + '&before=' + before)
      if (!host.isConnected || request !== attempt) return
      if (!append) list.textContent = ''
      if (res.items.length) list.insertAdjacentHTML('beforeend', res.items.map((m) => message(m)).join(''))
      else if (!append) list.textContent = g('empty')
      before = res.items[res.items.length - 1]?.id || ''
      older.hidden = !res.more
      drawRegions(res.counts, region)
      setup(res.siteKey)
    } catch (e) {
      if (request === attempt) list.textContent = g(e.message)
    }
  }
  function responding(id) {
    reply = id
    $('#cancelReply').hidden = !id
    $('#cancelReply').textContent = g('reply') + ' #' + id + ' × ' + g('cancel')
  }
  $('#cancelReply').onclick = () => responding(null)
  $('#compose').onclick = (e) => {
    e.preventDefault()
    form.scrollIntoView()
    fields.nickname.focus({ preventScroll: true })
  }
  $('#areas').onchange = (e) => {
    region = e.target.value
    load()
  }
  older.onclick = () => load(true)
  $('#refresh').onclick = () => load()
  fields.body.oninput = () => ($('#length').textContent = fields.body.value.length + ' / 280')
  host.onclick = async (e) => {
    const b = e.target.closest('button')
    if (!b) return
    if (b.dataset.region) {
      region = region === b.dataset.region ? '' : b.dataset.region
      load()
      $('.filter').scrollIntoView({ block: 'nearest' })
    }
    if (b.dataset.reply) {
      responding(+b.dataset.reply)
      form.scrollIntoView()
      fields.body.focus({ preventScroll: true })
    }
    if (b.dataset.like) {
      b.disabled = true
      try {
        const res = await guestAPI('like', { id: +b.dataset.like })
        b.textContent = '♥ ' + res.likes
        b.classList.add('chosen')
      } catch (e) {
        notify(g(e.message))
        b.disabled = false
      }
    }
  }
  form.onsubmit = async (e) => {
    e.preventDefault()
    if (!token) {
      alertBox.textContent = g('verify')
      return
    }
    submit.disabled = true
    alertBox.textContent = '···'
    try {
      const res = await guestAPI('post', {
        name: fields.nickname.value,
        body: fields.body.value,
        avatar: fields.avatar.value,
        share: fields.share.checked,
        consent: fields.consent.checked,
        parent: reply,
        token,
      })
      if (!host.isConnected) return
      const published = res.status === 'public'
      alertBox.textContent = '#' + res.id + ' · ' + g(published ? 'published' : 'sent')
      if (published) {
        const thread = reply && list.querySelector('[data-post="' + reply + '"]')
        if (thread) {
          let replies = thread.querySelector('details')
          if (!replies) {
            replies = document.createElement('details')
            replies.innerHTML = '<summary></summary>'
            thread.append(replies)
          }
          replies.open = true
          replies.insertAdjacentHTML(
            'beforeend',
            message({
              id: res.id,
              name: fields.nickname.value,
              avatar: fields.avatar.value,
              body: fields.body.value,
              created: Date.now() / 1000,
              region: res.region,
              parent: reply,
              likes: 0,
            }),
          )
          replies.querySelector('summary').textContent =
            g('reply') + ' · ' + replies.querySelectorAll('article').length
          replies.lastElementChild.scrollIntoView({ block: 'center' })
        } else {
          region = ''
          load()
        }
      }
      fields.body.value = ''
      fields.body.oninput()
      fields.consent.checked = false
      responding(null)
    } catch (e) {
      alertBox.textContent = g(e.message)
    } finally {
      token = ''
      if (host.isConnected && widget !== undefined) turnstile.reset(widget)
    }
  }
  load()
}
