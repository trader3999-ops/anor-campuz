"use client";
import { useEffect, useRef, useState } from "react";

export default function AnimatedCounter({
  value,
  unit,
  label,
}: {
  value: string;
  unit: string;
  label: string;
}) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const numeric = parseInt(value.replace(/\D/g, ""), 10);
    if (isNaN(numeric)) { setDisplay(value); return; }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1400;
          const steps = 40;
          const interval = duration / steps;
          let step = 0;
          const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            // ease-out
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * numeric).toString());
            if (step >= steps) { clearInterval(timer); setDisplay(numeric.toString()); }
          }, interval);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="bg-white rounded-3xl p-6 shadow-md border border-green-100 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="text-4xl font-black text-green-600 tabular-nums">
        {display}
        <span className="text-2xl text-orange-400">{unit}</span>
      </div>
      <p className="text-sm text-gray-500 mt-2 font-medium">{label}</p>
    </div>
  );
}
