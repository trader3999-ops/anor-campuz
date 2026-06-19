"use client";

export default function Campfire() {
  return (
    <div className="campfire-wrap" aria-hidden="true">
      {/* Logs */}
      <div className="logs">
        <div className="log log-left" />
        <div className="log log-right" />
      </div>

      {/* Fire layers */}
      <div className="fire">
        <div className="flame flame-1" />
        <div className="flame flame-2" />
        <div className="flame flame-3" />
        <div className="flame flame-core" />
      </div>

      {/* Sparks */}
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className={`spark spark-${i + 1}`} />
      ))}

      {/* Glow on ground */}
      <div className="glow" />

      <style>{`
        .campfire-wrap {
          position: relative;
          width: 80px;
          height: 90px;
          margin: 0 auto;
          filter: drop-shadow(0 0 18px rgba(255,120,0,0.7));
        }

        /* LOGS */
        .logs { position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 70px; height: 14px; }
        .log {
          position: absolute;
          bottom: 0;
          width: 44px;
          height: 10px;
          background: linear-gradient(90deg, #5c3a1e, #8b5e3c, #5c3a1e);
          border-radius: 5px;
        }
        .log-left  { left: 2px;  transform: rotate(-22deg); transform-origin: right bottom; }
        .log-right { right: 2px; transform: rotate( 22deg); transform-origin: left  bottom; }

        /* FLAMES */
        .fire { position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%); width: 60px; height: 70px; }

        .flame {
          position: absolute;
          bottom: 0;
          border-radius: 50% 50% 20% 20% / 60% 60% 40% 40%;
          transform-origin: bottom center;
        }

        .flame-1 {
          width: 42px; height: 58px;
          left: 50%; transform: translateX(-50%);
          background: radial-gradient(ellipse at 50% 80%, #ff6a00, #ff3d00 60%, transparent 100%);
          animation: flicker1 1.2s ease-in-out infinite alternate;
        }
        .flame-2 {
          width: 30px; height: 50px;
          left: 50%; transform: translateX(-60%);
          background: radial-gradient(ellipse at 50% 80%, #ff9500, #ff5500 60%, transparent 100%);
          animation: flicker2 0.9s ease-in-out infinite alternate;
          opacity: 0.85;
        }
        .flame-3 {
          width: 26px; height: 44px;
          left: 50%; transform: translateX(-30%);
          background: radial-gradient(ellipse at 50% 80%, #ffb700, #ff6600 60%, transparent 100%);
          animation: flicker3 1.05s ease-in-out infinite alternate;
          opacity: 0.8;
        }
        .flame-core {
          width: 18px; height: 30px;
          left: 50%; transform: translateX(-50%);
          background: radial-gradient(ellipse at 50% 80%, #fff5c0, #ffe066 50%, #ffaa00 100%);
          animation: flicker1 0.8s ease-in-out infinite alternate;
          opacity: 0.95;
        }

        @keyframes flicker1 {
          0%   { transform: translateX(-50%) scaleX(1)   scaleY(1)    rotate(-1deg); }
          33%  { transform: translateX(-50%) scaleX(0.95) scaleY(1.05) rotate(1.5deg); }
          66%  { transform: translateX(-50%) scaleX(1.05) scaleY(0.97) rotate(-2deg); }
          100% { transform: translateX(-50%) scaleX(0.92) scaleY(1.08) rotate(1deg); }
        }
        @keyframes flicker2 {
          0%   { transform: translateX(-60%) scaleX(1)   scaleY(1)    rotate(2deg); }
          50%  { transform: translateX(-55%) scaleX(1.08) scaleY(0.95) rotate(-2deg); }
          100% { transform: translateX(-60%) scaleX(0.9)  scaleY(1.1)  rotate(1deg); }
        }
        @keyframes flicker3 {
          0%   { transform: translateX(-30%) scaleX(0.95) scaleY(1.05) rotate(-1deg); }
          50%  { transform: translateX(-35%) scaleX(1.05) scaleY(0.92) rotate(2deg); }
          100% { transform: translateX(-28%) scaleX(1)    scaleY(1.08) rotate(-2deg); }
        }

        /* SPARKS */
        .spark {
          position: absolute;
          bottom: 16px;
          left: 50%;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #ffe566;
          animation: spark-rise var(--dur, 1.4s) ease-out var(--delay, 0s) infinite;
          opacity: 0;
        }
        .spark-1  { --dur:1.3s; --delay:0.0s; --tx:-18px; }
        .spark-2  { --dur:1.6s; --delay:0.2s; --tx: 12px; }
        .spark-3  { --dur:1.1s; --delay:0.5s; --tx: -8px; }
        .spark-4  { --dur:1.8s; --delay:0.7s; --tx: 20px; }
        .spark-5  { --dur:1.4s; --delay:0.3s; --tx: -22px; }
        .spark-6  { --dur:1.0s; --delay:0.9s; --tx:  5px; }
        .spark-7  { --dur:1.7s; --delay:0.1s; --tx:-14px; }
        .spark-8  { --dur:1.2s; --delay:0.6s; --tx: 18px; }
        .spark-9  { --dur:1.5s; --delay:0.4s; --tx: -6px; }
        .spark-10 { --dur:1.3s; --delay:0.8s; --tx: 10px; }

        @keyframes spark-rise {
          0%   { opacity:0;   transform: translate(var(--tx,0), 0px)   scale(1); }
          15%  { opacity:0.9; }
          80%  { opacity:0.3; transform: translate(calc(var(--tx,0)*1.4), -55px) scale(0.4); }
          100% { opacity:0;   transform: translate(calc(var(--tx,0)*1.6), -70px) scale(0); }
        }

        /* GROUND GLOW */
        .glow {
          position: absolute;
          bottom: -6px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 14px;
          background: radial-gradient(ellipse, rgba(255,100,0,0.45) 0%, transparent 75%);
          animation: glow-pulse 1.2s ease-in-out infinite alternate;
          border-radius: 50%;
        }
        @keyframes glow-pulse {
          0%   { opacity: 0.6; transform: translateX(-50%) scaleX(1); }
          100% { opacity: 1.0; transform: translateX(-50%) scaleX(1.15); }
        }
      `}</style>
    </div>
  );
}
