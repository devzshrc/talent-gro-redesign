import { useEffect, useRef, useState } from "react";

// Each bird keeps its place in a loose formation as the two currents cross.
const birds = Array.from({length: 510}, (_, i) => ({
  start: (i * .618034) % 1,
  spread: Math.sin(i * 37) + Math.sin(i * 21),
  speed: .022 + .002 * (i % 6),
  size: 2 + i % 4,
}));

function drawFlight(ctx: CanvasRenderingContext2D, layer: number, time: number) {
  const phase = layer * 2.4 + .36 * Math.sin(time * .65 + layer);
  ctx.beginPath();
  for (let i = 0; i < (layer ? 335 : 510); i++) {
    const bird = birds[i]!;
    const t = (bird.start + time * bird.speed) % 1;
    const wave = 6 * t + phase;
    const bend = Math.cos(wave);
    const x = t * 480 - 12;
    const y = 72 + t * 102 + 27 * Math.sin(wave)
      + bird.spread * (18 + 12 * bend) + 4 * Math.sin(time * 1.3 + i);
    const tilt = bird.size * (.25 + .45 * bend);
    const wing = 2.2 + Math.sin(i + time * 4);
    ctx.moveTo(x, y - wing);
    ctx.lineTo(x + bird.size, y + tilt);
    ctx.lineTo(x, y + wing);
    ctx.lineTo(x + bird.size * .4, y + tilt * .4);
    ctx.closePath();
  }
  ctx.fill();
}

function Flock({side, index, running}: {side: string; index: number; running: boolean}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    let frame = 0;
    let last = performance.now();
    function paint(context: CanvasRenderingContext2D) {
      context.clearRect(0, 0, 460, 230);
      context.fillStyle = "#2856d9";
      drawFlight(context, index, elapsed.current);
      context.fillStyle = "rgba(112,153,255,.65)";
      drawFlight(context, 1 - index, elapsed.current);
    }
    // A paused flock keeps its last frame, including the initial static view.
    if (elapsed.current === 0) paint(ctx);
    if (!running) return;
    const interval = 1000 / 30;
    let nextPaint = last + interval;
    const tick = (now: number) => {
      // Carry fractional frames forward on high-refresh displays.
      if (now >= nextPaint - 0.5) {
        elapsed.current += Math.min(now - last, 64) / 1000;
        nextPaint = (now - nextPaint >= interval ? now : nextPaint) + interval;
        last = now;
        paint(ctx);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [index, running]);
  return <canvas className={side} ref={ref} width="920" height="460" />;
}

export function HeroHorizon({ org }: { org: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => setRunning(visible && !document.hidden && !reduced.matches);
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      update();
    });
    observer.observe(node);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return <div ref={ref} className="hero-horizon" data-running={running} aria-hidden="true">
    {["west", "east"].map((side, index) => org ?
      <Flock key={side} side={side} index={index} running={running} /> :
      <svg key={side} className={side} viewBox="0 0 460 230" preserveAspectRatio="none">
          <defs>
            <pattern id={`dots-${side}`} width="5" height="5" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.35" fill="#fffdf6"/>
            </pattern>
          </defs>
          {index === 1 && <g fill="#dfefef" transform="translate(14 11)">
            <path d="M12 34q2-12 16-11c8-22 39-20 46 0q17-5 24 11Z" />
            <rect x="54" y="38" width="54" height="3" rx="1.5"/>
          </g>}
          <path className="far-hill" fill="#beded9" d="M-25 85Q48 74 140 121T305 144Q377 130 485 151V230H-25Z"/>
          <path fill={index ? "#84b79a" : "#ffc66b"} d="M0 127Q95 93 217 150T460 164V230H0Z"/>
          <path fill={index ? "#428d76" : "#f49a62"} d="M0 142Q110 145 225 181T460 198V230H0Z"/>
          {index === 1 && ([[37,120,1],[68,116,.72],[131,121,.92],[153,128,.54]] as const).map(([x,y,s]) =>
            <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
              <g className="tree" style={{animationDelay: `-${x / 34}s`}}>
                <path stroke="#326858" strokeWidth="3" d="M0 1v-18"/>
                <ellipse cy="-26" rx="10" ry="19" fill="#397962"/>
              </g>
            </g>
          )}
          <rect width="460" height="230" fill={`url(#dots-${side})`}/>
          {index === 0 && <g className="swallows" stroke="#627e80" strokeWidth="2.5" strokeLinecap="round" fill="none">
            <path d="M41 56q6 0 9 5 2-6 9-8"/>
            <path d="M72 42q8 0 12 7 3-7 12-9"/>
            <path d="M101 64q5-1 9 4 2-5 8-7"/>
          </g>}
      </svg>
    )}
  </div>;
}
