import { useLayoutEffect, useRef } from "react";

// Trace the same bends as the center rail, then turn across the empty space
// above the finder. Reverse the right half so the stroke never breaks.
function crossing(
  width: number,
  rail: number,
  reach: number,
  top: number,
  finder: number,
  wide: boolean,
) {
  const y = top - 20;
  const edge = finder - 10;
  const r = Math.min(24, (edge - y - 34) / 2);
  const right = width - rail;
  const far = width - reach;
  const leftBends = wide
    ? `M0 110 H${reach - 44} Q${reach} 110 ${reach} 154 V${y - 44} Q${reach} ${y} ${reach - 44} ${y} H${rail + 34} Q${rail} ${y} ${rail} ${y + 34}`
    : `M${rail} 0`;
  const rightBends = wide
    ? `V${y + 34} Q${right} ${y} ${right - 34} ${y} H${far + 44} Q${far} ${y} ${far} ${y - 44} V109 Q${far} 65 ${far + 44} 65 H${width}`
    : "V0";
  return `${leftBends} V${edge - r} Q${rail} ${edge} ${rail + r} ${edge} H${right - r} Q${right} ${edge} ${right} ${edge - r} ${rightBends}`;
}

export function traceAudienceChange(root: HTMLElement, org: boolean) {
  if (root.clientWidth <= 1080) return [];
  const tracks = root.querySelectorAll<SVGPathElement>(".route-pulse");
  const style = getComputedStyle(root);
  const orange = style.getPropertyValue("--hs-core").trim();
  const blue = style.getPropertyValue("--org-core").trim();
  return Array.from(tracks, (path, i) => {
    // A broad translucent wake tapers into one short, bright leading stroke.
    const length = [20, 11, 2][i]!;
    const strength = [0.17, 0.78, 1][i]!;
    path.setAttribute("stroke-dasharray", length + " 200");
    return path.animate(
      [
        { strokeDashoffset: String(length), stroke: orange, opacity: 0 },
        { offset: 0.12, stroke: orange, opacity: strength },
        { offset: 0.33, stroke: orange, opacity: strength },
        { offset: 0.5, stroke: "#a184fa", opacity: strength },
        { offset: 0.67, stroke: blue, opacity: strength },
        { offset: 0.88, stroke: blue, opacity: strength },
        { strokeDashoffset: "-100", stroke: blue, opacity: 0 },
      ],
      {
        duration: 620,
        delay: (2 - i) * 24,
        direction: org ? "normal" : "reverse",
        easing: "cubic-bezier(.32,0,.68,1)",
      },
    );
  });
}

const colors = ["#a184fa", "#63dfb0", "#ffcb39", "#f677cd", "#ff7634"];

export function RouteLines({ footer = false }: { footer?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const node = ref.current!;
    const host = node.parentElement!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let active = false;

    const draw = () => {
      frame = 0;
      if (!active) return;
      const rect = host.getBoundingClientRect();
      const end = reduce.matches
        ? rect.height + 160
        : Math.min(
            rect.height + 160,
            Math.max(0, innerHeight * 0.86 - rect.top),
          );
      const fade = reduce.matches
        ? "none"
        : `linear-gradient(to bottom, #000 0px, #000 ${Math.max(0, end - 140)}px, transparent ${end}px)`;
      for (const svg of node.querySelectorAll<SVGSVGElement>(".route-side")) {
        const lit = svg.querySelector<SVGGElement>(".route-lit")!;
        lit.style.maskImage = fade;
        lit.style.webkitMaskImage = fade;
      }
    };
    const request = () => {
      if (active && !frame) frame = requestAnimationFrame(draw);
    };
    const layout = () => {
      const w = host.clientWidth;
      const h = host.offsetHeight;
      active = w > 1080;
      if (!active) return;
      const margin = Math.max(w * 0.04, (w - 1140) / 2);
      const rail = Math.min(margin * 0.48, 88);
      const gap = Math.min(6, margin * 0.12);
      const wide = w >= 1080;
      const reach = wide ? Math.min((w - 610) / 2, rail + 235) : rail;
      // Keep the return bend above the portraits, including their hover lift.
      const portraits = host.querySelector(".finder-friends");
      const top = portraits
        ? portraits.getBoundingClientRect().top -
          host.getBoundingClientRect().top -
          6
        : (host.querySelector(".wl-hero-stage")?.getBoundingClientRect()
            .height ?? 0);
      node
        .querySelectorAll<SVGSVGElement>(".route-side")
        .forEach((svg, side) => {
          svg.setAttribute("width", String(reach + 40));
          svg.setAttribute("height", String(h));
          const start = side ? 65 : 110;
          svg.querySelectorAll("path").forEach((path, index) => {
            const i = (index % colors.length) - 2;
            const x = rail + i * gap;
            const y = top - 20 + i * gap;
            const a = reach + i * gap;
            const r = 44 + i * gap;
            let d = "M" + x + " 0 V" + h;
            if (footer) {
              const bend = Math.max(72, rail + 20) + i * gap;
              d =
                "M" +
                x +
                " 0 V" +
                (bend - x) +
                " Q" +
                x +
                " " +
                bend +
                " 0 " +
                bend;
            } else if (wide) {
              d = `M0 ${start - i * gap} H${a - r} Q${a} ${start - i * gap} ${a} ${start + 44} V${y - r} Q${a} ${y} ${a - r} ${y} H${x + 34} Q${x} ${y} ${x} ${y + 34} V${h}`;
            }
            path.setAttribute("d", d);
            path.setAttribute("stroke-width", String(gap * 0.84));
          });
        });
      const bridge = node.querySelector<SVGSVGElement>(".route-crossing");
      const finder = host.querySelector(".wl-app-window");
      if (bridge && finder) {
        const edge =
          finder.getBoundingClientRect().top - host.getBoundingClientRect().top;
        bridge.setAttribute("width", String(w));
        bridge.setAttribute("height", String(edge));
        const d = crossing(w, rail, reach, top, edge, wide);
        bridge
          .querySelectorAll("path")
          .forEach((path) => path.setAttribute("d", d));
      }
      draw();
    };
    const observer = new ResizeObserver(layout);
    observer.observe(host);
    const stage = host.querySelector(".wl-hero-stage");
    if (stage) observer.observe(stage);
    layout();
    window.addEventListener("scroll", request, { passive: true });
    reduce.addEventListener("change", draw);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      reduce.removeEventListener("change", draw);
    };
  }, [footer]);
  const lines = colors.map((c) => <path key={c} stroke={c} />);
  return (
    <div className="route-lines" ref={ref} aria-hidden="true">
      {[0, 1].map((i) => (
        <svg key={i} className="route-side" fill="none">
          <g opacity=".2">{lines}</g>
          <g className="route-lit" opacity=".82">
            {lines}
          </g>
          <g className="route-flow" stroke="white" strokeLinecap="round">
            {colors.map((color) => (
              <path key={color} />
            ))}
          </g>
        </svg>
      ))}
      {!footer && (
        <svg className="route-crossing" fill="none" strokeLinecap="round">
          {[9, 4, 2].map((width) => (
            <path
              key={width}
              className="route-pulse"
              pathLength="100"
              strokeWidth={width}
              opacity="0"
            />
          ))}
        </svg>
      )}
    </div>
  );
}
