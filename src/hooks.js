import { useEffect, useRef, useState } from 'react'

/** Tweens a number up to `to` with an ease-out once it scrolls into view. */
export function useCountUp(to, duration = 900) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(to)
      return
    }
    let raf = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const step = (t) => {
          const k = Math.min((t - start) / duration, 1)
          const eased = 1 - Math.pow(1 - k, 4)
          setVal(Math.round(to * eased))
          if (k < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, duration])
  return [ref, val]
}
