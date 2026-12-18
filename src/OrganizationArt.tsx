import { ServiceIllustration, type ScenePath } from "./SolutionScenes";
const ink = "var(--art-ink)",
  paper = "var(--art-paper)",
  yellow = "var(--art-sun)",
  blue = "var(--art-shadow)",
  coral = "var(--art-highlight)",
  mint = "var(--art-mint)",
  lilac = "var(--art-sky)",
  peach = "#ffb78b";
function Glint({ x, y }: { x: number; y: number }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M0-12Q1-1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12Z"
      fill={yellow}
    />
  );
}
function Profile({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="24" fill={color} />
      <path d="M-18 16q18-26 36 0-18 17-36 0Z" fill={paper} />
      <circle cy="-5" r="10" fill={peach} />
      <path
        d={
          color === mint || color === yellow
            ? "M-11-3q-7-6 0-10-1-8 8-6 6-6 11 1 10 1 3 15L6-9l-5 3-5-3Z"
            : color === lilac
              ? "M-11 2q-6-20 10-20 16 0 12 21L5-7Q0-3-5-9Z"
              : "M-10-5q-2-13 10-12 11-1 11 11L1-9l-4 4Z"
        }
        fill={ink}
      />
      <path d="M-4-3v1m8-1v1m-6 4q2 2 4 0" strokeWidth="1.4" />
    </g>
  );
}
export const initiativePaths = [
  "/schools", "/colleges", "/universities", "/leadership-training",
  "/staff-upskilling", "/staff-assessments", "/corporates", "/government-teachers",
  "/contract-workforce", "/government-skilling", "/contact-us"
] as const satisfies readonly ScenePath[];

export function InitiativeDrawing({ index }: { index: number }) {
  return (
    <div className="routeArt" aria-hidden="true">
      <ServiceIllustration href={initiativePaths[index]!} />
    </div>
  );
}

function Shortlist({
  frame,
  title,
  tasks,
}: {
  frame: number;
  title: string;
  tasks: string[];
}) {
  return (
    <>
      <path d="M33 216V40q0-9 9-9h96l21 18h177q9 0 9 9v158Z" fill={yellow} />
      <rect
        x="57"
        y="34"
        width="279"
        height="196"
        rx="8"
        fill={ink}
        transform="rotate(-6 196 132)"
      />
      <rect x="61" y="26" width="279" height="196" rx="8" fill={paper} />
      <text
        x="80"
        y="58"
        fontWeight="750"
        fontSize="20"
        fill={ink}
        stroke="none"
      >
        {title}
      </text>
      <path d="M78 71h241" strokeDasharray="5 5" />
      {tasks.map((task, i) => (
        <g key={task} transform={`translate(81 ${86 + i * 35})`}>
          <circle
            cx="9"
            cy="9"
            r="10"
            fill={frame >= 2 * i + 2 ? mint : paper}
          />
          {frame >= 2 * i + 2 && <path d="m4 9 4 5 12-13" />}
          <text
            x="29"
            y="14"
            fontSize="14"
            fontWeight="550"
            stroke="none"
            fill={ink}
          >
            {task}
          </text>
        </g>
      ))}
      <path d="M33 231 17 186h338l-10 45Z" fill={blue} />
      <path d="M53 207h60" stroke={paper} strokeWidth="6" />
      <g transform="rotate(12 329 151)">
        <rect x="290" y="94" width="85" height="115" rx="7" fill={lilac} />
        <Profile x={332} y={134} color={yellow} />
        <path d="M306 175h51m-42 12h34" />
      </g>
      {frame >= 8 && (
        <g transform="rotate(-6 243 207)">
          <rect x="189" y="188" width="108" height="36" rx="6" fill={mint} />
          <text
            x="243"
            y="212"
            fontSize="18"
            textAnchor="middle"
            stroke="none"
            fontWeight="750"
            fill={ink}
          >
            Shared
          </text>
        </g>
      )}
      <Glint x={361} y={47} />
      <Glint x={29} y={117} />
    </>
  );
}
function Match({ ready }: { ready: boolean }) {
  return (
    <>
      {[coral, yellow, lilac].map((color, i) => (
        <g
          key={color}
          transform={`translate(${44 + i * 66} ${ready && i === 1 ? 44 : 64})`}
        >
          <rect x="-30" y="-32" width="60" height="84" rx="7" fill={paper} />
          <Profile x={0} y={0} color={color} />
          <path d="M-16 34h32m-24 8H8" />
        </g>
      ))}
      {ready && (
        <>
          <circle cx="110" cy="107" r="18" fill={mint} />
          <path d="m101 107 7 7 12-15" strokeWidth="3" />
        </>
      )}
    </>
  );
}
function Task({ tag }: { tag: number }) {
  return (
    <>
      <rect x="34" y="18" width="152" height="95" rx="8" fill={ink} />
      <rect x="41" y="25" width="138" height="80" fill={paper} />
      <path d="M34 111h152l16 14H18Z" fill={lilac} />
      {tag === 0 ? (
        <>
          <path fill={mint} d="M54 36h112v18H54Z" />
          <path d="M54 54v40h112V54M90 36v58m40-58v58M54 74h112" />
          <path d="M93 58h33v12H93Z" fill={yellow} />
        </>
      ) : tag === 1 ? (
        <>
          <circle cx="91" cy="65" r="28" fill={blue} />
          <path d="M91 65V37a28 28 0 0 1 28 28Z" fill={coral} />
          <path d="M130 52h27m-27 12h19m-19 12h24" />
        </>
      ) : (
        <>
          <path d="M66 37h88v45h-45L91 95V82H66Z" fill={mint} />
          <path d="M83 53h51M83 65h31" />
        </>
      )}
      <Glint x={195} y={29} />
    </>
  );
}
function Messages({ message }: { message: number }) {
  return (
    <>
      <Profile x={38} y={91} color={yellow} />
      <Profile x={181} y={52} color={mint} />
      <path
        d="M44 12h95v43H72L53 67V55h-9Z"
        fill={message === 1 ? paper : lilac}
      />
      <path d="M61 28h59M61 39h39" />
      <path d="M79 80h96V69l15 15v40H79Z" fill={message === 1 ? mint : paper} />
      <path d="M95 96h77m-77 13h47" />
      {message === 2 && (
        <>
          <circle cx="143" cy="50" r="17" fill={mint} />
          <path d="m135 50 6 7 11-14" />
        </>
      )}
    </>
  );
}
function Milestones({ progress }: { progress: number }) {
  return (
    <g transform="rotate(-6 110 70)">
      <rect x="40" y="24" width="150" height="108" rx="9" fill={ink} />
      <rect x="36" y="20" width="150" height="108" rx="9" fill={paper} />
      <path d="M36 54V28q0-8 8-8h134q8 0 8 8v26Z" fill={coral} />
      <path d="M68 12v21m86-21v21" strokeWidth="7" />
      {Array.from({ length: 6 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${68 + (i % 3) * 42} ${73 + Math.floor(i / 3) * 32})`}
        >
          <circle r="11" fill={i <= progress ? mint : paper} />
          {i <= progress && <path d="m-5 0 5 5 8-11" />}
        </g>
      ))}
      <Glint x={201} y={83} />
    </g>
  );
}
export function HiringArt({
  index,
  frame,
  project,
}: {
  index: number;
  frame: number;
  project: {
    title: string;
    tasks: string[];
    status: string[];
    tags: string[];
    messages: string[];
    log: string[];
  };
}) {
  const phase = Math.floor(frame / 2),
    ready = frame % 6 >= 3,
    message = Math.floor(frame / 4);
  const labels = [
    "",
    project.status[+ready],
    project.tags[phase % 3],
    project.messages[message],
    project.log[phase],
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
        strokeWidth={2.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {index === 0 && (
          <Shortlist
            frame={frame}
            tasks={project.tasks}
            title={project.title}
          />
        )}
        {index === 1 && <Match ready={ready} />}
        {index === 2 && <Task tag={phase % 3} />}
        {index === 3 && <Messages message={message} />}
        {index === 4 && <Milestones progress={phase} />}
      </svg>
      {index !== 0 && <span>{labels[index]}</span>}
    </div>
  );
}
