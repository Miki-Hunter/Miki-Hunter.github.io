// One deterministic 30 Hz simulation shared by the browser and the Worker.
// Inputs are integer commands. A submitted score is never trusted.
globalThis.Flight = (() => {
  const hz = 30
  const gates = [
    [210, 124],
    [410, 94],
    [510, 271],
  ]
  const valid = (n, a, b) => Number.isInteger(n) && n >= a && n <= b
  function start(mode) {
    const base = { mode, tick: 0, score: 0, over: false, won: false }
    if (mode === 0) return { ...base, x: 125, y: 74, vx: 5.6, vy: 0, fuel: 280, pad: 435 }
    if (mode === 1)
      return { ...base, x: 142, y: 240, vx: 0, vy: 0, launched: false, pass: 0, trail: [], best: 1000 }
    return { ...base, rocks: [], bursts: [], combo: 0, life: 4, cool: 0, hits: 0 }
  }
  function launch(s, angle, speed) {
    s.vx = Math.cos((angle * Math.PI) / 180) * speed
    s.vy = -Math.sin((angle * Math.PI) / 180) * speed
    s.launched = true
  }
  function gravity(s) {
    const dx = 360 - s.x,
      dy = 218 - s.y,
      d = Math.hypot(dx, dy)
    const g = 1750000 / (d * d * d * hz)
    s.vx += dx * g
    s.vy += dy * g
    s.x += s.vx / hz
    s.y += s.vy / hz
    return d < 54 || s.x < 0 || s.x > 720 || s.y < 0 || s.y > 420
  }
  function step(s, key) {
    if (s.over) return
    s.tick++
    if (s.mode === 0) {
      // Four screen units per metre, positive y points down.
      const thrust = s.fuel > 0 ? key : 0
      const lateral = (thrust & 2 ? 1 : 0) - (thrust & 1 ? 1 : 0)
      if (thrust) s.fuel--
      s.vx += (lateral * 3.4) / hz
      s.vy += (1.62 - (thrust & 4 ? 5.8 : 0)) / hz
      s.x += (4 * s.vx) / hz
      s.y += (4 * s.vy) / hz
      if (s.y >= 362) {
        s.y = 362
        s.won = Math.abs(s.x - s.pad) <= 49 && Math.abs(s.vx) <= 1.5 && s.vy <= 2.5
        s.over = true
        if (s.won)
          s.score = Math.round(
            2000 + s.fuel * 6 - Math.abs(s.x - s.pad) * 8 - 160 * s.vy - 180 * Math.abs(s.vx),
          )
      }
      if (s.x < 10 || s.x > 710 || s.y < 0 || s.tick >= 1350) s.over = true
    } else if (s.mode === 1) {
      const lost = gravity(s)
      if (s.tick % 3 === 0) s.trail.push([s.x, s.y])
      const [x, y] = gates[s.pass]
      const d = Math.hypot(x - s.x, y - s.y)
      s.best = Math.min(s.best, d)
      if (d < 29) {
        s.pass++
        s.score += 1000
        s.best = 1000
        if (s.pass === gates.length) {
          s.over = s.won = true
          s.score += 1200 - s.tick
        }
      }
      if (lost || s.tick >= 1200) s.over = true
    } else {
      if (s.tick % 36 === 1 && s.tick <= 1170) {
        const i = (s.tick - 1) / 36
        s.rocks.push({
          x: 55 + ((i * 229 + 51) % 610),
          y: 4,
          vx: (((i * 53) % 100) - 50) * 0.48,
          vy: 58 + i * 2.7,
          r: 10 + (i % 5),
          spin: i,
        })
      }
      if (s.cool) s.cool--
      if (key && !s.cool) {
        s.bursts.push({ x: key[0], y: key[1], age: 0 })
        s.cool = 12
      }
      s.bursts.forEach((b) => b.age++)
      s.bursts = s.bursts.filter((b) => b.age <= 26)
      for (const r of s.rocks) {
        r.x += r.vx / hz
        r.y += r.vy / hz
        if (r.x < 14 || r.x > 706) r.vx *= -1
        if (s.bursts.some((b) => b.age >= 13 && Math.hypot(b.x - r.x, b.y - r.y) < r.r + 2 * (b.age - 12))) {
          r.dead = true
          s.hits++
          s.combo++
          s.score += 100 + Math.min(10, s.combo - 1) * 25 + Math.round((380 - r.y) / 4)
        } else if (r.y >= 380) {
          r.dead = true
          s.combo = 0
          s.life--
        }
      }
      s.rocks = s.rocks.filter((r) => !r.dead)
      if (s.life <= 0 || s.tick >= 1350) {
        s.over = true
        s.won = s.life > 0
        if (s.won) s.score += 500 * s.life
      }
    }
  }
  function replay(mode, log) {
    if (!valid(mode, 0, 2) || !Array.isArray(log) || !log.length || log.length > 150) return null
    const s = start(mode)
    if (mode === 1) {
      if (log.length !== 2 || !valid(log[0], 5, 135) || !valid(log[1], 45, 150)) return null
      launch(s, ...log)
    }
    let key = 0,
      i = 0,
      last = -1
    while (!s.over) {
      if (mode === 2) key = 0
      if (mode !== 1 && i < log.length) {
        const cmd = log[i]
        if (!Array.isArray(cmd) || cmd.length !== 2 + Number(mode === 2) || !valid(cmd[0], last + 1, 1349))
          return null
        if (cmd[0] === s.tick) {
          if (mode === 0) {
            if (!valid(cmd[1], 0, 7)) return null
            key = cmd[1]
          } else {
            if (!valid(cmd[1], 0, 720) || !valid(cmd[2], 0, 380)) return null
            key = cmd.slice(1)
          }
          last = s.tick
          i++
        }
      }
      step(s, key)
    }
    if (mode !== 1 && i !== log.length) return null
    return s.score
  }
  return { start, launch, step, replay, gates, gravity }
})()
