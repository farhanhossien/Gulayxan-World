'use client';

import { useEffect, useRef } from 'react';

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let stars: Array<{
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
      direction: number;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const initStars = () => {
      stars = [];
      const numStars = Math.min(80, Math.floor((canvas.width * canvas.height) / 18000));
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.5,
          speed: Math.random() * 0.05 + 0.01,
          opacity: Math.random() * 0.7 + 0.3,
          direction: Math.random() > 0.5 ? 1 : -1
        });
      }
    };

    const drawStars = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#ffffff';

      stars.forEach((star) => {
        // Draw star
        ctx.beginPath();
        ctx.globalAlpha = star.opacity;
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Animate star (gentle drifting + twinkling)
        star.y -= star.speed;
        star.opacity += 0.01 * star.direction;

        if (star.opacity >= 1) {
          star.opacity = 1;
          star.direction = -1;
        } else if (star.opacity <= 0.1) {
          star.opacity = 0.1;
          star.direction = 1;
        }

        // Loop stars that drift off-screen
        if (star.y < -5) {
          star.y = canvas.height + 5;
          star.x = Math.random() * canvas.width;
        }
      });

      animationId = requestAnimationFrame(drawStars);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    drawStars();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full bg-[#0a0a1a] overflow-hidden pointer-events-none z-[-2]">
      {/* Deep space color gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-[#120926] to-[#1a0a2e] opacity-100" />

      {/* Floating Aurora Beams (CSS animated) */}
      <div className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vh] bg-radial-gradient from-aurora-purple/15 to-transparent rounded-full filter blur-[100px] animate-[pulse_10s_infinite_alternate]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vh] bg-radial-gradient from-swiss-blue/15 to-transparent rounded-full filter blur-[120px] animate-[pulse_12s_infinite_alternate-reverse]" />
      
      {/* Starfield Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
}
