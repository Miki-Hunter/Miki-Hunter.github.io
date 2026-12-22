const archiveKey = 'guestbook.json'
const seconds = () => Math.floor(Date.now() / 1000)
export async function archiveResponse(env) {
  const file = await env.ARCHIVE.get(archiveKey)
  return new Response(file || '[]', {
    headers: { 'Content-Type': 'application/json;charset=utf-8', 'Cache-Control': 'public,max-age=60' },
  })
}
export async function alertModerator(env) {
  if (!env.MAIL || !env.RECIPIENT) return
  const db = env.DB,
    t = seconds()
  const row = await db
    .prepare(
      "SELECT COUNT(*) n,MAX(id) last FROM messages WHERE status='pending' AND id>(SELECT notified FROM operations WHERE id=1)",
    )
    .first()
  if (!row.n) return
  const lock = await db
    .prepare('UPDATE operations SET retry=? WHERE id=1 AND retry<=? AND notified<? RETURNING id')
    .bind(t + 900, t, row.last)
    .first()
  if (!lock) return
  await env.MAIL.send({
    from: 'review@alerts.fly2sun.eu.org',
    to: env.RECIPIENT,
    subject: 'Fly2Sun · ' + row.n + ' 条新留言需要审核',
    text:
      '星际留言板有 ' +
      row.n +
      ' 条新留言需要人工审核，最新编号 #' +
      row.last +
      '。请在管理电脑运行 Fly2Sun 目录下的 moderate.bat，输入 p 查看待审核列表。普通留言已自动发布。',
  })
  await db
    .prepare('UPDATE operations SET notified=?,retry=? WHERE id=1')
    .bind(row.last, t + 900)
    .run()
}
export async function archiveOld(env, version) {
  const db = env.DB,
    kv = env.ARCHIVE,
    t = seconds()
  const state = await db.prepare('SELECT * FROM operations WHERE id=1').first()
  if (!kv || !version || state.version === version) return
  const limit = t - 90 * 86400
  const rows = (
    await db
      .prepare(
        `SELECT m.id,m.name,m.body,m.avatar,m.region,m.created,m.parent,(SELECT n FROM reactions WHERE post=m.id) likes FROM messages m
 WHERE m.status='public' AND m.created<? AND NOT EXISTS(SELECT 1 FROM messages r WHERE r.parent=coalesce(m.parent,m.id) AND (r.status!='public' OR r.created>=?)) ORDER BY m.id`,
      )
      .bind(limit, limit)
      .all()
  ).results
  if (!rows.length) {
    await db.prepare('UPDATE operations SET version=? WHERE id=1').bind(version).run()
    return
  }
  const old = (await kv.get(archiveKey, 'json')) || []
  const combined = new Map([...old, ...rows].map((m) => [m.id, m]))
  const text = JSON.stringify([...combined.values()].sort((a, b) => b.id - a.id))
  if (new TextEncoder().encode(text).length > 24000000) throw Error('Archive full')
  if ((await kv.get(archiveKey)) !== text) {
    await kv.put(archiveKey, text)
    return
  }
  // Re-read on a later scheduled run, then compare each entire thread before deletion.
  for (const m of rows.filter((r) => !r.parent).slice(0, 50)) {
    const group = rows.filter((r) => r.id === m.id || r.parent === m.id)
    const guard = group
      .map(
        () => "(id=? AND status='public' AND coalesce((SELECT n FROM reactions WHERE post=messages.id),0)=?)",
      )
      .join(' OR ')
    await db
      .prepare(
        'DELETE FROM messages WHERE id=? AND NOT EXISTS(SELECT 1 FROM messages WHERE (parent=? OR id=?) AND NOT (' +
          guard +
          '))',
      )
      .bind(m.id, m.id, m.id, ...group.flatMap((x) => [x.id, x.likes || 0]))
      .run()
  }
}
export async function maintenance(env) {
  await alertModerator(env).catch(() => console.error('Moderator notification failed'))
  if (!env.ARCHIVE) return
  const res = await fetch('https://api.github.com/repos/Miki-Hunter/Miki-Hunter.github.io/commits/main', {
    headers: { Accept: 'application/vnd.github.sha', 'User-Agent': 'Fly2Sun' },
  })
  if (!res.ok) return
  const tag = (await res.text()).trim()
  if (/^[a-f0-9]{40}$/.test(tag)) await archiveOld(env, tag)
}
