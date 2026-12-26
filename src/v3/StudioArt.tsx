import type { ReactNode } from "react";
import "./studioArt.css";

const ink = "var(--print)",
  accent = "var(--pigment)",
  light = "var(--tissue)",
  muted = "var(--rule-ink)";
function Paper({
  x,
  y,
  w,
  h,
  tilt = 0,
  children,
  fill = "white",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tilt?: number;
  children?: ReactNode;
  fill?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt} ${w / 2} ${h / 2})`}>
      <rect
        className="art-stock"
        width={w}
        height={h}
        rx="8"
        fill={fill}
        stroke="#181829"
        strokeOpacity=".10"
      />
      {children}
    </g>
  );
}
function Label({
  x = 14,
  y = 24,
  children,
  color = ink,
}: {
  x?: number;
  y?: number;
  children: string;
  color?: string;
}) {
  return (
    <>
      <rect
        className="compact-line"
        x={x}
        y={y - 7}
        width={Math.min(65, children.length * 4)}
        height="6"
        rx="3"
        fill={color}
      />
      <text
        x={x}
        y={y}
        fill={color}
        fontSize="13"
        fontWeight="580"
        letterSpacing="-.2"
      >
        {children}
      </text>
    </>
  );
}
function Lines({
  x = 14,
  y = 40,
  w = 80,
  n = 3,
}: {
  x?: number;
  y?: number;
  w?: number;
  n?: number;
}) {
  return (
    <g className="art-detail" fill={muted}>
      {Array.from({ length: n }, (_, i) => (
        <rect
          key={i}
          x={x}
          y={y + i * 10}
          width={i === n - 1 ? w * 0.67 : w}
          height="3.5"
          rx="1.75"
        />
      ))}
    </g>
  );
}
function Check({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="10" fill={accent} />
      <path
        className="art-write"
        pathLength="1"
        d="m-4 0 3 3 6-7"
        fill="none"
        stroke="white"
        strokeWidth="2"
      />
    </g>
  );
}
function Brand({ x = 14, y = 14 }: { x?: number; y?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(.57)`}
      fill={accent}
      d="M1 5h33l-5 7H19l-6 19H5l6-19H1zm21 10h12l-5 16H17z"
    />
  );
}
function Cursor({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        className="art-press"
        fill={ink}
        stroke="white"
        strokeWidth="2"
        d="M0 0 9 28l5-11 12-4Z"
      />
    </g>
  );
}
function Worksheet() {
  return (
    <g transform="rotate(-4 130 80)">
      <Paper x={43} y={24} w={174} h={112}>
        <Label>Spreadsheet</Label>
        <rect x="12" y="34" width="150" height="64" rx="4" fill={light} />
        <path
          d="M62 34v64m50-64v64M12 50h150M12 66h150M12 82h150"
          stroke="white"
          strokeWidth="2"
        />
        <rect
          x="62"
          y="50"
          width="50"
          height="32"
          rx="2"
          stroke={accent}
          strokeWidth="2"
          fill={accent}
          fillOpacity=".14"
        />
        <rect x="108" y="78" width="8" height="8" fill={accent} />
        <Cursor x={113} y={82} />
      </Paper>
    </g>
  );
}
function Pitch({ team = false }: { team?: boolean }) {
  return (
    <g transform="rotate(3 130 80)">
      <Paper x={55} y={30} w={160} h={107} fill={light} tilt={7} />
      <Paper x={45} y={23} w={160} h={107} fill={ink}>
        <Label color="white">{team ? "Team pitch" : "Pitch deck"}</Label>
        {team ? (
          <g transform="translate(23 94)">
            {[26, 40, 31, 56].map((height, i) => (
              <rect
                className="art-column"
                key={i}
                x={i * 31}
                y={-height}
                width="20"
                height={height}
                rx="4"
                fill={i === 3 ? accent : light}
                style={{ animationDelay: i * 40 + "ms" }}
              />
            ))}
          </g>
        ) : (
          <>
            <path
              d="M14 90h132M14 44h132M14 67h132"
              stroke="white"
              strokeOpacity=".16"
            />
            <path
              className="art-write"
              stroke={light}
              strokeWidth="3"
              pathLength="1"
              d="m14 85 34-18 27 6 30-22 35-11"
            />
            <circle
              className="art-arrive"
              cx="140"
              cy="40"
              r="5"
              fill={accent}
            />
          </>
        )}
      </Paper>
    </g>
  );
}
export function AnswerArt() {
  return (
    <Artwork className="wl-faq-spot-img">
      <Paper x={30} y={20} w={138} h={78} tilt={-6}>
        <text x="14" y="55" fontSize="48" fontWeight="600" fill={ink}>
          ?
        </text>
        <Lines x={52} y={26} w={66} />
      </Paper>
      <Paper x={101} y={68} w={123} h={66} tilt={5} fill={light}>
        <Check x={24} y={32} />
        <Lines x={44} y={25} w={62} n={2} />
        <path d="m88 64 14 13V64" fill={light} />
      </Paper>
    </Artwork>
  );
}
function Profile({ group = false }: { group?: boolean }) {
  return (
    <>
      <Paper x={48} y={19} w={160} h={119} tilt={-4}>
        <Label>{group ? "Class interests" : "Interest profile"}</Label>
        {["Design", "Science", "Business"].map((s, i) => (
          <g key={s} transform={`translate(14 ${43 + i * 27})`}>
            <text fontSize="11" fill={ink}>
              {s}
            </text>
            <rect width="128" height="5" y="5" rx="2" fill={muted} />
            <rect
              className="art-grow"
              style={{ animationDelay: i * 40 + "ms" }}
              width={(group ? [112, 77, 48] : [112, 83, 61])[i]}
              height="5"
              y="5"
              rx="2"
              fill={i ? ink : accent}
            />
          </g>
        ))}
      </Paper>
      {group ? (
        <Paper x={161} y={63} w={72} h={73} tilt={6}>
          <circle cx="36" cy="36" r="23" stroke={light} strokeWidth="11" />
          <circle
            cx="36"
            cy="36"
            r="23"
            stroke={accent}
            strokeDasharray="88 150"
            strokeWidth="11"
            transform="rotate(-90 36 36)"
          />
        </Paper>
      ) : (
        <Cursor x={159} y={65} />
      )}
    </>
  );
}
function Chat({ ask, answer }: { ask: string; answer: string }) {
  return (
    <>
      <Paper x={25} y={17} w={165} h={50} tilt={-3}>
        <path d="M16 49 13 61 33 49" fill="white" />
        <Label y={30}>{ask}</Label>
        <g className="compact-line" fill={accent}>
          {[107, 125, 143].map((x) => (
            <circle key={x} cx={x} cy="26" r="6" />
          ))}
        </g>
      </Paper>
      <g className="art-arrive">
        <Paper x={55} y={79} w={185} h={50} fill={ink}>
          <Label y={30} color="white">
            {answer}
          </Label>
          <path d="m148 49 21 13-3-13" fill={ink} />
          <path
            className="compact-line"
            d="m135 24 9 9 19-20"
            stroke={light}
            strokeWidth="7"
          />
        </Paper>
      </g>
      <path
        d="M23 85v9q0 11 11 11h10m-7-7 7 7-7 7"
        stroke={accent}
        strokeWidth="3"
      />
    </>
  );
}
function Folder({ title, tag }: { title: string; tag: string }) {
  return (
    <g transform="rotate(-5 130 80)">
      <path fill={accent} d="M51 39q0-9 9-9h49l12 11h78q9 0 9 9v76H51Z" />
      <Paper x={70} y={23} w={117} h={100} tilt={9}>
        <Label>{title}</Label>
        <Lines y={33} />
      </Paper>
      <g className="art-file">
        <path
          className="art-stock"
          fill={light}
          stroke="white"
          d="M42 75q-2-9 8-9h158q9 0 8 9l-8 53q-1 7-9 7H60q-8 0-9-7Z"
        />
        <Brand x={66} y={81} />
        <Label x={67} y={119}>
          {tag}
        </Label>
        <Check x={185} y={112} />
      </g>
    </g>
  );
}
function Brief({ title, lines }: { title: string; lines: string[] }) {
  return (
    <>
      <Paper x={45} y={24} w={162} h={113} tilt={-7} fill={light} />
      <Paper x={54} y={18} w={158} h={120} tilt={3}>
        <Label>{title}</Label>
        <path d="M14 34h130" stroke={muted} />
        {lines.map((s, i) => (
          <g key={s} transform={`translate(15 ${50 + 24 * i})`}>
            <g className="art-task">
              <rect
                width="12"
                height="12"
                y="-6"
                rx="3"
                stroke={i === 2 ? muted : accent}
                fill={i === 2 ? "white" : accent}
              />
              {i < 2 && (
                <path
                  className={i ? "art-write" : ""}
                  pathLength="1"
                  d="m3 0 2 2 4-5"
                  stroke="white"
                  strokeWidth="1.6"
                />
              )}
            </g>
            <rect
              className="compact-line art-detail"
              x="21"
              y="-3"
              width={55 + i * 9}
              height="6"
              rx="3"
              fill={muted}
            />
            <text x="21" y="4" fontSize="12" fill={ink}>
              {s}
            </text>
          </g>
        ))}
      </Paper>
    </>
  );
}
function Player({
  title,
  mode,
}: {
  title: string;
  mode: "voice" | "slides" | "video";
}) {
  return (
    <Paper x={39} y={22} w={182} h={116} tilt={-3}>
      <rect x="6" y="6" width="170" height="76" rx="5" fill={ink} />
      {mode === "voice" ? (
        <g stroke={light} strokeWidth="3">
          {[
            4, 8, 15, 7, 18, 11, 6, 10, 22, 13, 5, 9, 17, 6, 13, 18, 7, 4, 8, 4,
            9, 5,
          ].map((v, i) => (
            <path
              key={i}
              className="art-beat"
              style={{ animationDelay: i * 10 + "ms" }}
              d={`M${28 + i * 6} ${42 - v}v${2 * v}`}
            />
          ))}
        </g>
      ) : mode === "slides" ? (
        <>
          <circle cx="53" cy="41" r="20" fill={light} />
          <path d="M53 41V21a20 20 0 0 1 20 20Z" fill={accent} />
          <Lines x={92} y={27} w={61} />
        </>
      ) : (
        <>
          <circle cx="91" cy="42" r="20" fill="white" />
          <path d="m86 33 14 9-14 9Z" fill={accent} />
        </>
      )}
      <rect x="14" y="73" width="154" height="3" rx="1.5" fill="#ffffff50" />
      <rect
        className="art-grow"
        x="14"
        y="73"
        width="104"
        height="3"
        rx="1.5"
        fill={accent}
      />
      <Label y={103}>{title}</Label>
    </Paper>
  );
}
function Plan({ title, slot }: { title: string; slot: string }) {
  return (
    <>
      <Paper x={33} y={19} w={144} h={119} tilt={-4}>
        <path d="M24 -5V6M120 -5V6" stroke={ink} strokeWidth="5" />
        <Label y={26}>{title}</Label>
        {Array.from({ length: 20 }, (_, i) => (
          <rect
            key={i}
            x={14 + (i % 5) * 24}
            y={36 + Math.floor(i / 5) * 20}
            width="19"
            height="15"
            rx="3"
            fill={i === 7 ? accent : light}
          />
        ))}
      </Paper>
      <path
        d="M106 82q0 20 21 20"
        stroke={accent}
        strokeWidth="3"
        fill="none"
      />
      <g className="art-arrive">
        <Paper x={120} y={83} w={115} h={46}>
          <Label y={28}>{slot}</Label>
          <g className="compact-line">
            <Check x={95} y={22} />
          </g>
        </Paper>
      </g>
    </>
  );
}
function Document({ title, note }: { title: string; note: string }) {
  return (
    <>
      <Paper x={66} y={16} w={117} h={128} tilt={-8}>
        <Brand />
        <Label y={54}>{title}</Label>
        <Lines y={68} w={89} n={5} />
      </Paper>
      <g className="art-arrive">
        <Paper x={106} y={85} w={126} h={42} tilt={3}>
          <Check x={20} y={21} />
          <Label x={36} y={26}>
            {note}
          </Label>
        </Paper>
      </g>
    </>
  );
}
function Route() {
  return (
    <g transform="rotate(-6 130 80)">
      <Paper x={33} y={33} w={194} h={94}>
        <path
          d="M145 0v94"
          stroke={muted}
          strokeWidth="2"
          strokeDasharray="3 5"
        />
        <Label>Study abroad</Label>
        <path
          className="art-write"
          d="M20 67Q60 25 97 49"
          pathLength="1"
          stroke={accent}
          strokeWidth="2"
        />
        <circle cx="20" cy="67" r="4" fill={accent} />
        <g transform="translate(119 54) rotate(14)">
          <path
            d="M18 0Q18 -3 11 -3H4L-7 -18H-12L-7 -3H-15L-20 -9H-23L-21 0L-23 9H-20L-15 3H-7L-12 18H-7L4 3H11Q18 3 18 0"
            fill={ink}
          />
        </g>
        {[0, 4, 10, 13, 17, 23, 26].map((x, i) => (
          <path
            key={i}
            d={`M${156 + x} 19v56`}
            stroke={ink}
            strokeWidth={i % 2 ? 1 : 3}
          />
        ))}
      </Paper>
    </g>
  );
}
function Network() {
  return (
    <>
      <path
        d="M57 46 198 109M63 121 197 44M130 77V19"
        stroke={accent}
        strokeDasharray="3 5"
        strokeWidth="1.5"
      />
      {[
        [54, 42],
        [63, 115],
        [197, 43],
        [202, 110],
        [130, 22],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="16" fill={light} />
          <circle r="6" fill={accent} />
        </g>
      ))}
      <g className="art-arrive">
        <Paper x={77} y={57} w={106} h={43}>
          <Brand x={10} y={11} />
          <Label x={37} y={26}>
            Alumni
          </Label>
        </Paper>
      </g>
    </>
  );
}
function CampusMark() {
  return (
    <g stroke={ink} strokeWidth="3.5">
      <path d="M0 15 30 0l30 15Z" fill={light} />
      <path d="M7 22v20m15-20v20m16-20v20m15-20v20M3 48h54M0 55h60" />
      <circle cx="30" cy="9" r="3" fill={accent} stroke="none" />
    </g>
  );
}
function Shortlist() {
  return (
    <>
      <Paper x={30} y={25} w={101} h={110} tilt={-8}>
        <Label>College A</Label>
        <g transform="translate(17 40)">
          <CampusMark />
        </g>
      </Paper>
      <Paper x={124} y={18} w={104} h={116} tilt={6}>
        <Label>College B</Label>
        <g transform="translate(22 40)">
          <CampusMark />
        </g>
        <g className="art-seal">
          <circle cx="91" cy="99" r="19" fill="white" />
          <g transform="translate(91 99) scale(1.6)">
            <Check x={0} y={0} />
          </g>
        </g>
      </Paper>
    </>
  );
}
function Prototype() {
  return (
    <>
      <Paper x={32} y={27} w={115} h={104} tilt={-6}>
        <Label>Sketch</Label>
        <path
          d="M18 83 41 45l20 24 13-13 20 27Z"
          stroke={ink}
          strokeWidth="1.6"
          strokeDasharray="3 4"
        />
      </Paper>
      <g className="art-arrive">
        <Paper x={117} y={23} w={111} h={112} tilt={5}>
          <Label>Prototype</Label>
          <rect x={13} y={36} width={85} height={62} rx={5} fill={light} />
          <circle cx={74} cy={51} r={8} fill={accent} />
          <path d="M17 92 42 51l22 27 12-14 18 28Z" fill={ink} />
        </Paper>
      </g>
    </>
  );
}
function Award() {
  return (
    <g transform="rotate(-4 130 80)">
      <Paper x={42} y={24} w={176} h={107}>
        <rect x={6} y={6} width={164} height={95} rx={5} stroke={muted} />
        <Brand />
        <Label x={14} y={54}>
          Certificate
        </Label>
        <Lines y={66} w={92} n={2} />
        <g className="art-seal">
          <path d="m121 83-5 35 15-8 10 10 3-37Z" fill={ink} />
          <circle cx={133} cy={77} r={21} fill={light} stroke={accent} />
          <Check x={133} y={77} />
        </g>
      </Paper>
    </g>
  );
}
function Lesson() {
  return (
    <Paper x={40} y={23} w={180} h={114} tilt={-3}>
      <Label>Fractions</Label>
      <path d="M14 32h152" stroke={muted} />
      <circle cx="54" cy="73" r="29" fill={light} />
      <path className="art-arrive" d="M54 44a29 29 0 1 1 0 58Z" fill={accent} />
      <text x="111" y="86" fill={ink} fontSize="39">
        ½
      </text>
    </Paper>
  );
}
function Draft() {
  return (
    <>
      <Paper x={46} y={20} w={139} h={118} tilt={-4}>
        <Label>First draft</Label>
        <Lines y={40} w={104} n={2} />
        <rect x={14} y={62} width={96} height={14} fill={light} />
        <path
          className="art-write"
          d="M14 77q48-5 96-1"
          stroke={accent}
          strokeWidth="2"
          pathLength="1"
        />
        <Lines y={90} w={90} n={2} />
      </Paper>
      <g className="art-arrive">
        <Paper x={112} y={48} w={124} h={41} tilt={5} fill={ink}>
          <Label y={26} color="white">
            Add an example
          </Label>
          <path
            className="compact-line"
            d="m90 25 15-15 6 6-15 15-8 2Z"
            fill={light}
          />
          <path d="M10 38 9 51 25 38" fill={ink} />
        </Paper>
      </g>
    </>
  );
}
export const scenes = {
  groupProject: (
    <Brief
      title="Team project"
      lines={["Assign roles", "Build together", "Mentor review"]}
    />
  ),
  groupLaunch: <Pitch team />,
  "/assessments": <Profile />,
  "/career-counselling": (
    <Chat ask="Which career fits?" answer="Let’s look at your skills." />
  ),
  "/study-abroad": <Route />,
  "/school-courses": <Prototype />,
  "/university-finder": <Shortlist />,
  "/internship": <Folder title="Project brief" tag="Internship" />,
  "/college-courses": <Player title="Digital marketing" mode="video" />,
  "/professional-courses": <Player title="Presenting at work" mode="slides" />,
  "/courses/startup-launchpad": <Pitch />,
  "/resume-builder": <Document title="Résumé" note="Skills added" />,
  "/holistic-progress-card": <Document title="Progress card" note="Teamwork" />,
  "/schools": <Plan title="School plan" slot="Class review" />,
  "/group-assessments": <Profile group />,
  "/group-counselling": (
    <Chat ask="After Class 10?" answer="Explore study paths." />
  ),
  "/faculty-development": <Folder title="Lesson plans" tag="Teaching tools" />,
  "/vocational-basket": <Worksheet />,
  "/colleges": <Plan title="Campus plan" slot="Project day" />,
  "/universities": <Player title="Communication" mode="voice" />,
  "/alumni-network": <Network />,
  "/leadership-training": (
    <Chat ask="How do I lead?" answer="Start with feedback." />
  ),
  "/staff-upskilling": (
    <Brief
      title="AI at work"
      lines={["Draft an email", "Check the facts", "Edit the tone"]}
    />
  ),
  "/corporates": <Plan title="Training plan" slot="Team session" />,
  "/government-teachers": <Player title="Teaching methods" mode="slides" />,
  "/government-skilling": (
    <Brief
      title="Skills workshop"
      lines={["Choose a skill", "Practise in pairs", "Review work"]}
    />
  ),
};
export const steps = {
  skills: (
    <Brief title="Work skills" lines={["Presenting", "Writing", "Planning"]} />
  ),
  report: <Document title="Weekly report" note="Draft ready" />,
  feedback: <Chat ask="Was that clear?" answer="Show a real example." />,
  classroom: <Chat ask="What’s difficult?" answer="Explaining fractions." />,
  observations: <Document title="Lesson notes" note="Clearer now" />,
  gaps: (
    <Brief
      title="Interview skills"
      lines={["Research", "Teamwork", "Presenting"]}
    />
  ),
  pitch: <Player title="Project pitch" mode="slides" />,
  delivery: <Folder title="Coaching" tag="Team workshops" />,
  conflict: <Chat ask="Team goal" answer="Resolve a conflict." />,
  practice: <Player title="Role play" mode="voice" />,
  followup: <Plan title="Next meeting" slot="Team review" />,
  invite: (
    <Brief title="Participants" lines={["Schools", "Teachers", "Trainers"]} />
  ),
  teacherGoal: <Player title="Lesson planning" mode="video" />,
  response: <Chat ask="What worked?" answer="Small group practice." />,
  scope: (
    <Brief title="My interests" lines={["Drawing", "Technology", "Business"]} />
  ),
  degree: <Folder title="Class 11" tag="Subject choices" />,
  compare: (
    <Brief
      title="College shortlist"
      lines={["Tuition fees", "Entrance exams", "Placements"]}
    />
  ),
  passport: (
    <Brief
      title="Entry checklist"
      lines={["Class 12 results", "Course details", "Application"]}
    />
  ),
  desk: <Folder title="Project ideas" tag="Website design" />,
  format: <Plan title="Work week" slot="Office day" />,
  review: <Draft />,
  award: <Award />,
  mic: <Player title="Practice recording" mode="voice" />,
  lesson: <Lesson />,
  schedule: <Plan title="Workshop" slot="Group activity" />,
};
export function Artwork({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 260 160"
      aria-hidden="true"
      className={"tg-art " + className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}
