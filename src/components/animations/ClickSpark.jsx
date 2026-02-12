import { useRef, useCallback } from 'react'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'

export default function ClickSpark({
  children,
  sparkCount = 8,
  sparkColor = '#2563EB',
  sparkSize = 10,
  duration = 400,
  className = ''
}) {
  const containerRef = useRef(null)
  const prefersReduced = usePrefersReducedMotion()

  const createSpark = useCallback((e) => {
    if (prefersReduced) return

    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const canvas = document.createElement('canvas')
    canvas.width = rect.width
    canvas.height = rect.height
    canvas.style.cssText = `
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 50;
    `
    container.appendChild(canvas)

    const ctx = canvas.getContext('2d')
    const sparks = []

    for (let i = 0; i < sparkCount; i++) {
      const angle = (Math.PI * 2 * i) / sparkCount
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * (2 + Math.random() * 3),
        vy: Math.sin(angle) * (2 + Math.random() * 3),
        life: 1,
        size: sparkSize * (0.5 + Math.random() * 0.5),
      })
    }

    const start = performance.now()

    function animate(time) {
      const elapsed = time - start
      const progress = Math.min(elapsed / duration, 1)

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      sparks.forEach((spark) => {
        spark.x += spark.vx
        spark.y += spark.vy
        spark.vy += 0.1 // gravity
        spark.life = 1 - progress

        ctx.beginPath()
        ctx.arc(spark.x, spark.y, spark.size * spark.life, 0, Math.PI * 2)
        ctx.fillStyle = sparkColor
        ctx.globalAlpha = spark.life
        ctx.fill()
      })

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        canvas.remove()
      }
    }

    requestAnimationFrame(animate)
  }, [sparkCount, sparkColor, sparkSize, duration, prefersReduced])

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      onClick={createSpark}
    >
      {children}
    </div>
  )
}
