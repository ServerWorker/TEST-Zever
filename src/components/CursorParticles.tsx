import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  hue: number;
};

export function CursorParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const particles = useRef<Particle[]>([]);
  const mouse = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      // spawn 2-3 particles
      for (let i = 0; i < 2; i++) {
        particles.current.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4 - 0.3,
          size: Math.random() * 2.4 + 0.6,
          life: 0,
          maxLife: Math.random() * 50 + 30,
          hue: 48 + Math.random() * 8,
        });
      }
      if (particles.current.length > 220) particles.current.splice(0, particles.current.length - 220);
    };
    window.addEventListener("mousemove", onMove);

    const tick = () => {
      // smooth follow ring
      mouse.current.x += (target.current.x - mouse.current.x) * 0.18;
      mouse.current.y += (target.current.y - mouse.current.y) * 0.18;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouse.current.x - 14}px, ${mouse.current.y - 14}px, 0)`;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";
      const arr = particles.current;
      for (let i = arr.length - 1; i >= 0; i--) {
        const p = arr[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.02;
        const t = 1 - p.life / p.maxLife;
        if (t <= 0) {
          arr.splice(i, 1);
          continue;
        }
        const r = p.size * t;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 6);
        grad.addColorStop(0, `hsla(${p.hue}, 100%, 75%, ${0.9 * t})`);
        grad.addColorStop(0.4, `hsla(${p.hue}, 100%, 55%, ${0.5 * t})`);
        grad.addColorStop(1, `hsla(${p.hue}, 100%, 50%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="cursor-particle-layer pointer-events-none fixed inset-0 z-[9998]"
      />
      <div
        ref={cursorRef}
        className="cursor-particle-layer pointer-events-none fixed left-0 top-0 z-[9999] h-7 w-7 rounded-full border border-[var(--gold)] mix-blend-screen"
        style={{ boxShadow: "0 0 14px rgba(245,191,3,0.6), inset 0 0 6px rgba(245,191,3,0.3)" }}
      />
    </>
  );
}