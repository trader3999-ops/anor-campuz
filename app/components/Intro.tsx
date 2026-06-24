"use client";
import { useEffect, useRef, useState, useCallback } from "react";

type Phase = "idle" | "near" | "igniting" | "burning" | "done";

export default function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [mousePos, setMousePos] = useState({ x: -999, y: -999 });
  const [matchAngle, setMatchAngle] = useState(0);
  const fireRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);

  /* Track mouse */
  useEffect(() => {
    const move = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  /* Proximity check */
  useEffect(() => {
    if (doneRef.current) return;
    const el = fireRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = mousePos.x - cx;
    const dy = mousePos.y - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // angle for match tilt toward fire
    const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 135;
    setMatchAngle(angle);

    if (phase === "idle" && dist < 140) setPhase("near");
    if (phase === "near" && dist >= 140) setPhase("idle");
    if ((phase === "near" || phase === "idle") && dist < 48) {
      if (!doneRef.current) {
        doneRef.current = true;
        setPhase("igniting");
        setTimeout(() => setPhase("burning"), 600);
        setTimeout(() => setPhase("done"), 2800);
        setTimeout(() => onDone(), 3400);
      }
    }
  }, [mousePos, phase, onDone]);

  const hint =
    phase === "idle"    ? "Спичкани олов устига олиб келинг..." :
    phase === "near"    ? "Яқинроқ! Олов ёқилишига оз қолди 🔥" :
    phase === "igniting"? "Ёняпти! 🔥" :
    phase === "burning" ? "ANOR оромгоҳига хуш келибсиз! 🎉" : "";

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-opacity duration-700
        ${phase === "done" ? "opacity-0 pointer-events-none" : "opacity-100"}
      `}
      style={{ background: "#000", cursor: "none" }}
    >
      {/* ── Custom match cursor ── */}
      <div
        className="pointer-events-none fixed z-[10000]"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          transform: `translate(-4px, -60px) rotate(${matchAngle}deg)`,
          transformOrigin: "4px 60px",
          transition: "transform 0.08s ease-out",
        }}
      >
        <svg width="10" height="68" viewBox="0 0 10 68" fill="none">
          {/* Stick */}
          <rect x="3.5" y="14" width="3" height="54" rx="1.5" fill="#c8a46e" />
          {/* Match head base */}
          <ellipse cx="5" cy="13" rx="4.5" ry="5" fill="#c0392b" />
          {/* Match head tip */}
          <ellipse cx="5" cy="9" rx="3.5" ry="4"
            fill={phase === "near" || phase === "igniting" ? "#ff6a00" : "#922b21"}
          />
          {/* Flame on match when near */}
          {(phase === "near" || phase === "igniting") && (
            <>
              <ellipse cx="5" cy="5" rx="3" ry="5" fill="#ff9500" opacity="0.9" className="animate-flicker-match" />
              <ellipse cx="5" cy="3" rx="2" ry="3" fill="#ffe066" opacity="0.95" className="animate-flicker-match2" />
            </>
          )}
        </svg>
      </div>

      {/* ── Stars background ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 80 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              opacity: Math.random() * 0.7 + 0.2,
              animation: `star-twinkle ${2 + Math.random() * 4}s ${Math.random() * 3}s ease-in-out infinite alternate`,
            }}
          />
        ))}
      </div>

      {/* ── Ground glow (grows when burning) ── */}
      <div
        className="absolute rounded-full transition-all duration-700 pointer-events-none"
        style={{
          width: phase === "burning" || phase === "done" ? "600px" : "0px",
          height: phase === "burning" || phase === "done" ? "600px" : "0px",
          background: "radial-gradient(circle, rgba(255,100,0,0.18) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* ── ANOR logo (fades in when burning) ── */}
      <div
        className="absolute top-1/4 text-center transition-all duration-1000 pointer-events-none"
        style={{ opacity: phase === "burning" || phase === "done" ? 1 : 0, transform: phase === "burning" ? "translateY(0)" : "translateY(-20px)" }}
      >
        <div className="text-6xl font-black text-orange-400 drop-shadow-2xl tracking-widest">ANOR</div>
        <div className="text-orange-200 text-sm mt-1 tracking-widest">ОРОМГОҲИ</div>
      </div>

      {/* ── Unlit / Lit fire ── */}
      <div ref={fireRef} className="relative" style={{ width: 90, height: 100 }}>
        {/* Logs always visible */}
        <svg width="90" height="30" viewBox="0 0 90 30" className="absolute bottom-0" style={{ zIndex: 2 }}>
          <rect x="8"  y="10" width="50" height="12" rx="6" fill="#5c3a1e" transform="rotate(-22 8 22)" />
          <rect x="32" y="10" width="50" height="12" rx="6" fill="#7a4f2a" transform="rotate(22 82 22)" />
        </svg>

        {/* Ember glow under logs */}
        {phase !== "idle" && (
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-12 h-3 rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(255,80,0,0.7), transparent)", filter: "blur(4px)", animation: "glow-pulse 1s ease-in-out infinite alternate" }} />
        )}

        {/* Fire flames – appear on igniting */}
        {(phase === "igniting" || phase === "burning" || phase === "done") && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2" style={{ width: 70, height: 80 }}>
            <div className="flame-big flame-1b" />
            <div className="flame-big flame-2b" />
            <div className="flame-big flame-3b" />
            <div className="flame-big flame-core-b" />
            {/* sparks */}
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className={`spark-big spark-b${i + 1}`} />
            ))}
          </div>
        )}
      </div>

      {/* ── Hint text ── */}
      <p
        className="mt-10 text-sm tracking-wide transition-all duration-500 select-none"
        style={{
          color: phase === "near" ? "#ff9500" : phase === "burning" ? "#ffe066" : "#ffffff60",
          textShadow: phase === "near" ? "0 0 20px #ff6a00" : "none",
        }}
      >
        {hint}
      </p>

      {/* ── Skip button ── */}
      <button
        onClick={() => { if (!doneRef.current) { doneRef.current = true; setPhase("done"); setTimeout(onDone, 700); } }}
        className="absolute bottom-8 right-8 text-white/30 hover:text-white/60 text-xs transition-colors"
        style={{ cursor: "none" }}
      >
        Ўтказиб юбориш →
      </button>

      <style>{`
        @keyframes star-twinkle { 0%{opacity:.15} 100%{opacity:.8} }
        @keyframes glow-pulse    { 0%{opacity:.5;transform:translateX(-50%) scaleX(.9)} 100%{opacity:1;transform:translateX(-50%) scaleX(1.15)} }

        .animate-flicker-match  { animation: fm1 .5s ease-in-out infinite alternate; }
        .animate-flicker-match2 { animation: fm2 .4s ease-in-out infinite alternate; }
        @keyframes fm1 { 0%{rx:3;ry:5;opacity:.85} 100%{rx:3.5;ry:6;opacity:1} }
        @keyframes fm2 { 0%{rx:2;ry:3;opacity:.9}  100%{rx:2.5;ry:3.5;opacity:1} }

        /* BIG CAMPFIRE */
        .flame-big {
          position:absolute; bottom:0;
          border-radius:50% 50% 20% 20% / 60% 60% 40% 40%;
          transform-origin:bottom center;
        }
        .flame-1b { width:54px;height:74px; left:50%;transform:translateX(-50%);
          background:radial-gradient(ellipse at 50% 80%,#ff6a00,#ff3d00 60%,transparent);
          animation:flicker1 1.2s ease-in-out infinite alternate; }
        .flame-2b { width:38px;height:62px; left:50%;transform:translateX(-62%);
          background:radial-gradient(ellipse at 50% 80%,#ff9500,#ff5500 60%,transparent);
          animation:flicker2 .9s ease-in-out infinite alternate;opacity:.85; }
        .flame-3b { width:32px;height:54px; left:50%;transform:translateX(-28%);
          background:radial-gradient(ellipse at 50% 80%,#ffb700,#ff6600 60%,transparent);
          animation:flicker3 1.05s ease-in-out infinite alternate;opacity:.8; }
        .flame-core-b { width:22px;height:38px; left:50%;transform:translateX(-50%);
          background:radial-gradient(ellipse at 50% 80%,#fff5c0,#ffe066 50%,#ffaa00);
          animation:flicker1 .8s ease-in-out infinite alternate;opacity:.95; }

        @keyframes flicker1 {
          0%  {transform:translateX(-50%) scaleX(1)    scaleY(1)    rotate(-1deg)}
          33% {transform:translateX(-50%) scaleX(.95)  scaleY(1.05) rotate(1.5deg)}
          66% {transform:translateX(-50%) scaleX(1.05) scaleY(.97)  rotate(-2deg)}
          100%{transform:translateX(-50%) scaleX(.92)  scaleY(1.08) rotate(1deg)}
        }
        @keyframes flicker2 {
          0%  {transform:translateX(-62%) scaleX(1)    scaleY(1)   rotate(2deg)}
          50% {transform:translateX(-57%) scaleX(1.08) scaleY(.95) rotate(-2deg)}
          100%{transform:translateX(-62%) scaleX(.9)   scaleY(1.1) rotate(1deg)}
        }
        @keyframes flicker3 {
          0%  {transform:translateX(-28%) scaleX(.95) scaleY(1.05) rotate(-1deg)}
          50% {transform:translateX(-33%) scaleX(1.05) scaleY(.92) rotate(2deg)}
          100%{transform:translateX(-26%) scaleX(1)   scaleY(1.08) rotate(-2deg)}
        }

        /* SPARKS */
        .spark-big {
          position:absolute; bottom:16px; left:50%;
          width:3px; height:3px; border-radius:50%;
          background:#ffe566;
          animation:spark-rise var(--dur,1.4s) ease-out var(--delay,0s) infinite; opacity:0;
        }
        .spark-b1  {--dur:1.3s;--delay:.0s;--tx:-22px}
        .spark-b2  {--dur:1.6s;--delay:.2s;--tx:15px}
        .spark-b3  {--dur:1.1s;--delay:.5s;--tx:-10px}
        .spark-b4  {--dur:1.8s;--delay:.7s;--tx:25px}
        .spark-b5  {--dur:1.4s;--delay:.3s;--tx:-28px}
        .spark-b6  {--dur:1.0s;--delay:.9s;--tx:6px}
        .spark-b7  {--dur:1.7s;--delay:.1s;--tx:-16px}
        .spark-b8  {--dur:1.2s;--delay:.6s;--tx:22px}
        .spark-b9  {--dur:1.5s;--delay:.4s;--tx:-7px}
        .spark-b10 {--dur:1.3s;--delay:.8s;--tx:12px}
        .spark-b11 {--dur:1.9s;--delay:.15s;--tx:-30px}
        .spark-b12 {--dur:1.1s;--delay:.55s;--tx:30px}
        @keyframes spark-rise {
          0%  {opacity:0;  transform:translate(var(--tx,0),0)                       scale(1)}
          15% {opacity:.9}
          80% {opacity:.3; transform:translate(calc(var(--tx,0)*1.4),-70px)  scale(.4)}
          100%{opacity:0;  transform:translate(calc(var(--tx,0)*1.6),-90px)  scale(0)}
        }
      `}</style>
    </div>
  );
}
