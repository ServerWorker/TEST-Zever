import { useRef, type ReactNode } from "react";

export function Tilt3D({ children, className = "", max = 14 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const ry = (px - 0.5) * max * 2;
    const rx = -(py - 0.5) * max * 2;
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.04,1.04,1.04)`;
    const glow = el.querySelector<HTMLDivElement>("[data-glow]");
    if (glow) {
      glow.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,215,0,0.35), transparent 60%)`;
    }
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)";
    const glow = el.querySelector<HTMLDivElement>("[data-glow]");
    if (glow) glow.style.background = "transparent";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`card-3d ${className}`}
    >
      {children}
    </div>
  );
}