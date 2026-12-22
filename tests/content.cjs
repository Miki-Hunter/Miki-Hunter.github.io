// Run with Node.js, no external packages.
const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '..')
const load = (file) => fs.readFileSync(path.join(root, file), 'utf8')
const source = ['credits', 'atlas', 'english', 'stories', 'stars', 'locale', 'field', 'lab', 'play']
  .map((f) => load('js/' + f + '.js'))
  .join('\n;\n')
const data = vm.runInNewContext(
  source + '\n;({related,diagrams,atlas,credits,english,lessons,journey,events,stars,skyLines,categories})',
)
const ids = new Set()
for (const item of data.atlas) {
  assert(!ids.has(item.id), 'Duplicate: ' + item.id)
  ids.add(item.id)
  assert(data.categories[item.cat])
  assert.equal(data.english[item.id]?.length, item.au ? 4 : 6, item.id)
  for (const key of ['name', 'distance', 'where', 'lead', 'body', 'more'])
    assert(item[key], item.id + ' ' + key)
}
for (const [id, url, zh, en] of data.lessons) {
  ids.add(id)
  assert(url.startsWith('https://'))
  assert.equal(zh.length, 6)
  assert.equal(en.length, 6)
}
for (const [id] of data.journey) assert(id === 'cmb' || ids.has(id), id)
for (const [id, [author, url]] of Object.entries(data.credits)) {
  assert(author && url.startsWith('https://'), id)
  ids.add(id)
}
assert.equal(data.related.length, data.lessons.length)
for (const group of data.related)
  for (const id of group.split(' '))
    assert(
      data.atlas.some((o) => o.id === id),
      id,
    )
for (const id of ids) {
  if (data.diagrams.has(id) || data.atlas.find((o) => o.id === id)?.reference) continue
  for (const dir of ['media', 'thumb']) {
    const src = path.join(root, dir, id + '.webp')
    assert.equal(fs.readFileSync(src).toString('ascii', 8, 12), 'WEBP', src)
  }
}
assert.equal(load('CNAME').trim(), 'fly2sun.eu.org')
assert(data.stars.length > 1000 && data.skyLines.length > 100)
assert(data.events.every((e) => e.length === 6 && e[5].startsWith('https://')))
console.log(
  'OK:',
  data.atlas.length,
  'objects,',
  data.lessons.length,
  'lessons,',
  data.events.length,
  'milestones,',
  data.journey.length,
  'stops,',
  data.stars.length,
  'stars',
)
