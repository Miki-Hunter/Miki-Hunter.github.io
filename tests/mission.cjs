const assert = require('node:assert/strict')
require('../js/mission.js')
const { start, step, replay } = globalThis.Flight

// Brake after free fall and cancel lateral motion over the pad.
assert.equal(
  replay(0, [
    [0, 2],
    [26, 0],
    [240, 5],
    [314, 4],
    [331, 0],
  ]),
  2850,
)
assert.equal(replay(0, [[0, 0]]), 0)
assert.equal(replay(1, [60, 97]), 4093)
assert.equal(replay(1, [60, NaN]), null)
assert.equal(replay(2, [[0, 721, 201]]), null)
assert.equal(replay(0, Array(151).fill([0, 1])), null)

// Aim slightly ahead of the oldest inbound rock. Check browser and Worker agree.
const s = start(2),
  log = []
while (!s.over) {
  let cmd = 0
  const r = s.rocks[0]
  if (!s.cool && r?.y > 52) {
    cmd = [Math.round(r.x + 0.6 * r.vx), Math.round(r.y + 0.6 * r.vy)]
    log.push([s.tick, ...cmd])
  }
  step(s, cmd)
}
assert(s.won)
assert.equal(s.hits, 33)
assert.equal(replay(2, log), s.score)
console.log('PASS: three playable missions, input limits and deterministic score replay')
