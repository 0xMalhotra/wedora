"use client";
import { useEffect, useRef } from 'react'

const PETAL_COLORS = [
  'rgba(180, 40, 60, 0.4)',
  'rgba(200, 60, 80, 0.3)',
  'rgba(201, 168, 76, 0.25)',
  'rgba(160, 30, 50, 0.35)',
  'rgba(220, 120, 140, 0.2)',
]

export default function FloatingPetals() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId
    const petals = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Create petals
    for (let i = 0; i < 15; i++) {
      petals.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        size: Math.random() * 12 + 6,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 2,
        speedY: Math.random() * 0.5 + 0.2,
        speedX: (Math.random() - 0.5) * 0.5,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.02 + 0.01,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        opacity: Math.random() * 0.6 + 0.2,
      })
    }

    const drawPetal = (petal) => {
      ctx.save()
      ctx.translate(petal.x, petal.y)
      ctx.rotate((petal.rotation * Math.PI) / 180)
      ctx.globalAlpha = petal.opacity

      // Draw lotus petal shape
      ctx.beginPath()
      ctx.moveTo(0, -petal.size)
      ctx.bezierCurveTo(
        petal.size * 0.6, -petal.size * 0.6,
        petal.size * 0.6, petal.size * 0.3,
        0, petal.size * 0.5
      )
      ctx.bezierCurveTo(
        -petal.size * 0.6, petal.size * 0.3,
        -petal.size * 0.6, -petal.size * 0.6,
        0, -petal.size
      )
      ctx.fillStyle = petal.color
      ctx.fill()

      // Center vein
      ctx.beginPath()
      ctx.moveTo(0, -petal.size * 0.8)
      ctx.lineTo(0, petal.size * 0.3)
      ctx.strokeStyle = `rgba(201, 168, 76, ${petal.opacity * 0.3})`
      ctx.lineWidth = 0.5
      ctx.stroke()

      ctx.restore()
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      petals.forEach((p) => {
        p.y += p.speedY
        p.x += p.speedX + Math.sin(p.wobble) * 0.3
        p.rotation += p.rotationSpeed
        p.wobble += p.wobbleSpeed

        drawPetal(p)

        // Reset when off screen
        if (p.y > canvas.height + 30) {
          p.y = -30
          p.x = Math.random() * canvas.width
        }
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[2]"
    />
  )
}

