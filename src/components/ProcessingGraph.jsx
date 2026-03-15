import { useEffect, useState } from 'react';

const dataPoints = [
  { time: '0s', load: 20 },
  { time: '20s', load: 45 },
  { time: '40s', load: 38 },
  { time: '60s', load: 62 },
  { time: '80s', load: 45 },
  { time: '100s', load: 88 },
];

function createSmoothPath(points, width, height) {
  const xStep = width / (points.length - 1);
  const coords = points.map((p, i) => ({
    x: i * xStep,
    y: height - (p.load / 100) * height,
  }));

  let d = `M ${coords[0].x},${coords[0].y}`;
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const cpx1 = prev.x + (curr.x - prev.x) * 0.4;
    const cpx2 = curr.x - (curr.x - prev.x) * 0.4;
    d += ` C ${cpx1},${prev.y} ${cpx2},${curr.y} ${curr.x},${curr.y}`;
  }
  return d;
}

export default function ProcessingGraph() {
  const [points, setPoints] = useState(dataPoints);
  const svgWidth = 340;
  const svgHeight = 80;

  useEffect(() => {
    const interval = setInterval(() => {
      setPoints(prev => prev.map(p => ({
        ...p,
        load: Math.max(10, Math.min(95, p.load + (Math.random() - 0.5) * 20))
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const path = createSmoothPath(points, svgWidth, svgHeight);

  return (
    <div className="prism-node p-8 rounded-[40px] space-y-5 bg-white shadow-xl">
      <div className="flex justify-between items-center">
        <h4 className="hud-label-light">Energy_Flow</h4>
        <span className="hud-value-light text-prism-magenta">Luxe_Optimized</span>
      </div>

      <div className="relative h-[80px]">
        <svg width="100%" height="100%" viewBox={`0 0 ${svgWidth} ${svgHeight}`} preserveAspectRatio="none">
          <path 
            d={path} 
            fill="none" 
            stroke="url(#prismGradient)" 
            strokeWidth="4" 
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="prismGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff00ff" />
              <stop offset="100%" stopColor="#00ffff" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="flex justify-between items-center text-[10px] font-black tracking-widest text-slate-400">
        <span>STABILITY: 0.999</span>
        <span className="text-slate-900 animate-pulse">PRISM_ACTIVE</span>
      </div>
    </div>
  );
}
