import worker from '../worker/worker.mjs'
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
globalThis.fetch = async () => Response.json({ success: true, hostname: 'fly2sun.eu.org', action: 'guestbook' })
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
assert.equal((await request('post', base)).id, 1)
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
assert.equal((await request('post', { ...base, parent: 1, share: false }, false, '2001:db8::5')).id, 2)
await request('admin', { action: 'approve', id: 2 }, true)
assert.equal((await request('feed')).items[0].region, null)
db.exec('UPDATE messages SET created=created-700000')
await worker.scheduled(null, env)
assert.equal(db.prepare('SELECT count(*) AS n FROM messages WHERE ip IS NOT NULL').get().n, 0)
await request('admin', { action: 'delete', id: 1 }, true)
assert.equal((await request('feed')).items.length, 0)
assert.equal(db.prepare('SELECT n FROM capacity').get().n, 0)
db.exec("UPDATE quotas SET used=7500 WHERE bucket LIKE '%:feed'")
assert.equal((await request('feed')).error, 'quota')
console.log('PASS: validation, moderation, encryption, feed, reply, likes, deletion, IP expiry and budget')
