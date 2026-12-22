import '../js/mission.js'
import { archiveResponse, alertModerator, maintenance } from './services.mjs'
const prefix = '/api/guestbook/'
const origin = 'https://fly2sun.eu.org'
const day = 86400
const avatars = [
  'weic2205a',
  'heic0506a',
  'heic0515a',
  'heic1307a',
  'heic1501a',
  'potm2208a',
  'heic0601a',
  'opo0840a',
  'weic2209a',
  'heic1502a',
  'heic0414a',
  'weic2208a',
  'heic0715a',
  'heic0910h',
  'heic1608a',
  'heic1526a',
  'ngc602',
  'weic2207a',
  'potw1343a',
  'weic2323a',
  'sun',
  'moon',
  'mercury',
  'venus',
  'earth',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
  'mimas',
  'io',
  'ganymede',
  'callisto',
  'titan',
  'enceladus',
  'triton',
  'phobos',
  'deimos',
  'charon',
  'titania',
  'vesta',
  'pallas',
  'bennu',
  'ryugu',
  'psyche',
  'halley',
  'chury',
  'encke',
  'hale',
  'pluto',
  'ceres',
  'eris',
  'siriusb',
  'betel',
  'vega',
  'pulsar',
  'trappist',
  'milky',
  'redshift',
  'bh',
  'cmbfield',
  'dark',
  'rocky',
  'giants',
  'rings',
  'belt',
  'kuiper',
  'oort',
  'wind',
  'light',
  'sn',
  'transits',
  'opposition',
  'solarclipse',
  'lunarclipse',
]
const now = () => Math.floor(Date.now() / 1000)
const json = (result, status = 200) =>
  Response.json(result, {
    status,
    headers: {
      'Cache-Control': 'no-store, private',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
    },
  })
const bad = (code, status = 400) => json({ error: code }, status)
const textBytes = (s) => new TextEncoder().encode(s)
const base64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b)))
const from64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))
async function fingerprint(value, key) {
  const k = await crypto.subtle.importKey('raw', textBytes(key), { name: 'HMAC', hash: 'SHA-256' }, false, [
    'sign',
  ])
  return base64(await crypto.subtle.sign('HMAC', k, textBytes(value)))
}
async function address(value, key, decrypt = false) {
  const k = await crypto.subtle.importKey('raw', from64(key), 'AES-GCM', false, ['encrypt', 'decrypt'])
  if (decrypt) {
    const [iv, cipher] = value.split('.')
    return new TextDecoder().decode(
      await crypto.subtle.decrypt({ name: 'AES-GCM', iv: from64(iv) }, k, from64(cipher)),
    )
  }
  const iv = crypto.getRandomValues(new Uint8Array(12))
  return base64(iv) + '.' + base64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, textBytes(value)))
}
function clean(s) {
  if (typeof s !== 'string') return ''
  return s
    .normalize('NFC')
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '')
    .trim()
}
// Only the server chooses visibility. Keep the visitor's original text for display.
export function needsReview(name, body) {
  const normalized = (name + '\n' + body)
    .normalize('NFKC')
    .toLowerCase()
    .replace(/\p{Cf}/gu, '')
  const compact = normalized.replace(/\s+/gu, '')
  const checks = [
    /(?:https?|ftp):|www\.|[@＠]|<\s*\/?[a-z]|(?:\p{L}|\d)[.。](?:com|cn|net|org|io|xyz|top|info|online|app|me|ru|us|co|uk|de|fr|es|kr|jp|ai|link|site|vip|shop|cc|gg|ly|tv|dev|eu|in|pro|biz|[a-z]{2,})(?![a-z])/u,
    /(?:\d[\s()+-]*){8}|(?:\d{1,3}\.){3}\d{1,3}|(?:[a-f0-9]{1,4}:){4}/,
    /微信|加群|加微|私聊|返利|刷单|赌博|博彩|色情|裸聊|代购|贷款|赚钱|引流|傻[逼比]|操你|去死|垃圾网站|死ね|無料登録|稼げ|出会い系|씨발|병신|도박|대출/,
    /telegram|whatsapp|wechat|discord\.gg|onlyfans|casino|crypto(?:profit|giveaway)|freebitcoin|buyfollowers|clickhere|guaranteedprofit|gagnezdel.argent|argentfacile|dinero[fáa]cil|apuestas|geldverdienen|kostenlosanmelden|fickdich|hurensohn|connard|putain|hijodeputa|fuckyou/,
    /(.)\1{7,}|(.{2,24})\2{4,}/u,
  ]
  return (
    !/[\p{L}\p{N}\p{Extended_Pictographic}]/u.test(compact) ||
    /^(admin|moderator|administrator|管理员|管理者|관리자|fly2sun(?:official|官方)?)$/i.test(
      name.normalize('NFKC').replace(/\s/g, ''),
    ) ||
    /\b(fuck|bitch|asshole|nigger|cunt|puto|puta|arschloch|salope)\b/u.test(normalized) ||
    body.split('\n').length > 9 ||
    checks.some((rule, i) => rule.test(i === 0 ? normalized : compact))
  )
}
async function read(req) {
  const reader = req.body?.getReader()
  if (!reader) return null
  let size = 0,
    buf = '',
    decoder = new TextDecoder()
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    if ((size += value.length) > 16384) {
      await reader.cancel()
      return null
    }
    buf += decoder.decode(value, { stream: true })
  }
  try {
    return JSON.parse(buf + decoder.decode())
  } catch {
    return null
  }
}
// UTC budgets are shared across all edge locations. Refused increments do not write.
async function allow(db, group, limit) {
  const key = Math.floor(now() / day) + ':' + group
  const row = await db
    .prepare(
      'INSERT INTO quotas VALUES(?,1) ON CONFLICT(bucket) DO UPDATE SET used=used+1 WHERE used<? RETURNING used',
    )
    .bind(key, limit)
    .first()
  return Boolean(row)
}
const fields =
  'm.id,m.name,m.body,m.avatar,m.region,m.created,m.parent,p.name AS replyName,COALESCE((SELECT n FROM reactions WHERE post=m.id),0) AS likes'
async function feed(db, url, env) {
  const before = Number(url.searchParams.get('before') || Number.MAX_SAFE_INTEGER)
  const region = url.searchParams.get('region') || ''
  if (!Number.isSafeInteger(before) || before < 1 || (region && !/^[A-Z]{2}$/.test(region)))
    return bad('invalid')
  const key = origin + prefix + 'feed?before=' + before + '&region=' + region
  const cache = globalThis.caches?.default
  const hit = await cache?.match(key)
  if (hit) return json(await hit.json())
  if (!(await allow(db, 'feed', 4000))) return bad('quota', 429)
  const stmts = [
    db
      .prepare(
        'SELECT ' +
          fields +
          " FROM messages m LEFT JOIN messages p ON m.parent=p.id WHERE m.status='public' AND m.parent IS NULL AND m.id<? " +
          (region ? 'AND m.region=? ' : '') +
          'ORDER BY m.id DESC LIMIT 13',
      )
      .bind(before, ...(region ? [region] : [])),
    db.prepare('SELECT region,n FROM regions WHERE n>0'),
  ]
  const [rows, counts] = await db.batch(stmts)
  const items = rows.results.slice(0, 12)
  if (items.length) {
    const children = (
      await db
        .prepare(
          'SELECT ' +
            fields +
            " FROM messages m LEFT JOIN messages p ON m.parent=p.id WHERE m.status='public' AND m.parent IN (" +
            items.map(() => '?').join(',') +
            ') ORDER BY m.id',
        )
        .bind(...items.map((m) => m.id))
        .all()
    ).results
    for (const m of items) m.replies = children.filter((r) => r.parent === m.id)
  }
  const result = {
    items,
    more: rows.results.length > 12,
    counts: counts.results,
    siteKey: env.SITE_KEY || '',
  }
  if (cache)
    await cache
      .put(key, Response.json(result, { headers: { 'Cache-Control': 'public,max-age=45' } }))
      .catch(() => {})
  return json(result)
}
async function admin(data, env) {
  const db = env.DB
  const id = data.id
  if (data.action === 'list') {
    const status = data.status === 'public' ? 'public' : 'pending'
    const before = Number(data.before || Number.MAX_SAFE_INTEGER)
    if (!Number.isSafeInteger(before)) return bad('invalid')
    const rows = await db
      .prepare(
        'SELECT ' +
          fields +
          ',m.ip FROM messages m LEFT JOIN messages p ON m.parent=p.id WHERE m.status=? AND m.id<? ORDER BY m.id DESC LIMIT 21',
      )
      .bind(status, before)
      .all()
    return json({
      items: await Promise.all(
        rows.results.slice(0, 20).map(async (m) => {
          m.ip = m.ip && m.created > now() - 7 * day ? await address(m.ip, env.IP_KEY, true) : null
          return m
        }),
      ),
      more: rows.results.length > 20,
    })
  }
  if (!Number.isSafeInteger(id) || id < 1) return bad('invalid')
  if (data.action === 'approve')
    await db.prepare("UPDATE messages SET status='public' WHERE id=?").bind(id).run()
  else if (data.action === 'delete') await db.prepare('DELETE FROM messages WHERE id=?').bind(id).run()
  else if (data.action === 'block') {
    const m = await db
      .prepare('SELECT client FROM messages WHERE id=? AND created>?')
      .bind(id, now() - 7 * day)
      .first()
    if (!m?.client) return bad('expired')
    await db.batch([
      db.prepare('INSERT OR REPLACE INTO blocks VALUES(?,?)').bind(m.client, now() + 7 * day),
      db.prepare('DELETE FROM messages WHERE id=?').bind(id),
    ])
  } else return bad('invalid')
  return json({ ok: true })
}
const boardsKey = origin + prefix + 'scores'
async function standings(db, cacheable) {
  const cache = globalThis.caches?.default
  if (cacheable) {
    const hit = await cache?.match(boardsKey)
    if (hit) return hit
    if (!(await allow(db, 'board', 1500))) return bad('quota', 429)
  }
  const entries = (
    await db.prepare('SELECT mode,pilot,points FROM scores ORDER BY mode, points DESC, recorded, pilot').all()
  ).results
  const res = json({ entries })
  if (cacheable) {
    res.headers.set('Cache-Control', 'public, max-age=60')
    await cache?.put(boardsKey, res.clone()).catch(() => {})
  } else await cache?.delete(boardsKey).catch(() => {})
  return res
}
async function submitScore(data, env) {
  const { mode, log, device } = data
  if (typeof device !== 'string' || !/^[a-f0-9]{32}$/.test(device)) return bad('invalid')
  const points = globalThis.Flight.replay(mode, log)
  if (!points) return bad('invalid')
  const id = await fingerprint('flight:' + device, env.PEPPER)
  const pilot = Array.from(from64(id).slice(0, 4), (v) => v.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()
  const db = env.DB
  await db.batch([
    db
      .prepare(
        'INSERT INTO scores(mode,pilot,points,recorded) VALUES(?,?,?,?) ON CONFLICT(mode,pilot) DO UPDATE SET points=excluded.points,recorded=excluded.recorded WHERE excluded.points>scores.points',
      )
      .bind(mode, pilot, points, now()),
    db
      .prepare(
        'DELETE FROM scores WHERE mode=? AND pilot NOT IN (SELECT pilot FROM scores WHERE mode=? ORDER BY points DESC,recorded,pilot LIMIT 5)',
      )
      .bind(mode, mode),
  ])
  const { entries } = await (await standings(db, false)).json()
  return json({ entries, pilot, points })
}
async function handle(req, env, ctx) {
  const url = new URL(req.url)
  if (!url.pathname.startsWith(prefix)) return bad('not_found', 404)
  const path = url.pathname.slice(prefix.length)
  if (req.method === 'GET' && path === 'archive.json') return archiveResponse(env)
  if (req.method === 'GET' && path === 'scores') return standings(env.DB, true)
  if (req.method === 'GET' && path === 'feed') return feed(env.DB, url, env)
  if (
    req.method !== 'POST' ||
    req.headers.get('Origin') !== origin ||
    !req.headers.get('Content-Type')?.startsWith('application/json')
  )
    return bad('denied', 403)
  const data = await read(req)
  if (!data || typeof data !== 'object') return bad('invalid')
  if (path === 'admin') {
    const auth = req.headers.get('Authorization') || ''
    if (!env.ADMIN_KEY || auth !== 'Bearer ' + env.ADMIN_KEY) return bad('denied', 403)
    if (!(await allow(env.DB, 'admin', 750))) return bad('quota', 429)
    return admin(data, env)
  }
  if (!['post', 'like', 'score'].includes(path)) return bad('not_found', 404)
  const ip = req.headers.get('CF-Connecting-IP')
  if (!ip || !env.PEPPER || !env.IP_KEY) return bad('offline', 503)
  const client = await fingerprint('abuse:' + ip, env.PEPPER),
    time = now(),
    db = env.DB
  if (path === 'post') {
    const name = clean(data.name).replace(/\s+/g, ' '),
      body = clean(data.body)
    const parent = data.parent ?? null
    if (
      !name ||
      name.length > 24 ||
      !body ||
      body.length > 280 ||
      !avatars.includes(data.avatar) ||
      data.consent !== true ||
      (parent !== null && !Number.isSafeInteger(parent))
    )
      return bad('invalid')
    if (!env.TURNSTILE_SECRET || !env.SITE_KEY) return bad('offline', 503)
    if (!data.token || typeof data.token !== 'string' || data.token.length > 2048) return bad('verify', 403)
    const verified = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET,
        response: data.token,
        remoteip: ip,
        idempotency_key: crypto.randomUUID(),
      }),
    })
    const check = await verified.json()
    if (!check.success || check.hostname !== 'fly2sun.eu.org' || check.action !== 'guestbook')
      return bad('verify', 403)
  } else if (path === 'like' && !Number.isSafeInteger(data.id)) return bad('invalid')
  if (!(await allow(db, path, path === 'like' ? 1200 : path === 'score' ? 400 : 200)))
    return bad('quota', 429)
  const [block, rate] = await db.batch([
    db.prepare('SELECT 1 FROM blocks WHERE client=? AND until_time>?').bind(client, time),
    db
      .prepare(
        'INSERT INTO limits VALUES(?,?,1) ON CONFLICT(client) DO UPDATE SET hits=CASE WHEN excluded.start-start>=60 THEN 1 ELSE hits+1 END,start=CASE WHEN excluded.start-start>=60 THEN excluded.start ELSE start END RETURNING hits',
      )
      .bind(client, time),
  ])
  if (block.results.length) return bad('denied', 403)
  if (rate.results[0].hits > 20) return bad('rate', 429)
  if (path === 'score') return submitScore(data, env)
  if (path === 'like') {
    const voter = await fingerprint('like:' + data.id + ':' + ip, env.PEPPER)
    const [, n] = await db.batch([
      db
        .prepare(
          "INSERT OR IGNORE INTO likes SELECT id,? FROM messages WHERE id=? AND status='public' AND COALESCE((SELECT n FROM reactions WHERE post=messages.id),0)<64",
        )
        .bind(voter, data.id),
      db.prepare('SELECT COUNT(*) AS n FROM likes WHERE post=?').bind(data.id),
    ])
    return json({ likes: n.results[0].n })
  }

  const name = clean(data.name).replace(/\s+/g, ' '),
    body = clean(data.body),
    parent = data.parent ?? null
  if ((await db.prepare('SELECT n FROM capacity WHERE id=1').first()).n >= 5000) return bad('quota', 429)
  const country = req.cf?.country
  const region = data.share === true && /^[A-Z]{2}$/.test(country) && country !== 'XX' ? country : null
  const cipher = await address(ip, env.IP_KEY)
  const status = needsReview(name, body) ? 'pending' : 'public'
  // Atomic frequency check. Only root posts can be replied to.
  const row = await db
    .prepare(
      `INSERT INTO messages(name,body,avatar,parent,region,created,client,ip,status)
 SELECT ?,?,?,?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM messages WHERE client=? AND created>?)
 AND (SELECT COUNT(*) FROM messages WHERE client=? AND created>?)<3 AND (SELECT n FROM capacity WHERE id=1)<5000
 AND (? IS NULL OR EXISTS(SELECT 1 FROM messages WHERE id=? AND status='public' AND parent IS NULL AND (SELECT COUNT(*) FROM messages r WHERE r.parent=messages.id)<10))
 RETURNING id`,
    )
    .bind(
      name,
      body,
      data.avatar,
      parent,
      region,
      time,
      client,
      cipher,
      status,
      client,
      time - 60,
      client,
      time - day,
      parent,
      parent,
    )
    .first()
  if (!row) return bad('rate', 429)
  if (status === 'public' && globalThis.caches?.default) {
    const base = origin + prefix + 'feed?before=' + Number.MAX_SAFE_INTEGER + '&region='
    await Promise.allSettled(
      [base, ...(region ? [base + region] : [])].map((key) => globalThis.caches.default.delete(key)),
    )
  }
  if (status === 'pending' && ctx)
    ctx.waitUntil(alertModerator(env).catch(() => console.error('Review notification deferred')))
  return json({ id: row.id, status, region }, 201)
}
export default {
  async fetch(request, env, ctx) {
    try {
      return await handle(request, env, ctx)
    } catch {
      return bad('offline', 503)
    }
  },
  async scheduled(_, env) {
    await maintenance(env).catch(() => console.error('Archive deferred'))
    const t = now(),
      db = env.DB
    await db.batch([
      db
        .prepare('UPDATE messages SET ip=NULL,client=NULL WHERE created<=? AND client IS NOT NULL')
        .bind(t - 7 * day),
      db.prepare('DELETE FROM quotas WHERE bucket<?').bind(Math.floor(t / day) - 2 + ':'),
      db.prepare('DELETE FROM limits WHERE start<=?').bind(t - 3600),
      db.prepare('DELETE FROM blocks WHERE until_time<=?').bind(t),
      db.prepare("DELETE FROM messages WHERE status='pending' AND created<=?").bind(t - 30 * day),
    ])
  },
}
