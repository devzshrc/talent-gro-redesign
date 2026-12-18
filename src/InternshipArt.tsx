const ink = "var(--art-ink)",
  paper = "var(--art-paper)",
  yellow = "var(--art-sun)",
  blue = "var(--art-shadow)",
  coral = "var(--art-highlight)",
  mint = "var(--art-mint)",
  lilac = "var(--art-sky)";
function Spark({ x, y }: { x: number; y: number }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      fill={yellow}
      d="M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10Z"
    />
  );
}
function Brief({
  tasks,
  frame,
  title,
}: {
  tasks: string[];
  frame: number;
  title: string;
}) {
  return (
    <>
      <g transform="rotate(-13 200 130)">
        <rect x="67" y="32" width="251" height="206" rx="10" fill={lilac} />
        <path d="M85 50h210v167H85Z" fill={paper} />
      </g>
      <g transform="rotate(3 205 135)">
        <rect x="84" y="26" width="255" height="217" rx="12" fill={ink} />
        <rect x="80" y="21" width="255" height="217" rx="12" fill={blue} />
        <path d="M95 36h225v168l-21 19H95Z" fill={paper} />
        <path d="M299 223v-19h21" fill={yellow} />
        <path d="M166 47V25h26a15 15 0 0 1 30 0h26v22Z" fill={yellow} />
        <circle cx="207" cy="24" r="5" fill={paper} />
        <text
          x="110"
          y="75"
          fontSize="16"
          fontWeight="750"
          fill={ink}
          stroke="none"
        >
          {title}
        </text>
        <path d="M110 85h193" strokeDasharray="3 5" strokeWidth="1.3" />
        {tasks.map((task, i) => (
          <g key={task} transform={`translate(111 ${100 + i * 36})`}>
            <rect
              width="17"
              height="17"
              rx="4"
              fill={frame >= 2 * i + 2 ? mint : paper}
            />
            {frame >= 2 * i + 2 && <path d="m4 8 4 5L19 1" strokeWidth="3" />}
            <text
              x="26"
              y="13"
              fontSize="13.5"
              fontWeight="560"
              fill={ink}
              stroke="none"
            >
              {task}
            </text>
          </g>
        ))}
      </g>
      <g transform="translate(6 25) scale(.83) rotate(-12 70 176)">
        <rect x="12" y="135" width="102" height="90" rx="5" fill={ink} />
        <rect x="9" y="131" width="102" height="90" rx="5" fill="#fff0a4" />
        <path d="M36 125h49l-4 15H32Z" fill="var(--art-peach)" />
        <path
          fill={coral}
          d="M24 202v-17h13v17Zm24 0v-31h13v31Zm24 0v-44h13v44Z"
        />
        <path d="M19 203h77m-71-30 36-23m-12-2 14 1-3 12" />
      </g>
      <g transform="rotate(21 354 125)">
        <path fill={yellow} d="M344 45h20v148l-10 24-10-24Z" />
        <path d="M354 67v125m-10 0h20" />
        <path d="m350 207 4 10 4-10Z" fill={ink} />
        <rect x="344" y="37" width="20" height="25" rx="6" fill={coral} />
        <path fill={paper} d="M343 56h22v12h-22Z" />
      </g>
      <Spark x={43} y={75} />
      <Spark x={376} y={196} />
      {frame >= 8 && (
        <g transform="rotate(-10 275 208)">
          <rect
            x="218"
            y="191"
            width="115"
            height="32"
            rx="5"
            fill={paper}
            stroke="var(--success-text)"
            strokeWidth="3"
          />
          <text
            x="275"
            y="213"
            fontSize="16"
            fontWeight="800"
            textAnchor="middle"
            fill="var(--success-text)"
            stroke="none"
          >
            Submitted
          </text>
        </g>
      )}
    </>
  );
}
function Search({ ready }: { ready: boolean }) {
  return (
    <>
      {[coral, paper, mint].map((color, i) => (
        <g
          key={color}
          transform={`translate(${29 + i * 49} ${i === 1 ? 19 : 32}) rotate(${(i - 1) * 12} 32 42)`}
        >
          <rect width="65" height="83" rx="7" fill={color} />
          <path d="M11 58h41M11 68h23" />
          {i === 0 ? (
            <path d="m11 38 13-18 10 12 9-8 11 14Z" fill={yellow} />
          ) : i === 1 ? (
            <path d="M14 44V31h8v13Zm15 0V22h8v22Zm15 0V12h8v32Z" fill={blue} />
          ) : (
            <circle cx="35" cy="29" r="15" fill={paper} />
          )}
        </g>
      ))}
      <g
        className="searchLens"
        style={{
          transform: ready ? "translate(0px,0px)" : "translate(-40px,12px)",
        }}
      >
        <path d="m130 79 41 39" strokeWidth="18" />
        <path d="m130 79 41 39" stroke={yellow} strokeWidth="12" />
        <circle cx="110" cy="58" r="36" fill={blue} />
        <circle cx="110" cy="58" r="29" fill="#fffdf5e6" />
        {ready ? (
          <path d="m94 59 11 11 21-26" stroke="var(--success-text)" strokeWidth="7" />
        ) : (
          <path d="M95 69V57h7v12Zm12 0V48h7v21Zm12 0V39h7v30Z" fill={blue} />
        )}
      </g>
      <Spark x={187} y={20} />
    </>
  );
}
function Skills({ tag }: { tag: number }) {
  return (
    <>
      <path
        d="M24 119h171M42 103h148M56 87h128M72 71h106"
        stroke="#d3a749"
        strokeWidth="1.2"
      />
      {[0, 1, 2].map((i) => {
        const h = [
          [27, 44, 62],
          [39, 56, 78],
          [29, 59, 84],
        ][tag]![i]!;
        return (
          <g key={i} transform={`translate(${41 + i * 47} 118)`}>
            <path d={`M0 0v-${h}h31v${h}Z`} fill={[mint, coral, blue][i]} />
            <path d={`M31 0l12-9v-${h}l-12 9Z`} fill={ink} />
            <path d={`M0 -${h}l12-9h31l-12 9Z`} fill={paper} />
          </g>
        );
      })}
      <path d="M26 73Q55 26 100 29l-11-9m11 9-10 12" strokeWidth="3" />
      <Spark x={186} y={26} />
      <Spark x={49} y={23} />
    </>
  );
}
function Mentor({ student }: { student: boolean }) {
  return (
    <>
      <g transform={student ? "translate(220 0) scale(-1 1)" : undefined}>
        <path
          d="M22 132Q23 99 50 93 12 91 29 47 25 9 61 18 99 4 102 48L91 102Z"
          fill={ink}
        />
        <path
          d="M12 139Q22 94 65 95q41 0 45 44Z"
          fill={student ? mint : yellow}
        />
        <path d="M48 78v24l18 13 12-16V83Z" fill="#eb9869" />
        <path
          d="M43 55q18-4 24-23 10 14 22 13l2 18 10 9-10 4Q89 99 68 92 46 84 43 68q-15 4-13-9 2-11 13-4Z"
          fill="#ffc398"
        />
        <circle cx="38" cy="70" r="5" fill={paper} />
        <path d="M76 82q7 4 13-2m-21-30 9-2m-3 10v3M49 101l-7 19 23-5 17 7-3-22" />
        {student ? (
          <path d="M24 45Q28 4 70 12 89 16 94 34l17 2-5 8Z" fill={blue} />
        ) : (
          <>
            <circle cx="74" cy="61" r="11" />
            <path d="m63 58-19-3" />
          </>
        )}
        <path
          d="M115 22h72q17 0 17 17v24q0 16-17 16h-48l-24 15 6-15h-6q-13 0-13-15V39q0-17 13-17Z"
          fill={paper}
        />
        <path d="M120 41h63m-63 11h41m-41 11h27" strokeWidth="3" />
        <circle cx="184" cy="72" r="17" fill={mint} />
        <path d="m176 72 6 6 11-13" strokeWidth="3" />
      </g>
    </>
  );
}
function Archive({ progress }: { progress: number }) {
  return (
    <>
      <path d="M30 118V29h57l14 14h85v75Z" fill={coral} />
      <g transform="rotate(-10 100 70)">
        <rect x="54" y="17" width="87" height="96" rx="4" fill={paper} />
        <path d="M67 33h59m-59 10h28M67 53h45" />
      </g>
      <g transform="rotate(10 145 62)">
        <rect x="111" y="16" width="67" height="83" rx="3" fill={paper} />
        <path d="M119 25h50v36h-50Z" fill={lilac} />
        <path d="m119 54 16-16 11 12 10-7 13 12v6h-50Z" fill={blue} />
      </g>
      <path d="M30 118 19 62h181l-14 56Z" fill={yellow} />
      {Array.from({ length: 6 }, (_, i) => (
        <circle
          key={i}
          cx={54 + i * 17}
          cy="90"
          r="5"
          fill={i <= progress ? ink : paper}
        />
      ))}
      <path d="m155 102-5 31 13-8 10 10 5-33Z" fill={blue} />
      <circle cx="168" cy="92" r="23" fill={mint} />
      <path d="m157 92 8 8 15-18" strokeWidth="4" />
      <Spark x={194} y={27} />
    </>
  );
}
export function InternshipArt({
  index,
  frame,
  project,
}: {
  index: number;
  frame: number;
  project: {
    tasks: string[];
    title: string;
    status: string[];
    tags: string[];
    messages: string[];
    log: string[];
  };
}) {
  const tag = Math.floor(frame / 2) % 3,
    ready = frame % 6 >= 3,
    message = Math.floor(frame / 4),
    progress = Math.floor(frame / 2);
  const labels = [
    "",
    project.status[+ready],
    project.tags[tag],
    project.messages[message],
    project.log[progress],
  ];
  return (
    <div
      className={
        index ? "sceneArt internshipDrawing" : "internshipDrawing briefDrawing"
      }
      aria-hidden="true"
    >
      <svg
        viewBox={index ? "0 0 220 140" : "0 0 400 260"}
        fill="none"
        stroke={ink}
        strokeWidth={index ? 2.3 : 2.6}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {index === 0 && (
          <Brief tasks={project.tasks} title={project.title} frame={frame} />
        )}
        {index === 1 && <Search ready={ready} />}
        {index === 2 && <Skills tag={tag} />}
        {index === 3 && <Mentor student={message === 1} />}
        {index === 4 && <Archive progress={progress} />}
      </svg>
      {index !== 0 && <span>{labels[index]}</span>}
    </div>
  );
}
