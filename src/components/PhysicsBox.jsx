import { useEffect, useRef, useState } from 'react'
import Matter from 'matter-js'

const { Engine, Bodies, Body, Composite, Mouse, MouseConstraint, Events, Query, Vector } = Matter

const WALL = 400

/**
 * A box of DOM elements driven by a matter-js world.
 * Items are real HTML (so they stay crisp and styleable); the engine only owns their positions.
 *
 * items: [{ id, label, className }]
 */
export default function PhysicsBox({ items, height = 440, controls = true, hint, className = '', round = false }) {
  const wrapRef = useRef(null)
  const elsRef = useRef([])
  const apiRef = useRef(null)
  const [zeroG, setZeroG] = useState(false)
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    const wrap = wrapRef.current
    let W = wrap.clientWidth
    let H = wrap.clientHeight
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const engine = Engine.create({ enableSleeping: false })
    engine.gravity.y = 1

    // ---- walls (top wall is added after the items have rained in) ----
    const opts = { isStatic: true, friction: 0.3, restitution: 0.4 }
    const floor = Bodies.rectangle(W / 2, H + WALL / 2, W * 4, WALL, opts)
    const left = Bodies.rectangle(-WALL / 2, H / 2, WALL, H * 6, opts)
    const right = Bodies.rectangle(W + WALL / 2, H / 2, WALL, H * 6, opts)
    const ceiling = Bodies.rectangle(W / 2, -WALL / 2, W * 4, WALL, opts)
    Composite.add(engine.world, [floor, left, right])

    // ---- bodies sized from their rendered DOM ----
    const bodies = items.map((_, i) => {
      const el = elsRef.current[i]
      const w = el.offsetWidth
      const h = el.offsetHeight
      const x = w / 2 + Math.random() * Math.max(1, W - w)
      const y = reduceMotion ? H - h - Math.random() * (H / 2) : -h - Math.random() * H * 1.2
      const shape = round
        ? Bodies.circle(x, y, Math.max(w, h) / 2, { restitution: 0.55, friction: 0.08, frictionAir: 0.012, density: 0.002 })
        : Bodies.rectangle(x, y, w, h, {
            chamfer: { radius: Math.min(h / 2, 20) },
            restitution: 0.45,
            friction: 0.1,
            frictionAir: 0.012,
            density: 0.0015,
          })
      Body.setAngle(shape, (Math.random() - 0.5) * 0.6)
      shape.plugin = { w, h, el }
      return shape
    })
    Composite.add(engine.world, bodies)

    // ---- mouse: drag & throw ----
    const mouse = Mouse.create(wrap)
    // let the page scroll normally over the sandbox
    mouse.element.removeEventListener('wheel', mouse.mousewheel)
    mouse.element.removeEventListener('mousewheel', mouse.mousewheel)
    mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel)
    const mc = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.18, damping: 0.1, render: { visible: false } },
    })
    Composite.add(engine.world, mc)

    const blast = (pos, strength = 0.06) => {
      bodies.forEach((b) => {
        const d = Vector.sub(b.position, pos)
        const dist = Math.max(Vector.magnitude(d), 30)
        if (dist > 420) return
        const f = Vector.mult(Vector.normalise(d), (strength * b.mass * (420 - dist)) / 420)
        Body.applyForce(b, b.position, f)
      })
      spawnRing(pos)
    }

    const spawnRing = (pos) => {
      const ring = document.createElement('span')
      ring.className = 'blast-ring'
      ring.style.left = pos.x + 'px'
      ring.style.top = pos.y + 'px'
      wrap.appendChild(ring)
      setTimeout(() => ring.remove(), 700)
    }

    // click on empty space = shockwave
    Events.on(mc, 'mousedown', (e) => {
      const p = e.mouse.position
      if (!Query.point(bodies, p).length) blast(p)
    })

    // ---- public controls ----
    apiRef.current = {
      setGravity: (zero, flip) => {
        engine.gravity.y = zero ? 0 : flip ? -1 : 1
        if (zero) bodies.forEach((b) => Body.setVelocity(b, { x: (Math.random() - 0.5) * 4, y: (Math.random() - 0.5) * 4 }))
      },
      shake: () => {
        bodies.forEach((b) => {
          Body.setVelocity(b, { x: (Math.random() - 0.5) * 22, y: -8 - Math.random() * 14 * (engine.gravity.y >= 0 ? 1 : -1) })
          Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.4)
        })
      },
      reset: () => {
        bodies.forEach((b) => {
          Body.setPosition(b, { x: b.plugin.w / 2 + Math.random() * Math.max(1, W - b.plugin.w), y: 40 + Math.random() * (H / 2) })
          Body.setVelocity(b, { x: 0, y: 0 })
          Body.setAngle(b, (Math.random() - 0.5) * 0.6)
        })
      },
    }

    // ---- render loop (only runs while on screen) ----
    let raf = 0
    let last = 0
    let running = false
    let ceilingAdded = false
    let startedAt = 0

    const tick = (t) => {
      if (!running) return
      const dt = last ? Math.min(t - last, 32) : 16.6
      last = t
      Engine.update(engine, dt)

      if (!ceilingAdded && t - startedAt > 2600) {
        // pull anything still above the box down before closing the lid
        bodies.forEach((b) => {
          if (b.position.y < b.plugin.h) Body.setPosition(b, { x: b.position.x, y: b.plugin.h + 10 })
        })
        Composite.add(engine.world, ceiling)
        ceilingAdded = true
      }

      draw()
      raf = requestAnimationFrame(tick)
    }

    function draw() {
      for (const b of bodies) {
        // safety net: anything that escapes gets put back
        if (b.position.y > H + 200 || b.position.x < -200 || b.position.x > W + 200 || b.position.y < -H * 3) {
          Body.setPosition(b, { x: W / 2, y: H / 3 })
          Body.setVelocity(b, { x: 0, y: 0 })
        }
        const { w, h, el } = b.plugin
        el.style.transform = `translate3d(${b.position.x - w / 2}px, ${b.position.y - h / 2}px, 0) rotate(${b.angle}rad)`
      }
    }
    draw()

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true
          last = 0
          if (!startedAt) startedAt = performance.now()
          raf = requestAnimationFrame(tick)
        } else if (!entry.isIntersecting && running) {
          running = false
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0.15 },
    )
    io.observe(wrap)

    // ---- keep walls glued to the box on resize ----
    const ro = new ResizeObserver(() => {
      W = wrap.clientWidth
      H = wrap.clientHeight
      Body.setPosition(floor, { x: W / 2, y: H + WALL / 2 })
      Body.setPosition(left, { x: -WALL / 2, y: H / 2 })
      Body.setPosition(right, { x: W + WALL / 2, y: H / 2 })
      Body.setPosition(ceiling, { x: W / 2, y: -WALL / 2 })
      bodies.forEach((b) => {
        const x = Math.min(Math.max(b.position.x, b.plugin.w / 2), W - b.plugin.w / 2)
        const y = Math.min(b.position.y, H - b.plugin.h / 2)
        if (x !== b.position.x || y !== b.position.y) Body.setPosition(b, { x, y })
      })
    })
    ro.observe(wrap)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      Mouse.clearSourceEvents(mouse)
      Events.off(mc)
      Composite.clear(engine.world, false)
      Engine.clear(engine)
      apiRef.current = null
    }
  }, [items, round])

  const toggleZeroG = () => {
    const z = !zeroG
    setZeroG(z)
    apiRef.current?.setGravity(z, flipped)
  }
  const toggleFlip = () => {
    const f = !flipped
    setFlipped(f)
    if (zeroG) setZeroG(false)
    apiRef.current?.setGravity(false, f)
  }

  return (
    <div className={`physics ${className}`}>
      <div className="physics-bar">
        <span className="physics-dots"><i /><i /><i /></span>
        <span className="physics-title">{hint}</span>
        {controls && (
          <div className="physics-controls">
            <button className={zeroG ? 'on' : ''} onClick={toggleZeroG}>Zero-g</button>
            <button className={flipped && !zeroG ? 'on' : ''} onClick={toggleFlip}>Flip</button>
            <button onClick={() => apiRef.current?.shake()}>Shake</button>
            <button onClick={() => apiRef.current?.reset()}>Reset</button>
          </div>
        )}
      </div>
      <div ref={wrapRef} className="physics-world" style={{ height }}>
        {items.map((it, i) => (
          <span key={it.id} ref={(el) => (elsRef.current[i] = el)} className={`body ${it.className || ''}`}>
            {it.label}
          </span>
        ))}
      </div>
    </div>
  )
}
