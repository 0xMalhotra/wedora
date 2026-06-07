"use client";
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function AmbientBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Create floating particles (diya lights / golden dust)
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.3 - 0.1,
        opacity: Math.random() * 0.4 + 0.1,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        color: Math.random() > 0.3 ? '201, 168, 76' : '232, 212, 139',
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.speedX
        p.y += p.speedY
        p.pulse += p.pulseSpeed

        const currentOpacity = p.opacity * (0.5 + 0.5 * Math.sin(p.pulse))

        // Glow effect
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 6)
        gradient.addColorStop(0, `rgba(${p.color}, ${currentOpacity})`)
        gradient.addColorStop(1, `rgba(${p.color}, 0)`)

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 6, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Core
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color}, ${currentOpacity * 2})`
        ctx.fill()

        // Wrap around
        if (p.x < -20) p.x = canvas.width + 20
        if (p.x > canvas.width + 20) p.x = -20
        if (p.y < -20) p.y = canvas.height + 20
        if (p.y > canvas.height + 20) p.y = -20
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
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#120307]">
      {/* Base velvet texture from generated image */}
      <div 
        className="absolute inset-0 opacity-40 mix-blend-overlay"
        style={{ 
          backgroundImage: `url('/backdrop.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      {/* Noise texture overlay */}
      <div className="absolute inset-0 velvet-texture" />
      
      {/* Animated canvas particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[1]"
        style={{ opacity: 0.8 }}
      />
      
      {/* Deep vignette and ambient glow */}
      <div className="absolute inset-0 cinematic-vignette z-[2]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#120307] via-transparent to-transparent z-[2]" />
    </div>
  )
}

