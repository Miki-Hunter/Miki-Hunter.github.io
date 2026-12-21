const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm'),
  assert = require('node:assert/strict')
const src = ['atlas', 'english', 'stories', 'locale', 'readings', 'education', 'guest-i18n']
  .map((f) => fs.readFileSync(path.join(__dirname, '..', 'js', f + '.js'), 'utf8'))
  .join('\n;\n')
const run = vm.runInNewContext(
  src +
    `
; code=>{
 lang=code
 const objects=atlas.map(o=>translateObject({...o,cat:categories[o.cat],where:'',distance:o.distance}))
 return {objects,guest:Object.keys(guestWords).map(g),translated:[...lessons.map(l=>l[3]).flat(),...events.flatMap(e=>[e[2],e[4]]),...journey.map(j=>j[6])].filter(v=>!phrases.has(v))}
}`,
)
for (const lang of ['ja', 'ko', 'fr', 'es', 'de']) {
  const res = run(lang)
  assert.deepEqual([...res.translated], [])
  assert(res.guest.every(Boolean))
  assert(res.objects.every((o) => o.name && o.lead && o.body))
}
console.log('PASS: five additional reading editions and guestbook labels')
