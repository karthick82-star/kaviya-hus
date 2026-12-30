import { useEffect, useRef } from 'react';

/**
 * Lightweight GPU-friendly canvas particle layer for golden sparkles,
 * soft glowing dust motes, and subtle floating hearts.
 * Respects prefers-reduced-motion automatically.
 */
const DEFAULT_PALETTE = ['#D8B477', '#F2CAD3', '#FFF9F5'];

export default function ParticleCanvas({
  count = 42,
  mode = 'sparkles', // 'sparkles' | 'hearts' | 'mixed'
  palette = DEFAULT_PALETTE,
  className = '',
  active = true,
  driftSpeed = 1,
}) {
  const canvasRef = useRef(null);
  const paletteKey = palette.join(',');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    const activePalette = paletteKey.split(',');

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let width = 0;
    let height = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const createParticle = (startRandomY = true) => {
      const isHeart =
        mode === 'hearts' || (mode === 'mixed' && Math.random() < 0.28);
      return {
        x: Math.random() * width,
        y: startRandomY ? Math.random() * height : height + Math.random() * 40,
        size: isHeart ? 5 + Math.random() * 7 : 1.1 + Math.random() * 2.6,
        vx: (Math.random() - 0.5) * 0.32 * driftSpeed,
        vy: -(0.18 + Math.random() * 0.42) * driftSpeed,
        alpha: 0.2 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.012 + Math.random() * 0.025,
        color: activePalette[Math.floor(Math.random() * activePalette.length)],
        isHeart,
        sparkleStar: !isHeart && Math.random() < 0.34,
      };
    };

    const particles = Array.from({ length: count }, () => createParticle(true));

    const drawHeart = (x, y, size) => {
      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(x, y + topCurveHeight);
      ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
      ctx.bezierCurveTo(
        x - size / 2,
        y + (size + topCurveHeight) / 2,
        x,
        y + (size + topCurveHeight) / 1.45,
        x,
        y + size,
      );
      ctx.bezierCurveTo(
        x,
        y + (size + topCurveHeight) / 1.45,
        x + size / 2,
        y + (size + topCurveHeight) / 2,
        x + size / 2,
        y + topCurveHeight,
      );
      ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
      ctx.closePath();
      ctx.fill();
    };

    const drawSparkle = (x, y, radius) => {
      ctx.beginPath();
      const inner = radius * 0.28;
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? radius * 1.9 : inner;
        const a = (i * Math.PI) / 4;
        const px = x + Math.cos(a) * r;
        const py = y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(p.phase * 0.7) * 0.14;
        p.y += p.vy;
        p.phase += p.twinkleSpeed;

        if (p.y < -30 || p.x < -30 || p.x > width + 30) {
          particles[i] = createParticle(false);
          continue;
        }

        const twinkle = 0.45 + 0.55 * Math.sin(p.phase);
        const currentAlpha = Math.max(0.05, p.alpha * twinkle);

        ctx.save();
        ctx.globalAlpha = currentAlpha;
        ctx.fillStyle = p.color;

        if (p.isHeart) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          drawHeart(p.x, p.y, p.size);
        } else if (p.sparkleStar) {
          ctx.shadowBlur = 12;
          ctx.shadowColor = p.color;
          drawSparkle(p.x, p.y, p.size);
        } else {
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [count, mode, paletteKey, active, driftSpeed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
