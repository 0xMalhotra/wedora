"use client";
import { useEffect, useRef } from 'react';

export type Look = "none" | "dust" | "snow" | "firefly" | "confetti" | "petal" | "petal-lilac" | "petal-sepia";

const LOOKS: Record<Exclude<Look, "none">, { type: "dust" | "snow" | "petal" | "firefly" | "confetti"; count: number; colors: string[] }> = {
  dust: { type: "dust", count: 26, colors: ["rgba(255, 215, 0, 0.6)", "rgba(218, 165, 32, 0.5)", "rgba(184, 134, 11, 0.5)"] },
  snow: { type: "snow", count: 45, colors: ["rgba(255, 255, 255, 0.95)", "rgba(235, 245, 255, 0.9)"] },
  firefly: { type: "firefly", count: 22, colors: ["255, 224, 120", "214, 240, 130"] },
  confetti: { type: "confetti", count: 26, colors: ["#FF4FD2", "#35DFE6", "#A56BFF"] },
  petal: { type: "petal", count: 16, colors: ["rgba(255, 182, 193, 0.6)", "rgba(219, 112, 147, 0.5)"] },
  "petal-lilac": { type: "petal", count: 16, colors: ["rgba(182, 150, 220, 0.6)", "rgba(220, 200, 240, 0.8)"] },
  "petal-sepia": { type: "petal", count: 12, colors: ["rgba(170, 125, 75, 0.45)", "rgba(200, 160, 110, 0.5)"] },
};

export default function DynamicParticles({ look }: { look: Look }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (look === "none" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const theme = LOOKS[look];

    let animationId: number;
    const particles: any[] = [];
    const count = theme.count;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize particles
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: theme.type === 'snow' ? Math.random() * 3 + 1 : theme.type === 'petal' ? Math.random() * 10 + 5 : Math.random() * 3 + 1,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 2,
        speedY: theme.type === 'snow' ? Math.random() * 1 + 0.5 : Math.random() * 0.5 + 0.2,
        speedX: (Math.random() - 0.5) * 0.5,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.02 + 0.01,
        color: theme.colors[Math.floor(Math.random() * theme.colors.length)],
        opacity: Math.random() * 0.6 + 0.2,
      });
    }

    const drawParticle = (p: any) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      if (theme.type === 'petal') {
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.6, -p.size * 0.6, p.size * 0.6, p.size * 0.3, 0, p.size * 0.5);
        ctx.bezierCurveTo(-p.size * 0.6, p.size * 0.3, -p.size * 0.6, -p.size * 0.6, 0, -p.size);
        ctx.fill();
      } else if (theme.type === "firefly") {
        // Slow breathing glow
        ctx.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(p.wobble));
        const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 4);
        glow.addColorStop(0, `rgba(${p.color}, 1)`);
        glow.addColorStop(0.25, `rgba(${p.color}, 0.5)`);
        glow.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(-p.size * 4, -p.size * 4, p.size * 8, p.size * 8);
      } else if (theme.type === "confetti") {
        ctx.fillRect(-p.size, -p.size * 2, p.size * 2, p.size * 4 * Math.abs(Math.cos(p.wobble)));
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.y += theme.type === "firefly" ? -p.speedY * 0.5 : p.speedY;
        p.x += p.speedX + Math.sin(p.wobble) * 0.3;
        p.rotation += p.rotationSpeed;
        p.wobble += p.wobbleSpeed;

        drawParticle(p);

        if (p.y < -40) p.y = canvas.height + 30;
        if (p.y > canvas.height + 30) {
          p.y = -30;
          p.x = Math.random() * canvas.width;
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [look]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[30]"
    />
  );
}
