"use client";
import { useEffect, useRef } from 'react';

// Different particle themes based on category
const THEMES = {
  floral: {
    colors: ['rgba(255, 182, 193, 0.6)', 'rgba(255, 105, 180, 0.4)', 'rgba(219, 112, 147, 0.5)'],
    type: 'petal'
  },
  premium: {
    colors: ['rgba(255, 215, 0, 0.6)', 'rgba(218, 165, 32, 0.4)', 'rgba(184, 134, 11, 0.5)'],
    type: 'dust'
  },
  winter: {
    colors: ['rgba(255, 255, 255, 0.8)', 'rgba(240, 248, 255, 0.6)', 'rgba(224, 255, 255, 0.5)'],
    type: 'snow'
  },
  default: {
    colors: ['rgba(255, 255, 255, 0.3)', 'rgba(200, 200, 200, 0.2)', 'rgba(255, 215, 0, 0.2)'],
    type: 'dust'
  }
};

export default function DynamicParticles({ categories }: { categories: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let theme = THEMES.default;
    if (categories?.includes("Winter")) theme = THEMES.winter;
    else if (categories?.includes("Floral") || categories?.includes("Nature")) theme = THEMES.floral;
    else if (categories?.includes("Premium") || categories?.includes("Royal")) theme = THEMES.premium;

    let animationId: number;
    const particles: any[] = [];
    const count = theme.type === 'snow' ? 50 : theme.type === 'petal' ? 20 : 40;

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
        y: Math.random() * canvas.height - canvas.height,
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
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.wobble) * 0.3;
        p.rotation += p.rotationSpeed;
        p.wobble += p.wobbleSpeed;

        drawParticle(p);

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
  }, [categories]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[99997]"
    />
  );
}
