'use client';

const CX = 50;
const CY = 50;
const RADIUS = 72; // beyond viewBox so lines go to edges
const LINE_COUNT = 200;

function getLinePoints() {
  const points: { x2: number; y2: number }[] = [];
  for (let i = 0; i < LINE_COUNT; i++) {
    const angle = (i / LINE_COUNT) * 2 * Math.PI;
    points.push({
      x2: CX + RADIUS * Math.cos(angle),
      y2: CY + RADIUS * Math.sin(angle),
    });
  }
  return points;
}

const linePoints = getLinePoints();

const stars = [
  { left: '5%', top: '8%', size: 1 }, { left: '18%', top: '22%', size: 2 }, { left: '88%', top: '12%', size: 1 },
  { left: '72%', top: '35%', size: 2 }, { left: '12%', top: '55%', size: 1 }, { left: '45%', top: '18%', size: 2 },
  { left: '92%', top: '58%', size: 1 }, { left: '35%', top: '75%', size: 2 }, { left: '65%', top: '82%', size: 1 },
  { left: '8%', top: '88%', size: 2 }, { left: '55%', top: '42%', size: 1 }, { left: '78%', top: '68%', size: 2 },
  { left: '25%', top: '38%', size: 1 }, { left: '95%', top: '42%', size: 2 }, { left: '42%', top: '92%', size: 1 },
  { left: '15%', top: '72%', size: 2 }, { left: '60%', top: '12%', size: 1 }, { left: '85%', top: '78%', size: 2 },
  { left: '3%', top: '45%', size: 1 }, { left: '48%', top: '5%', size: 2 }, { left: '98%', top: '85%', size: 1 },
  { left: '32%', top: '52%', size: 1 }, { left: '70%', top: '22%', size: 2 }, { left: '22%', top: '90%', size: 1 },
];

export default function LinesAndStarsBackground() {
  return (
    <div className="warp-bg fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-black">
      {/* Radiating warp lines from center */}
      <svg
        className="absolute inset-0 w-full h-full warp-lines-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Multiple layers offset in time = infinite streaming rays */}
        <g className="warp-rays-layer warp-rays-1">
          {linePoints.map((p, i) => (
            <line
              key={i}
              x1={CX}
              y1={CY}
              x2={p.x2}
              y2={p.y2}
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="0.15"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
        <g className="warp-rays-layer warp-rays-2">
          {linePoints.map((p, i) => (
            <line
              key={i}
              x1={CX}
              y1={CY}
              x2={p.x2}
              y2={p.y2}
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="0.15"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
        <g className="warp-rays-layer warp-rays-3">
          {linePoints.map((p, i) => (
            <line
              key={i}
              x1={CX}
              y1={CY}
              x2={p.x2}
              y2={p.y2}
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="0.12"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
      </svg>
      {/* Static star dots */}
      <div className="absolute inset-0">
        {stars.map((star, i) => (
          <div
            key={i}
            className="warp-star absolute rounded-full bg-white"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              minWidth: star.size,
              minHeight: star.size,
              animationDelay: `${(i * 0.2) % 3}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
