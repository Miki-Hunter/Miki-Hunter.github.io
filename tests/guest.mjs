import { alertModerator, archiveOld } from '../worker/services.mjs'
import worker, { needsReview } from '../worker/worker.mjs'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const db = new DatabaseSync(':memory:')
db.exec(readFileSync(new URL('../worker/schema.sql', import.meta.url), 'utf8'))
const env = {
  DB: {
    prepare(sql) {
      const stmt = db.prepare(sql)
      let args = []
      return {
        bind(...a) {
          args = a
          return this
        },
        first: () => stmt.get(...args),
        all: () => ({ results: stmt.all(...args) }),
        run: () => stmt.run(...args),
      }
    },
    batch: (xs) => xs.map((x) => x.all()),
  },
  IP_KEY: Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64'),
  PEPPER: 'local',
  ADMIN_KEY: 'private',
  SITE_KEY: 'site',
  TURNSTILE_SECRET: 'test',
}
globalThis.fetch = async () =>
  Response.json({ success: true, hostname: 'fly2sun.eu.org', action: 'guestbook' })
const site = 'https://fly2sun.eu.org'
const request = async (path, data, admin = false, ip = '203.0.113.18') => {
  const req = new Request(
    site + '/api/guestbook/' + path,
    data
      ? {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Origin: site,
            'CF-Connecting-IP': ip,
            Authorization: admin ? 'Bearer private' : '',
          },
          body: JSON.stringify(data),
        }
      : {},
  )
  req.cf = { country: 'US' }
  const res = await worker.fetch(req, env)
  return res.json()
}
for (const text of [
  'Hello World',
  'Beautiful. Thank you!',
  '今晚看到木星了',
  '星がきれいです',
  '오늘 달이 밝아요',
  'Bonsoir !',
  '¡Hola!',
  'Hallo Welt',
  'M31 is 2.5 million light years away.',
]) {
  assert.equal(needsReview('Sky', text), false, text)
}
for (const text of [
  'https://example.com',
  'buyer＠example.org',
  '加 微信',
  'Buy followers',
  '<script>',
  '12345678901',
  '🌟'.repeat(12),
]) {
  assert.equal(needsReview('Sky', text), true, text)
}
assert(needsReview('www.example.com', 'hi'))
const base = {
  name: 'Test',
  body: '🌟'.repeat(140),
  avatar: 'earth',
  consent: true,
  token: 'dummy',
  share: true,
}
assert.equal((await request('post', { ...base, body: 'a'.repeat(281) })).error, 'invalid')
assert.equal((await request('admin', { action: 'list' })).error, 'denied')
assert.equal((await request('post', { ...base, status: 'public' })).status, 'pending')
let sent = 0
const mail = {
  ...env,
  RECIPIENT: 'local@example.invalid',
  MAIL: {
    send: async (data) => {
      assert(!data.text.includes('203.0.113'))
      sent++
    },
  },
}
await alertModerator(mail)
await alertModerator(mail)
assert.equal(sent, 1)
assert.equal((await request('post', base)).error, 'rate')
assert.equal((await request('feed')).items.length, 0)
assert.equal((await request('admin', { action: 'list' }, true)).items[0].ip, '203.0.113.18')
await request('admin', { action: 'approve', id: 1 }, true)
const feed = await request('feed')
assert(!('ip' in feed.items[0]) && !('mask' in feed.items[0]))
assert(!JSON.stringify(feed).includes('203.0.113.18'))
assert.equal(feed.counts[0].n, 1)
assert.equal((await request('like', { id: 1 })).likes, 1)
assert.equal((await request('like', { id: 1 })).likes, 1)
const auto = await request('post', { ...base, body: 'Hello World' }, false, '203.0.113.44')
assert.equal(auto.status, 'public')
assert.equal((await request('feed')).counts[0].n, 2)
await request('admin', { action: 'delete', id: auto.id }, true)
assert.equal(
  (await request('post', { ...base, body: 'Thanks!', parent: 1, share: false }, false, '2001:db8::5')).status,
  'public',
)
assert.equal((await request('feed')).items[0].replies[0].parent, 1)
assert.equal((await request('feed')).items[0].replies[0].region, null)
db.exec('UPDATE messages SET created=created-700000')
await worker.scheduled(null, env)
assert.equal(db.prepare('SELECT count(*) AS n FROM messages WHERE ip IS NOT NULL').get().n, 0)
let saved
const archive = {
  ...env,
  ARCHIVE: {
    get: async (k, type) => (saved && type === 'json' ? JSON.parse(saved) : saved),
    put: async (k, v) => {
      saved = v
    },
  },
}
db.exec('UPDATE messages SET created=created-9000000')
await archiveOld(archive, 'test')
assert.equal(JSON.parse(saved).length, 2)
assert(!saved.includes('"ip"'))
assert.equal((await request('feed')).items.length, 1)
await archiveOld(archive, 'test')
assert.equal((await request('feed')).items.length, 0)
assert.equal(db.prepare('SELECT n FROM capacity').get().n, 0)
db.exec("UPDATE quotas SET used=7500 WHERE bucket LIKE '%:feed'")
assert.equal((await request('feed')).error, 'quota')
const score = { device: 'a'.repeat(32), mode: 1, points: 9999999, log: [60, 97] }
assert.equal((await request('score', score)).points, 4093)
assert.equal((await request('score', { ...score, log: [60, 900] })).error, 'invalid')
assert.equal(
  (
    await request('score', {
      ...score,
      mode: 0,
      log: [
        [0, 4],
        [0, 6],
      ],
    })
  ).error,
  'invalid',
)
for (let i = 1; i <= 6; i++)
  await request('score', { ...score, device: String(i).repeat(32) }, false, '192.0.2.' + i)
const board = (await request('scores')).entries
assert.equal(board.length, 5)
assert(board.every((x) => x.points === 4093 && x.pilot.length === 8 && !x.device))
console.log('PASS: server replay and top five')
console.log('PASS: validation, moderation, encryption, feed, reply, likes, deletion, IP expiry and budget')
