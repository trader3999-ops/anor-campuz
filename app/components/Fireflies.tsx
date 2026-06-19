"use client";
import { useEffect, useRef } from "react";

export default function Fireflies({ count = 22 }: { count?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.innerHTML = "";

    for (let i = 0; i < count; i++) {
      const fly = document.createElement("div");
      const size = 3 + Math.random() * 4;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const dur = 4 + Math.random() * 8;
      const delay = Math.random() * 6;
      const drift = 30 + Math.random() * 60;
      const hue = 50 + Math.random() * 40; // yellow-green

      fly.style.cssText = `
        position:absolute;
        left:${x}%;
        top:${y}%;
        width:${size}px;
        height:${size}px;
        border-radius:50%;
        background:hsl(${hue},100%,70%);
        box-shadow:0 0 ${size * 2}px ${size}px hsl(${hue},100%,65%);
        animation: ff-float ${dur}s ${delay}s ease-in-out infinite alternate,
                   ff-blink ${1.5 + Math.random() * 2}s ${delay}s ease-in-out infinite;
        --drift:${drift}px;
        pointer-events:none;
      `;
      el.appendChild(fly);
    }
  }, [count]);

  return (
    <>
      <div
        ref={containerRef}
        className="absolute inset-0 overflow-hidden pointer-events-none z-10"
        aria-hidden="true"
      />
      <style>{`
        @keyframes ff-float {
          0%   { transform: translate(0, 0); }
          25%  { transform: translate(calc(var(--drift) * 0.6), calc(var(--drift) * -0.4)); }
          50%  { transform: translate(calc(var(--drift) * -0.3), calc(var(--drift) * 0.5)); }
          75%  { transform: translate(calc(var(--drift) * 0.8), calc(var(--drift) * 0.2)); }
          100% { transform: translate(calc(var(--drift) * -0.5), calc(var(--drift) * -0.6)); }
        }
        @keyframes ff-blink {
          0%,100% { opacity: 0.1; }
          40%,60% { opacity: 0.95; }
        }
      `}</style>
    </>
  );
}
