const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const index = fs.readFileSync('index.html', 'utf8')
const modules = [...index.matchAll(/src="(js\/[\w-]+\.js)/g)]
  .map(([, file]) => file)
  .filter((file) => file !== 'js/main.js')
  .map((file) => fs.readFileSync(file, 'utf8'))
  .join('\n;\n')
const { films, languages, filmLanguages, filmSeries, filmTranscript, atlas, lessons } = vm.runInNewContext(
  modules + '\n;({ films, languages, filmLanguages, filmSeries, filmTranscript, atlas, lessons })',
)
assert.deepEqual([...filmLanguages], Object.keys(languages))
const offline = {}
for (const film of films) {
  const { id } = film
  assert.ok(atlas.some((item) => item.id === film.object))
  assert.ok(lessons[film.lesson])
  for (const row of [filmSeries, filmTranscript, film.title, film.prompt, film.note]) {
    assert.equal(row.length, filmLanguages.length)
    assert.ok(row.every((s) => s && s.trim()))
  }
  const poster = fs.readFileSync('films/' + id + '.webp')
  assert.equal(poster.toString('ascii', 8, 12), 'WEBP')
  assert.ok(poster.length < 160000)
  const file = fs.openSync('films/' + id + '.mp4', 'r')
  const head = Buffer.alloc(65536)
  fs.readSync(file, head)
  fs.closeSync(file)
  assert.equal(head.toString('ascii', 4, 8), 'ftyp')
  assert.ok(head.indexOf('moov') > 0 && head.includes('avc1') && head.includes('mp4a'))
  const movie = head.indexOf('mvhd')
  assert.ok(movie > 0)
  assert.equal(head.readUInt32BE(movie + 20) / head.readUInt32BE(movie + 16), 30)
  offline[id] = {}
  let template
  for (const code of filmLanguages) {
    const text = fs.readFileSync('films/' + id + '.' + code + '.vtt', 'utf8').replace(/\r/g, '')
    const [header, ...blocks] = text.trim().split('\n\n')
    assert.equal(header, 'WEBVTT')
    assert.ok(blocks.length >= 5)
    let previous = 0
    const cues = blocks.map((block) => {
      const [, start, stop, lines] = block.match(/^00:00:(\d\d\.\d{3}) --> 00:00:(\d\d\.\d{3})\n(.+)$/s)
      assert.ok(+start >= previous && +stop > +start && +stop <= 30)
      previous = +stop
      assert.ok(lines.trim() && lines.split('\n').length <= 2)
      return [+start, +stop, lines]
    })
    const times = cues.map(([start, stop]) => [start, stop])
    if (!template) template = times
    assert.deepEqual(times, template)
    offline[id][code] = cues
  }
}
const script =
  '// Generated from WebVTT with node tests/films.cjs --sync\nwindow.flyFilmCaptions = ' +
  JSON.stringify(offline) +
  '\n'
if (process.argv.includes('--sync')) fs.writeFileSync('films/offline.js', script)
assert.equal(fs.readFileSync('films/offline.js', 'utf8').replace(/\r/g, ''), script)
console.log(
  'PASS:',
  films.length,
  'short films with 30s of video and audio,',
  filmLanguages.length,
  'caption languages, offline mirror and links',
)
