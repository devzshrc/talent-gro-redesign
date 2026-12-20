import { useId, useEffect, useRef } from "react";

const sequence = (n: number) => Array.from({ length: n }, (_, i) => i);

// Each print has its own hatch ID so multiple plates can share a page.
export function ObjectArt({
  kind,
  character = false,
}: {
  kind: number;
  character?: boolean;
}) {
  const id = useId().replaceAll(":", "");
  const objects = [
    <g>
      <path d="M30 115h60l-8-7H65V90H55v18H38Z" fill="var(--etch)" />
      <path
        d="M35 13a47 47 0 1 0 52 77M34 9l54 85"
        stroke="#ad7243"
        strokeWidth="5"
        fill="none"
      />
      <circle cx="60" cy="51" r="39" fill="#faf7ef" />
      <path
        d="M34 10l-4-7m57 88 5 8M38 110h44"
        stroke="#764422"
        strokeWidth="3"
      />
      {sequence(18).map((i) => (
        <path
          key={i}
          transform={`rotate(${i * 10 + 144} 60 51)`}
          d="M60 6v3"
          stroke="#fff0c8"
        />
      ))}

      <path
        fill="var(--signal)"
        d="M24 39q11-28 41-26L54 25l6 7-12 10-5 12-8-2-2-10ZM69 20l16 2 10 14-12 7-8-7-10 4-2-11ZM46 60l12 1 8 10-9 16-7-7 2-8-9-4ZM80 62l18-13q1 23-18 35l5-12Z"
      />
      <g stroke="#fff" opacity=".36" fill="none" transform="rotate(-25 60 51)">
        <ellipse cx="60" cy="51" rx="19" ry="39" />
        <path d="M21 51h78M26 32q33 10 68 0M26 70q33-10 68 0" />
      </g>
    </g>,
    <g transform="rotate(10 60 65)">
      <path d="M36 103V40L60 0l24 40v63Z" fill="#faf7ef" />
      <path d="M50 17 60 0l10 17Z" fill="currentColor" />
      <path d="M36 99V40l12-7 12 7 13-7 11 7v59" fill="var(--signal)" />
      <path d="M36 40l12-7v67H36" fill="#faf7ef" />
      <path d="M73 33l11 7v60H73" fill="var(--etch)" />
      <path d="M39 42v41m42-41v41M51 37v46" stroke="#fff6be" opacity=".55" />
      <path
        d="M42 76h36"
        stroke="#973e1d"
        strokeDasharray="1 3"
        strokeWidth="4"
      />
      <path d="M36 85h48v14H36" fill="var(--etch)" />
      <path d="M36 89h48m-48 5h48" stroke="white" />
      <path d="M36 99h48v9q0 6-7 6H43q-7 0-7-6" fill="#faf7ef" />
    </g>,
    <g>
      {["var(--etch)", "var(--plate)", "var(--signal)", "var(--etch)"].map(
        (color, i) => (
          <g
            key={i}
            transform={`translate(${i % 2 ? 7 : -6} ${92 - 24 * i}) rotate(${i === 3 ? -8 : 0} 60 12)`}
          >
            <rect x="14" width="92" height="23" rx="6" fill={color} />
            {i % 2 ? (
              <path d="M24 4h82q-4 7 0 15H24Q13 11 24 4" fill="#faf7ef" />
            ) : (
              <path
                d="M25 1v21m5-21v21M91 1v21m5-21v21"
                stroke="#ffc968"
                strokeWidth="2"
              />
            )}
            {i % 2 ? (
              <>
                <path
                  d="M22 16h81M22 9h81M24 12h76M26 6h75"
                  opacity=".29"
                  stroke="#7e5933"
                />
                <path
                  d="M81 10v23l5-5 5 5V10"
                  fill={i === 3 ? "var(--signal)" : "currentColor"}
                />
              </>
            ) : (
              <path
                d="M17 4h84M17 19h84M34 11h10m34 0h9"
                stroke="#ffdf96"
                opacity=".72"
              />
            )}
          </g>
        ),
      )}
    </g>,
    <g>
      <path fill="var(--etch)" d="M20 44h80v62q-40 18-80 0Z" />
      {sequence(5).map((i) => (
        <path
          key={i}
          d={`M20 ${51 + i * 12}q40 14 80 0`}
          stroke="#8ac8fa"
          strokeWidth="2"
          fill="none"
        />
      ))}
      <path fill="currentColor" d="M1 37v7l59 24 59-24v-7Z" />
      <path fill="var(--plate)" d="m1 37 59-26 59 26-59 24Z" />
      {character && (
        <g transform="matrix(1 .44 -1 .44 60 11)" stroke="none">
          {sequence(36).map((i) => (
            <rect
              key={i}
              x={(i % 6) * 9.8}
              y={Math.floor(i / 6) * 9.8}
              width="9.9"
              height="9.9"
              fill={(i + Math.floor(i / 6)) % 2 ? "#2255a5" : "#90beec"}
            />
          ))}
        </g>
      )}
      <path d="M60 37 13 49" stroke="#ffcd56" strokeWidth="3" />
      <g className="tg-tassel">
        <path d="M13 49v36" fill="none" stroke="#ffbb25" strokeWidth="3" />
        <circle cx="60" cy="36" r="5" fill="#faf7ef" />
        <path d="m13 76-7 23h14Z" fill="var(--signal)" />
        <circle cx="13" cy="78" r="4" fill="#faf7ef" />
        <path d="M12 82l-3 15m5-15 2 15" stroke="#e6820c" />
      </g>
    </g>,
    <g>
      <path d="M51 77h18v28l21 4v6H30v-6l21-4Z" fill="var(--etch)" />
      <circle className="tg-bulb" fill="var(--signal)" cx="60" cy="76" r="17" />
      <path d="M14 77Q26 8 60 8t46 69Z" fill="var(--plate)" />
      {sequence(6).map((i) => (
        <path
          key={i}
          d={`M60 9Q${28 + i * 12} 17 ${20 + i * 16} 77`}
          stroke="#ffb484"
          fill="none"
          strokeWidth="6"
        />
      ))}
      <rect x="11" y="73" width="98" height="6" rx="3" fill="var(--signal)" />
      <path d="M31 111h58M15 75h90" stroke="#ffcb77" strokeWidth="2" />
      <path d="M94 79v19" stroke="#a16a21" />
      <circle cx="94" cy="98" r="3" fill="#faf7ef" />
    </g>,
    <g>
      <rect
        x="42"
        y="24"
        width="36"
        height="35"
        rx="9"
        fill="none"
        stroke="#6d3928"
        strokeWidth="8"
      />
      <rect x="7" y="42" width="106" height="73" rx="11" fill="var(--etch)" />
      <rect x="7" y="39" width="106" height="45" rx="10" fill="var(--plate)" />
      <rect
        x="11"
        y="44"
        width="98"
        height="36"
        rx="7"
        fill="none"
        stroke="#ffd29a"
        strokeDasharray="2 2"
      />
      <path d="M42 93h36v14H42Z" fill="var(--signal)" />
      <path d="M45 96h30v8H45Z" fill="#faf7ef" />
      <path d="M26 39v76M94 39v76" stroke="#6b291c" strokeWidth="10" />
      <path d="M26 40v74M94 40v74" stroke="#ffe3ae" strokeDasharray="2 4" />
      <path
        d="M20 74h12v16H20ZM88 74h12v16H88Z"
        stroke="#ffbf4e"
        strokeWidth="3"
        fill="none"
      />
    </g>,
    <g>
      {sequence(9).map((i) => (
        <g key={i} transform={`rotate(${i * 21 - 84} 60 70)`}>
          <path
            d="M60 72Q36 36 60 5Q84 36 60 72"
            fill={["var(--etch)", "var(--plate)", "var(--foliage)"][i % 3]}
          />
          <path
            d="M60 67V13m0 23 7-9m-7 18-8-10m8 19 7-9"
            fill="none"
            stroke="#d3de89"
            opacity=".64"
          />
        </g>
      ))}
      <path d="M24 70h72l-9 45H33Z" fill="var(--etch)" />
      <path
        d="M30 92h60M33 106h54"
        stroke="#fef3ce"
        strokeWidth="10"
        strokeDasharray="8 8"
      />
      <rect x="20" y="69" width="80" height="11" fill="var(--signal)" rx="3" />
    </g>,
    <g>
      <path d="M8 45 60 12l52 33Z" fill="var(--plate)" />
      <path
        d="M12 47h96v9H12zm-4 58h104v10H8zM18 98h84v7H18Z"
        fill="var(--etch)"
      />
      {sequence(4).map((i) => (
        <path
          key={i}
          transform={`translate(${22 + i * 22} 56)`}
          d="M0 0h10v42H0Z"
          fill="#fff1d2"
        />
      ))}
      <circle cx="60" cy="32" r="7" fill="#fff2be" />
    </g>,
    <g>
      <path d="M60 73 31 114m29-41 29 41M60 80v34" strokeWidth="5" />
      <rect x="5" y="21" width="110" height="66" rx="5" fill="#f8f4da" />
      <path d="M6 20h108M6 87h108" strokeWidth="6" />
      <path
        d="M18 70 39 46 56 58 94 33m-13 0h13v13"
        stroke="var(--signal)"
        strokeWidth="4"
      />
    </g>,
    <g>
      <path
        d="M36 48Q-3 22 17 78L38 90m46-42q39-26 19 30L82 90"
        fill="none"
        strokeWidth="5"
      />
      <path
        d="M24 22h72Q91 84 66 87v15h20v12H34v-12h20V87Q29 84 24 22Z"
        fill="#eeb645"
      />
      <path d="M24 30h72M34 104h52" stroke="#fff2ad" strokeWidth="4" />
    </g>,
  ];
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className="tg-object">
      <defs>
        {character && (
          <radialGradient id={id + "glaze"} cx=".26" cy=".2" r=".85">
            <stop stopColor="white" stopOpacity=".4" />
            <stop offset=".48" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#372031" stopOpacity=".36" />
          </radialGradient>
        )}
        <pattern
          id={id}
          width="3"
          height="3"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <rect width="3" height="3" fill="#faf7ef" />
          <path d="M0 0v3" stroke="currentColor" strokeWidth=".85" />
        </pattern>
      </defs>
      {character && <g style={{filter:"brightness(.61) saturate(.85)"}}>
        {[5, 3, 1].map(d => <use key={d} href={"#" + id + "face"} x={d} y={d * .65} />)}
      </g>}
      <g
        id={id + "face"}
        className="tg-print"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        style={{ "--etch": "url(#" + id + ")" } as React.CSSProperties}
      >
        {objects[kind]}
      </g>
      {character && (
        <>
          <mask id={id + "shape"} style={{ maskType: "alpha" }}>
            <g fill="none" style={{ "--etch": "white" } as React.CSSProperties}>
              {objects[kind]}
            </g>
          </mask>
          <rect
            width="120"
            height="120"
            fill={`url(#${id}glaze)`}
            mask={`url(#${id}shape)`}
          />
        </>
      )}
      {character && (
        <g
          transform={`translate(60 ${[51, 60, 54, 83, 54, 61, 53, 33, 62, 55][kind]})`}
        >
          <g className="rooftop-eyes">
            {[-6, 6].map((x) => (
              <g key={x}>
                <ellipse cx={x} rx="4.6" ry="8.8" fill="#fffefa" />
                <ellipse
                  cx={x}
                  rx="2"
                  ry="4.6"
                  fill="#202d39"
                  className="pupil"
                />
              </g>
            ))}
          </g>
        </g>
      )}
    </svg>
  );
}

import { Horizon } from "./Horizon";
export function Campus({ org }: { org: boolean }) {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = scene.current;
    const hero = node?.closest<HTMLElement>(".tg-hero");
    const track = hero?.parentElement;
    if (!node || !hero || !track) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let last = -1;
    let previousTime = 0;
    let travel = 1;
    let pinTop = 0;
    function draw(now = performance.now()) {
      frame = 0;
      if (!track || !hero) return;
      const t = Math.max(0, Math.min(1, (pinTop - track.getBoundingClientRect().top) / travel));
      const target = reduced.matches ? 0.45 : t * (0.6 + t * (1.2 - 0.8 * t));
      // Follow wheel steps at the same rate on 60 Hz and high-refresh screens.
      const dt = Math.min(34, now - previousTime);
      previousTime = now;
      const settle = reduced.matches || !visible || last < 0 || Math.abs(target - last) < .0005;
      const depth = settle ? target : target + (last - target) * Math.exp(-dt / 48);
      if (!settle) schedule();
      if (depth === last) return;
      last = depth;
      hero.style.setProperty("--descent", depth.toFixed(4));
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    function sync() {
      window.removeEventListener("scroll", schedule);
      if (visible && !reduced.matches)
        window.addEventListener("scroll", schedule, { passive: true });
      schedule();
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      sync();
    });
    const measure = () => {
      travel = Math.max(1, track.offsetHeight - hero.clientHeight);
      pinTop = Math.min(0, window.innerHeight - hero.clientHeight + node.clientWidth * .16);
      track.style.setProperty("--pin-top", pinTop + "px");
      schedule();
    };
    const size = new ResizeObserver(measure);
    size.observe(track);
    measure();
    visibility.observe(hero);
    size.observe(hero);
    reduced.addEventListener("change", sync);
    return () => {
      visibility.disconnect();
      size.disconnect();
      reduced.removeEventListener("change", sync);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [org]);
  const cast = org ? [6, 9, 2, 7, 8, 0, 5] : [6, 1, 2, 3, 0, 4, 5];
  return (
    <div
      ref={scene}
      className="rooftop"
      key={String(org)}
      aria-hidden="true"
      onPointerLeave={e => e.currentTarget.style.removeProperty("--look")}
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const b = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--look",
          ((e.clientX - b.left) / b.width - 0.5) * 4 + "px",
        );
      }}
    >
      <Horizon org={org} />
      <div className="roof-plane">
        <div className="roof-tiles" />
        <div className="rooftop-cast">
        {cast.map((k, i) => (
          <div
            key={k}
            data-object={k}
            style={{
              "--order": i,
              "--setback": [9, 31, 15, 5, 16, 31, 9][i],
            } as React.CSSProperties}
          >
            <ObjectArt kind={k} character />
          </div>
        ))}
        </div>
      </div>
      <svg
        className="terrace"
        viewBox="0 0 1440 268"
        fill="#fbf8ef"
        stroke="#968e79"
        strokeWidth="1.15"
      >
        <defs>
          <linearGradient id="stone" x2="0" y2="1">
            <stop stopColor="#fff9eb"/><stop offset=".14" stopColor="#dac6aa"/>
            <stop offset=".22" stopColor="#fff6e2"/><stop offset="1" stopColor="#ede1ca"/>
          </linearGradient>
          <linearGradient id="glass" x2=".25" y2="1">
            <stop stopColor="#254258"/><stop offset=".52" stopColor="#71969e"/>
            <stop offset=".53" stopColor="#a4bfc0"/><stop offset="1" stopColor="#f5dfbe"/>
          </linearGradient>
          <g id="arch">
            <path d="M0 246V116a80 80 0 0 1 160 0v130" fill="#c9b99e" />
            <path d="M8 246V116a72 72 0 0 1 144 0v130M16 246V116a64 64 0 0 1 128 0v130" />
            {sequence(13).map((i) => (
              <path
                key={i}
                d="M80 36v16"
                transform={`rotate(${i * 15 - 90} 80 116)`}
              />
            ))}
            <path d="M38 236V120a42 42 0 0 1 84 0v116Z" fill="url(#glass)" />
            <path
              d="M80 78v158M38 120h84m-84 5h84m-84 43h84m-64-48v113m44-113v113M50 90l30 30 30-30"
              fill="none"
            />
            <path d="M-17 123h34v122h-34zM-23 111h46v6h-46zm4 6h38v7h-38zM-12 127v108m6-108v108m6-108v108m6-108v108m6-108v108" />
            <rect x="20" y="181" width="120" height="6" />
            {sequence(10).map((i) => (
              <path
                key={i}
                transform={`translate(${24 + 12 * i} 187)`}
                d="M0 0q9 10 0 16t0 20h8q9-10 0-20T8 0Z"
              />
            ))}
          </g>
        </defs>
        <path fill="url(#stone)" d="M0 0H1440V268H0Z" />
        <path d="M0 9H1440M0 14H1440M0 30H1440" />
        {sequence(48).map((i) => (
          <circle key={i} cx={15 + i * 30} cy="22" r="3" />
        ))}
        {sequence(10).map((i) => (
          <use key={i} href="#arch" x={i * 160 - 80} />
        ))}
        <g transform="translate(720 56)">
          <path d="M-115 25 0-38 115 25Z" />
          <circle r="43" cy="5" fill="#93704c"/><circle r="41" fill="#d9a451" />
          <circle r="36" />
          {sequence(12).map((i) => (
            <path
              key={i}
              transform={`rotate(${30 * i})`}
              d="M0-34v6"
              strokeWidth="2"
            />
          ))}
          <path d="M-16-11 0 0 20-18" fill="none" strokeWidth="3" stroke="#263949" />
        </g>
      </svg>
    </div>
  );
}
