"use client";
import { useEffect, useRef, useState, useCallback } from "react";

type Phase = "idle" | "clicked" | "burning" | "done";

/* ── Particle types ── */
interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  life: number; maxLife: number;
  size: number;
  type: "fire" | "ember" | "smoke";
  hue: number;
}

function createParticle(cx: number, cy: number, type: Particle["type"]): Particle {
  if (type === "fire") {
    return {
      x: cx + (Math.random() - 0.5) * 28,
      y: cy,
      vx: (Math.random() - 0.5) * 1.2,
      vy: -(1.8 + Math.random() * 2.4),
      life: 1,
      maxLife: 0.6 + Math.random() * 0.6,
      size: 10 + Math.random() * 22,
      type,
      hue: 15 + Math.random() * 30,
    };
  }
  if (type === "ember") {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
    const speed = 1.5 + Math.random() * 3;
    return {
      x: cx + (Math.random() - 0.5) * 20,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      maxLife: 1.2 + Math.random() * 1.8,
      size: 1.5 + Math.random() * 2.5,
      type,
      hue: 30 + Math.random() * 20,
    };
  }
  // smoke
  return {
    x: cx + (Math.random() - 0.5) * 18,
    y: cy - 30,
    vx: (Math.random() - 0.5) * 0.6,
    vy: -(0.4 + Math.random() * 0.6),
    life: 1,
    maxLife: 2.2 + Math.random() * 1.4,
    size: 12 + Math.random() * 20,
    type,
    hue: 0,
  };
}

export default function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [mousePos, setMousePos] = useState({ x: -999, y: -999 });
  const [hint, setHint] = useState("Спичкани олиб, олов устига босинг...");
  const [hoveringFire, setHoveringFire] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const frameRef = useRef<number>(0);
  const phaseRef = useRef<Phase>("idle");
  const doneRef = useRef(false);
  const fireRef = useRef<HTMLDivElement>(null);
  const matchAngleRef = useRef(0);

  phaseRef.current = phase;

  /* ── Mouse tracking ── */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      // Check proximity to fire for hover glow
      const el = fireRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      setHoveringFire(dist < 60);

      // angle for match
      matchAngleRef.current = Math.atan2(dy, dx) * (180 / Math.PI) + 135;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  /* ── Click to ignite ── */
  const handleClick = useCallback((e: React.MouseEvent) => {
    if (doneRef.current) return;
    const el = fireRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 70) {
      doneRef.current = true;
      setPhase("clicked");
      setHint("Ёняпти... 🔥");
      setTimeout(() => {
        setPhase("burning");
        setHint("ANOR оромгоҳига хуш келибсиз! 🎉");
      }, 400);
      setTimeout(() => setPhase("done"), 2600);
      setTimeout(() => onDone(), 3200);
    } else {
      setHint("Яқинроқ! Ўтинлар устига босинг 🪵");
      setTimeout(() => setHint("Спичкани олиб, олов устига босинг..."), 1500);
    }
  }, [onDone]);

  /* ── Canvas fire renderer ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2 + 30; // fire base Y

    let lastTime = 0;
    const render = (time: number) => {
      const dt = Math.min((time - lastTime) / 16, 3);
      lastTime = time;
      const p = phaseRef.current;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spawn particles
      if (p === "clicked" || p === "burning") {
        const intensity = p === "burning" ? 1 : 0.4;
        for (let i = 0; i < Math.ceil(5 * intensity); i++)
          particlesRef.current.push(createParticle(cx, cy, "fire"));
        for (let i = 0; i < Math.ceil(2 * intensity); i++)
          particlesRef.current.push(createParticle(cx, cy, "smoke"));
        if (Math.random() < 0.18 * intensity)
          particlesRef.current.push(createParticle(cx, cy, "ember"));
      }

      // Update & draw
      particlesRef.current = particlesRef.current.filter(p => p.life > 0);

      for (const pt of particlesRef.current) {
        // Update
        const decay = dt / (pt.maxLife * 60);
        pt.life -= decay;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx += (Math.random() - 0.5) * 0.18 * dt;

        if (pt.type === "fire") {
          pt.vy -= 0.04 * dt; // accelerate upward
          pt.size += 0.3 * dt;
        }
        if (pt.type === "smoke") {
          pt.size += 0.8 * dt;
          pt.vx += (Math.random() - 0.5) * 0.05 * dt;
        }
        if (pt.type === "ember") {
          pt.vy += 0.08 * dt; // gravity
          pt.vx *= 0.99;
        }

        const a = Math.max(0, pt.life);

        // Draw
        if (pt.type === "fire") {
          // Multi-layer fire gradient
          const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.size);
          const t = 1 - pt.life; // 0=fresh, 1=old
          // inner: white-yellow, outer: orange-red-transparent
          grad.addColorStop(0,   `hsla(60,100%,98%,${a * 0.9})`);
          grad.addColorStop(0.2, `hsla(${pt.hue + 40},100%,75%,${a * 0.85})`);
          grad.addColorStop(0.5, `hsla(${pt.hue + 10},100%,55%,${a * 0.7})`);
          grad.addColorStop(0.8, `hsla(${pt.hue},100%,35%,${a * 0.4})`);
          grad.addColorStop(1,   `hsla(${pt.hue},80%,20%,0)`);
          ctx.globalCompositeOperation = "lighter";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.globalCompositeOperation = "source-over";
        }

        if (pt.type === "ember") {
          ctx.globalCompositeOperation = "lighter";
          const grd = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.size * 2.5);
          grd.addColorStop(0, `hsla(50,100%,95%,${a})`);
          grd.addColorStop(0.4, `hsla(30,100%,65%,${a * 0.8})`);
          grd.addColorStop(1, `hsla(20,100%,40%,0)`);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
          // bright core dot
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,220,${a})`;
          ctx.fill();
          ctx.globalCompositeOperation = "source-over";
        }

        if (pt.type === "smoke") {
          ctx.globalCompositeOperation = "source-over";
          const grd = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.size);
          grd.addColorStop(0, `rgba(120,120,120,${a * 0.06})`);
          grd.addColorStop(1, `rgba(80,80,80,0)`);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
        }
      }

      // Ground glow
      if (p === "clicked" || p === "burning" || p === "done") {
        const glowSize = p === "burning" || p === "done" ? 200 : 80;
        const glowGrad = ctx.createRadialGradient(cx, cy + 10, 0, cx, cy + 10, glowSize);
        glowGrad.addColorStop(0, "rgba(255,90,0,0.22)");
        glowGrad.addColorStop(0.4, "rgba(255,50,0,0.10)");
        glowGrad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.ellipse(cx, cy + 10, glowSize, glowSize * 0.35, 0, 0, Math.PI * 2);
        ctx.fillStyle = glowGrad;
        ctx.fill();
      }

      frameRef.current = requestAnimationFrame(render);
    };

    frameRef.current = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const skip = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setPhase("done");
    setTimeout(onDone, 700);
  };

  return (
    <div
      className={`fixed inset-0 z-[9999] transition-opacity duration-700 ${phase === "done" ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      style={{ background: "#050508", cursor: "none" }}
      onClick={handleClick}
    >
      {/* Fire canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 100 }).map((_, i) => (
          <div key={i} className="absolute rounded-full bg-white" style={{
            width: (Math.random() * 1.8 + 0.5) + "px",
            height: (Math.random() * 1.8 + 0.5) + "px",
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
            opacity: Math.random() * 0.6 + 0.1,
            animation: `twinkle ${2 + Math.random() * 4}s ${Math.random() * 4}s ease-in-out infinite alternate`,
          }} />
        ))}
      </div>

      {/* Logs SVG — center screen */}
      <div
        ref={fireRef}
        className="absolute pointer-events-none"
        style={{ left: "50%", top: "50%", transform: "translate(-50%, -10px)" }}
      >
        <svg width="120" height="44" viewBox="0 0 120 44">
          {/* Log left */}
          <rect x="4" y="18" width="70" height="16" rx="8" fill="#3d2010"
            style={{ filter: hoveringFire ? "brightness(1.5)" : "brightness(1)", transition: "filter 0.3s" }} />
          <rect x="4" y="18" width="70" height="8" rx="8" fill="#5c3218" />
          {/* Log right */}
          <rect x="46" y="18" width="70" height="16" rx="8" fill="#2e1a0c"
            style={{ filter: hoveringFire ? "brightness(1.5)" : "brightness(1)", transition: "filter 0.3s" }} />
          <rect x="46" y="18" width="70" height="8" rx="8" fill="#4a2815" />
          {/* Wood grain lines */}
          <line x1="20" y1="22" x2="20" y2="32" stroke="#2a1508" strokeWidth="1" opacity="0.5" />
          <line x1="35" y1="20" x2="35" y2="34" stroke="#2a1508" strokeWidth="1" opacity="0.4" />
          <line x1="70" y1="22" x2="70" y2="32" stroke="#1e1006" strokeWidth="1" opacity="0.5" />
          <line x1="88" y1="20" x2="88" y2="34" stroke="#1e1006" strokeWidth="1" opacity="0.4" />
          {/* Ember glow between logs (when hovering) */}
          {hoveringFire && (
            <ellipse cx="60" cy="34" rx="22" ry="5" fill="rgba(255,80,0,0.35)"
              style={{ filter: "blur(3px)" }} />
          )}
        </svg>

        {/* Click hint ring */}
        {!doneRef.current && (
          <div
            className="absolute rounded-full border pointer-events-none"
            style={{
              width: 90, height: 90,
              top: "50%", left: "50%",
              transform: "translate(-50%, -50%)",
              borderColor: hoveringFire ? "rgba(255,120,0,0.6)" : "rgba(255,255,255,0.1)",
              borderWidth: hoveringFire ? 2 : 1,
              boxShadow: hoveringFire ? "0 0 20px rgba(255,100,0,0.3)" : "none",
              transition: "all 0.3s",
              animation: hoveringFire ? "ring-pulse 1s ease-in-out infinite" : "none",
            }}
          />
        )}
      </div>

      {/* Custom match cursor */}
      <div
        className="pointer-events-none fixed z-[10000]"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          transform: `translate(-4px, -62px) rotate(${matchAngleRef.current}deg)`,
          transformOrigin: "4px 62px",
          transition: "transform 0.06s linear",
          willChange: "transform",
        }}
      >
        <svg width="10" height="72" viewBox="0 0 10 72" fill="none">
          <rect x="3.5" y="16" width="3" height="56" rx="1.5" fill="#d4a96a" />
          <ellipse cx="5" cy="15" rx="4.2" ry="5.5" fill="#b83232" />
          <ellipse cx="5" cy="10" rx="3.2" ry="4.5"
            fill={hoveringFire ? "#ff6a00" : "#8b2222"} style={{ transition: "fill 0.3s" }} />
          {hoveringFire && (
            <>
              <ellipse cx="5" cy="5" rx="2.8" ry="5" fill="#ff8c00" opacity="0.9" />
              <ellipse cx="5" cy="2" rx="1.8" ry="2.8" fill="#fff0a0" opacity="0.95" />
            </>
          )}
        </svg>
      </div>

      {/* ANOR logo reveal */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 text-center pointer-events-none transition-all duration-1000"
        style={{ opacity: phase === "burning" || phase === "done" ? 1 : 0, transform: `translate(-50%, ${phase === "burning" ? "0" : "-16px"})` }}>
        <div className="text-7xl font-black tracking-widest" style={{ color: "#ff9500", textShadow: "0 0 40px rgba(255,120,0,0.8), 0 0 80px rgba(255,80,0,0.4)" }}>
          ANOR
        </div>
        <div className="text-sm tracking-[0.3em] mt-1" style={{ color: "rgba(255,200,100,0.8)" }}>ОРОМГОҲИ</div>
      </div>

      {/* Hint */}
      <p className="absolute bottom-24 left-1/2 -translate-x-1/2 text-sm text-center tracking-wide pointer-events-none select-none transition-all duration-400 whitespace-nowrap"
        style={{ color: hoveringFire ? "#ff9500" : "rgba(255,255,255,0.45)", textShadow: hoveringFire ? "0 0 16px #ff6a00" : "none" }}>
        {hint}
      </p>

      {/* Skip */}
      <button onClick={e => { e.stopPropagation(); skip(); }}
        className="absolute bottom-8 right-8 text-xs transition-colors select-none"
        style={{ color: "rgba(255,255,255,0.25)", cursor: "none" }}
        onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
        onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.25)")}>
        Ўтказиб юбориш →
      </button>

      <style>{`
        @keyframes twinkle { 0%{opacity:.1} 100%{opacity:.8} }
        @keyframes ring-pulse {
          0%,100% { transform:translate(-50%,-50%) scale(1);   opacity:.6 }
          50%      { transform:translate(-50%,-50%) scale(1.15);opacity:1  }
        }
      `}</style>
    </div>
  );
}
