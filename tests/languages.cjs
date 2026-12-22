const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const index = fs.readFileSync('index.html', 'utf8')
const files = [...index.matchAll(/src="(js\/[\w-]+\.js)/g)].map((m) => m[1])
const src = files
  .filter((p) => p !== 'js/main.js')
  .map((p) => fs.readFileSync(p, 'utf8'))
  .join('\n;\n')
// Cover labels passed directly to t() as well as indexed article records.
const calls = files.flatMap((p) =>
  [...fs.readFileSync(p, 'utf8').matchAll(/\bt\(\s*'[^']*',\s*'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1]),
)
const inspect = vm.runInNewContext(
  src +
    `
;let en=true
code=>{
 lang=code
 const check=[...calls,...Object.values(captionText).map(row=>row[1]),...chapters.flatMap(l=>l[1]),...models.filter(Boolean).map(m=>m[1]),
 ...missionText.flatMap(m=>[m[1],m[3]]),...lessons.flatMap(l=>l[3]),...events.flatMap(e=>[e[2],e[4]]),
 ...journey.flatMap(j=>[j[2],j[4],j[6]]),...cities.map(c=>c[1]),...Object.values(names).map(x=>x[1])]
 const unchanged=check.filter(key=>key.length>40&&localize(key)===key)
 const objects=atlas.map(entry)
 return {unchanged,objects,guest:Object.keys(guestWords).map(g),texts:check.map(localize),
    lessons:chapters.map(pair=>pair[1].map(localize).join(' ')),pictures:atlas.filter(o=>!credits[o.reference||o.id]).map(o=>o.id)}
}`,
  { calls },
)
for (const code of ['ja', 'ko', 'fr', 'es', 'de']) {
  const result = inspect(code)
  assert.equal(result.guest.every(Boolean), true)
  assert(result.texts.every((s) => s && s.trim()))
  assert(result.objects.every((o) => o.name && o.lead && o.body && o.more))
  assert.equal(result.pictures.length, 0)
  assert.equal(result.lessons.length, 20)
  assert(result.lessons.every((s) => s.length > 180))
  assert.deepEqual([...result.unchanged], [])
  console.log(
    code,
    result.texts.length,
    'translated labels and passages,',
    result.objects.length,
    'atlas entries',
  )
}
