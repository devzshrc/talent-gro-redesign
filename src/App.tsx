import { ThemeSwitch, useTheme } from "./Theme";
import { MorphLabel } from "./MorphLabel";
import { DirectoryPage, entries, institutions } from "./Directory";
import NumberFlow from "@number-flow/react";
import { trackEdge } from "./Character";
import { Ink, Missing, Skyline } from "./Details";
import { pages } from "./articles";
import { individualArt, organizationArt, partnership, accents } from "./ink";
import { useSmoothScroll } from "./lib/useSmoothScroll";
import { audienceDuration, useParadePace } from "./lib/useParadePace";
import { PlaybackIcon } from "./PlaybackIcon";
import { useHeroReveal } from "./lib/useHeroReveal";
import { BorderBeam } from "border-beam";
import { Friend, colors } from "./Friend";
import { Showcase } from "./Showcase";
import { TextMorph } from "torph/react";
import { Check } from "lucide-react";
import {
  autoUpdate,
  computePosition,
  flip,
  shift,
  size,
  offset,
} from "@floating-ui/dom";
import { createContext, useContext, useState, useEffect, useRef } from "react";
import {
  Maximize2,
  Trophy,
  RotateCcw,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Plus,
  ClipboardCheck,
  BookOpen,
  BriefcaseBusiness,
  MessagesSquare,
  FileText,
  Users,
  PanelLeft,
  Compass,
  School,
  GraduationCap,
  Landmark,
  Megaphone,
  BrainCircuit,
} from "lucide-react";
import { menu, links, faq, solutions, stories } from "./content.json";
import { photos } from "./photos";
import logo from "./logo.svg";
import "./index.css";
import "./closing.css";
import { usePageMotion } from "./Journey";
import "./journey.css";
import { Library, ReadingShelf } from "./Library";

import org from "./organization.json";
const Audience = createContext(false);
const isOrganization = () =>
  location.pathname.replace(/\/$/, "") === "/organizations";
const url = (i: number) => links[i]![1]!;
const icons = [
  ClipboardCheck,
  BookOpen,
  BriefcaseBusiness,
  MessagesSquare,
  FileText,
  Users,
];
const labels = [
  "Assessments",
  "LMS & Courses",
  "Internships",
  "Career Counselling",
  "ATS Resume Builder",
  "Recruitment Portal",
];
const destinations = [10, 12, 15, 11, 14, 38];
function Brand() {
  return (
    <a href="/" className="brand">
      <img src={logo} alt="" />
      TalentGro
    </a>
  );
}
function Header({ navigate }: { navigate?: (org: boolean) => void }) {
  const organization = useContext(Audience);
  const groups = [
    ["Students", "Education"],
    ["Working Professionals", "Corporate"],
    ["Resources", "Government"],
    ["About Us"],
  ];
  function switchPage(
    event: React.MouseEvent<HTMLAnchorElement>,
    next: boolean,
  ) {
    if (
      !navigate ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    toggle(false);
    set(-1);
    if (next !== organization) navigate(next);
  }
  useEffect(() => {
    toggle(false);
    set(-1);
  }, [organization]);
  const [active, set] = useState(-1),
    [mobile, toggle] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    function close(e: Event) {
      if (
        e instanceof KeyboardEvent
          ? e.key === "Escape"
          : !ref.current?.contains(e.target as Node)
      ) {
        set(-1);
        toggle(false);
      }
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  return (
    <header ref={ref}>
      <Brand />
      <div
        className="audience"
        style={{ transitionDuration: audienceDuration + "ms" }}
        role="group"
        aria-label="Audience"
      >
        <a
          href="/"
          onClick={(e) => switchPage(e, false)}
          aria-current={!organization ? "page" : undefined}
        >
          Individuals
        </a>
        <a
          href="/organizations"
          onClick={(e) => switchPage(e, true)}
          aria-current={organization ? "page" : undefined}
        >
          Organization
        </a>
      </div>
      <nav className={mobile ? "show" : ""}>
        {groups.map((variants, i) => (
          <div key={variants[0]} className="navSlot">
            {variants.map((name, j) => {
              const inactive =
                variants.length > 1 && organization !== (j === 1);
              return j === 1 && (i === 1 || i === 2) ? (
                <a
                  key={name}
                  inert={inactive}
                  href={
                    i === 1
                      ? "/organizations#companies"
                      : "/organizations#government"
                  }
                  onClick={() => {
                    toggle(false);
                    set(-1);
                  }}
                >
                  {name}
                </a>
              ) : (
                <button
                  key={name}
                  inert={inactive}
                  aria-expanded={!inactive && i === active}
                  onClick={() => set(i === active ? -1 : i)}
                >
                  {name}
                  <ChevronDown size={14} />
                </button>
              );
            })}
            {active === i && (
              <div className="dropdown">
                {(organization && i === 0
                  ? org.programs
                      .slice(0, 3)
                      .map(([name, desc, , href]) => [name, desc, href])
                  : menu.slice([0, 5, 9, 11][i], [5, 9, 11, 16][i])
                ).map(([title, body, href]) => (
                  <a key={title} href={href}>
                    {title}
                    <small>{body}</small>
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
        <a href="/docs">Docs</a>
        <a href="/blog">Blog</a>
      </nav>
      <div className="actions">
        <ThemeSwitch />
        <a className="btn light" href={url(9)}>
          Book a Call
        </a>
        <a className="btn" href={url(17)}>
          {mobile ? "Login/Register" : "Login"}
        </a>
        <button
          className="mobile"
          aria-label="Toggle menu"
          aria-expanded={mobile}
          onClick={() => toggle(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
const skills = [
  "Communication",
  "Leadership",
  "Digital Marketing",
  "Research",
  "Teamwork",
  "Planning",
];
function Report() {
  const [scores, update] = useState([83, 94, 63, 82, 70, 50]);
  const [active, focus] = useState<number | null>(null);
  const point = (i: number, r: number) => [
    100 + Math.sin((i * Math.PI) / 3) * r,
    90 - Math.cos((i * Math.PI) / 3) * r,
  ];
  const points = scores.map((value, i) => point(i, value * 0.8));
  return (
    <div className="report">
      <b>Your strengths</b>
      <small>Adjust the sample scores</small>
      <svg
        viewBox="0 0 200 180"
        aria-hidden="true"
        onPointerMove={(e) => {
          const el = e.currentTarget,
            rect = el.getBoundingClientRect();
          el.style.transform =
            "perspective(500px) rotateX(" +
            (18 - (36 * (e.clientY - rect.top)) / rect.height) +
            "deg) rotateY(" +
            ((36 * (e.clientX - rect.left)) / rect.width - 18) +
            "deg)";
        }}
        onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
      >
        {[80, 60, 40, 20].map((r) => (
          <polygon
            key={r}
            points={skills.map((_, i) => point(i, r)).join(" ")}
            fill="none"
            stroke="var(--rule)"
          />
        ))}
        {points.map(([x, y], i) => (
          <g key={i}>
            <path stroke="var(--rule)" d={"M100 90L" + point(i, 80)} />
            <polygon
              points={["100,90", points[i], points[(i + 1) % 6]].join(" ")}
              fill="#8040ff"
              opacity={active === i ? 0.37 : 0.1 + i * 0.027}
            />
          </g>
        ))}
        <polygon
          points={points.join(" ")}
          fill="none"
          stroke="#8952f8"
          strokeWidth="1.8"
        />
        {points.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={active === i ? 6 : 3.8}
            fill="#8952f8"
            stroke="white"
          />
        ))}
      </svg>
      {skills.map((skill, i) => (
        <label
          key={skill}
          onPointerEnter={() => focus(i)}
          onPointerLeave={() => focus(null)}
        >
          {skill}
          <output>
            <NumberFlow value={scores[i]!} />
          </output>
          <input
            aria-label={skill}
            type="range"
            min="0"
            max="100"
            value={scores[i]}
            onFocus={() => focus(i)}
            onBlur={() => focus(null)}
            onChange={(e) =>
              update(
                scores.map((v, j) => (i === j ? Number(e.target.value) : v)),
              )
            }
          />
        </label>
      ))}
    </div>
  );
}
const journey = ["Discover", "Plan", "Learn", "Apply"];
const questions = [
  "What am I good at?",
  "How can I build my skills?",
  "Where can I get experience?",
  "Which path suits me?",
  "How do I show my work?",
  "How do I find talent?",
];
const trend =
  "M5 90L22 79 36 82 52 63 64 67 78 54 92 72 106 70 122 50 142 44 151 32 167 39 181 59 193 57 208 41 219 42 232 24 248 35 260 28 270 30 290 12";
// The chart is a polyline with increasing x values. Interpolate the pointer
// directly instead of asking the SVG renderer to measure the path on every move.
const trendPoints = Array.from(trend.matchAll(/(\d+) (\d+)/g), (match) => ({
  x: Number(match[1]),
  y: Number(match[2]),
}));
function trendOffset(x: number) {
  const end = trendPoints.at(-1)!;
  const right = trendPoints.findIndex((point) => point.x >= x);
  if (right < 0) return "translate(0 0)";
  const a = trendPoints[Math.max(0, right - 1)]!,
    b = trendPoints[right]!;
  const t = right === 0 ? 0 : (x - a.x) / (b.x - a.x);
  return `translate(${a.x + t * (b.x - a.x) - end.x} ${a.y + t * (b.y - a.y) - end.y})`;
}
const steps = [0, 3, 1, 2];
function Preview() {
  const stage = useHeroReveal("individuals");
  const [playing, play] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [reading, hold] = useState(false);
  const [visible, show] = useState(false);
  useEffect(() => {
    const el = stage.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function stop() {
      if (motion.matches) play(false);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        const seen = !!entry?.isIntersecting;
        show(seen);
        if (seen) el.classList.add("seen");
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    motion.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stop);
    };
  }, []);

  const [choice, select] = useState(0);
  const idx = destinations[choice]!;
  const step = steps.indexOf(choice);
  useEffect(() => {
    if (!playing || !visible || reading) return;
    const timer = setTimeout(() => {
      if (document.hidden) {
        play(false);
        return;
      }
      if (step < steps.length - 1) select(steps[step + 1]!);
      if (step >= steps.length - 2) play(false);
    }, 4700);
    return () => clearTimeout(timer);
  }, [playing, visible, step, reading]);
  function pick(id: number) {
    play(false);
    select(id);
  }
  const restart = step < 0 || step === 3;
  const control = playing
    ? "Pause tour"
    : restart
      ? "Replay tour"
      : "Play tour";

  return (
    <div className="stage" ref={stage} data-visible={visible}>
      <div className="window">
        <div className="bar">
          <i />
          <i />
          <i />
          <button
            className="tour"
            onClick={() => {
              if (restart) select(0);
              play(!playing);
            }}
          >
            <PlaybackIcon playing={playing} replay={restart} />
            <MorphLabel>{control}</MorphLabel>
          </button>
        </div>
        <div
          className="workspace"
          onPointerDown={() => play(false)}
          onFocus={() => play(false)}
        >
          <aside>
            <b>
              <PanelLeft size={16} />
              TalentGro
            </b>
            {labels.map((name, i) => {
              const I = icons[i]!;
              return (
                <button
                  key={name}
                  aria-pressed={choice === i}
                  onClick={() => pick(i)}
                >
                  <I size={16} color={colors[i]} />
                  {name}
                </button>
              );
            })}
          </aside>
          <div
            className="canvas"
            onPointerEnter={(e) => hold(e.pointerType === "mouse")}
            onPointerLeave={() => hold(false)}
          >
            <div
              className="intro"
              key={choice}
              aria-live={playing ? "off" : "polite"}
            >
              <div className="prompt">
                <Friend id={choice} />
                <span>{questions[choice]}</span>
              </div>
              <h3>{choice === 5 ? labels[5] : solutions[(idx - 10) * 2]}</h3>
              <p>
                {choice === 5
                  ? "For Organizations"
                  : solutions[(idx - 10) * 2 + 1]}
              </p>
              <a className="btn" href={url(idx)}>
                Explore <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="journey">
              <div
                className="routeLine"
                style={{ transform: "scaleX(" + Math.max(0, step / 3) + ")" }}
              />
              {steps.map((id, i) => (
                <button
                  key={id}
                  aria-pressed={choice === id}
                  onClick={() => pick(id)}
                >
                  <span>
                    <Friend id={id} />
                  </span>
                  {journey[i]}
                </button>
              ))}
            </div>
          </div>
          <Report />
        </div>
      </div>
      <a className="float" href="/assessments" onFocus={() => play(false)}>
        <div>
          <Compass size={17} /> Career Finder <small>Sample</small>
          <ArrowUpRight size={16} />
        </div>
        <svg
          viewBox="0 0 300 110"
          aria-hidden="true"
          onPointerMove={(e) => {
            const svg = e.currentTarget;
            const dot = svg.querySelector<SVGGElement>(".marker")!;
            const rect = svg.getBoundingClientRect(),
              scale = Math.min(rect.width / 300, rect.height / 110);
            const x = (e.clientX - rect.left - rect.width / 2) / scale + 150;
            dot.setAttribute("transform", trendOffset(x));
          }}
          onPointerLeave={(e) =>
            e.currentTarget
              .querySelector(".marker")
              ?.removeAttribute("transform")
          }
        >
          <defs>
            <linearGradient id="fade" x2="0" y2="1">
              <stop stopColor="#168aff" stopOpacity=".22" />
              <stop offset="1" stopColor="#168aff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={trend + " V108H5Z"} fill="url(#fade)" />
          <path
            className="trend"
            pathLength="1"
            d={trend}
            fill="none"
            stroke="#1889ff"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <g className="marker">
            <circle
              className="pulse"
              cx="290"
              cy="12"
              r="9"
              fill="#1889ff"
              opacity=".2"
            />
            <circle
              cx="290"
              cy="12"
              r="5"
              fill="#1889ff"
              stroke="white"
              strokeWidth="2"
            />
          </g>
        </svg>
      </a>
    </div>
  );
}
const learners = [
  { id: 3, icon: 0, start: "From live" },
  { id: 1, icon: 2, start: "During this internship", end: " Here's what" },
  { id: 2, icon: 1, start: "I am very" },
  { id: 4, icon: 3, start: "Mrs Indu" },
  { id: 5, icon: 4, start: "I'm proud", end: " 🚀" },
  { id: 0, icon: 5 },
  { id: 6, icon: 6 },
].map(({ id, icon, start, end }) => {
  const full = stories[id * 3 + 1]!;
  const first = start ? full.indexOf(start) : 0;
  const last = end ? full.indexOf(end) : full.length;
  return {
    name: stories[id * 3 + 2]!,
    program: stories[id * 3]!,
    full,
    quote: first >= 0 && last > first ? full.slice(first, last) : full,
    icon,
  };
});
function LearnerStories() {
  const [index, select] = useState(0);
  const reader = useRef<HTMLDialogElement>(null);
  const { name, program, quote, full, icon } = learners[index]!;
  function step(delta: number) {
    select((i) => (i + delta + learners.length) % learners.length);
  }
  return (
    <section id="learner-stories" aria-label="Learner Stories">
      <div className="row">
        <h2>
          Learner <Ink>Stories</Ink>
        </h2>
        <div className="actions">
          <span className="storyNumber">
            <TextMorph>{String(index + 1).padStart(2, "0")}</TextMorph> /{" "}
            {String(learners.length).padStart(2, "0")}
          </span>
          <button
            className="btn light"
            aria-label="Previous learner story"
            onClick={() => step(-1)}
          >
            <ChevronLeft />
          </button>
          <button
            className="btn light"
            aria-label="Next learner story"
            onClick={() => step(1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="voices">
        <div className="roster" role="group" aria-label="Choose a learner">
          {learners.map((person, i) => (
            <button
              key={person.name}
              aria-pressed={index === i}
              aria-label={person.name}
              onClick={() => select(i)}
            >
              <Friend id={person.icon} />
              <span>{person.name}</span>
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
        <div className="spotlight" aria-live="polite">
          <div key={name} className="testimony">
            <svg aria-hidden="true" viewBox="0 0 50 36" fill={colors[icon]}>
              <path d="M0 36V22Q0 6 20 0V7Q10 11 10 19H21V36ZM28 36V22Q28 6 48 0V7Q38 11 38 19H49V36Z" />
            </svg>
            <blockquote className={quote.length > 180 ? "longQuote" : ""}>
              {quote}
            </blockquote>
          </div>
          <div className="storyTrack" aria-hidden="true">
            {learners.map((person, i) => (
              <span
                key={person.name}
                style={{
                  backgroundColor: i === index ? colors[icon] : undefined,
                }}
              />
            ))}
          </div>
          <div className="byline">
            <Friend id={icon} />
            <div>
              <b>{name}</b>
              <small>{program}</small>
            </div>
            {quote !== full && (
              <button onClick={() => reader.current?.showModal()}>
                Read full story <ArrowUpRight size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
      <dialog
        ref={reader}
        className="storyReader"
        aria-labelledby="story-name"
        onClick={(e) => {
          if (e.target === e.currentTarget) reader.current?.close();
        }}
      >
        <div>
          <div className="byline">
            <Friend id={icon} />
            <div>
              <b id="story-name">{name}</b>
              <small>{program}</small>
            </div>
            <button
              aria-label="Close story"
              onClick={() => reader.current?.close()}
            >
              <X size={18} />
            </button>
          </div>
          <p>{full}</p>
        </div>
      </dialog>
    </section>
  );
}
function RouteArt({
  id,
  Icon,
  finale = false,
}: {
  id: number;
  Icon: typeof School;
  finale?: boolean;
}) {
  return (
    <div className="routeArt" aria-hidden="true" style={{ color: colors[id] }}>
      <svg viewBox="0 0 400 200" fill="none">
        <path
          d="M-10 148 H68 C125 148 106 55 162 55 S201 146 256 146 S284 70 350 70 H410"
          stroke="var(--strong-rule)"
          strokeWidth="1.5"
          strokeDasharray="4 5"
        />
      </svg>
      {(finale ? [0, 1, 2, 3, 4] : [0, 1, 2]).map((i) => (
        <span key={i}>
          <Friend id={finale ? i : (id + i) % 6} />
        </span>
      ))}
      <strong key={id}>
        <Icon size="54%" strokeWidth={1.7} />
      </strong>
    </div>
  );
}
function Government() {
  const [selected, select] = useState(0);
  const programs = org.programs.slice(7);
  const steps = [
    ["Assessments", "Skill courses", "AI literacy"],
    ["Screening", "Selection", "Placement"],
    ["Youth welfare", "Mental health", "Local issues"],
  ];
  return (
    <section id="government">
      <div className="row">
        <h2>
          For <Ink>Government</Ink> Bodies
        </h2>
        <a className="btn" href={programs[selected]![3]}>
          Explore Initiatives <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="initiatives">
        <div className="initiativeArt">
          <RouteArt id={selected + 1} Icon={programIcons[selected + 7]!} />
          <div key={selected} className="initiativeTags">
            {steps[selected]!.map((step) => (
              <span key={step}>{step}</span>
            ))}
          </div>
        </div>
        <div className="initiativeList">
          {programs.map(([name, desc], i) => {
            const Icon = programIcons[i + 7]!;
            return (
              <button
                key={name}
                aria-pressed={selected === i}
                onClick={() => select(i)}
              >
                <Icon color={colors[i + 1]} />
                <span>
                  <strong>{name}</strong>
                  {desc}
                </span>
                <ArrowRight size={17} />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function Questions() {
  const organization = useContext(Audience);
  const categories = organization
    ? org.tabs
    : ["Career Counselling", "Courses & Skilling", "Internships"];
  const [tab, set] = useState(0);
  const [opened, show] = useState<number | null>(null);
  const rows = (organization ? org.faq : faq)[tab]!;
  return (
    <section id="faq" className="questions" aria-labelledby="faq-title">
      <div>
        <div className="faqCrew" aria-hidden="true">
          {[4, 0, 1, 2, 3].map((id) => (
            <span key={id} data-speaking={id === tab}>
              {id === tab && (
                <i>
                  <b>?</b>
                  <Check size={14} />
                </i>
              )}
              <Friend id={id} />
            </span>
          ))}
        </div>
        <h2 id="faq-title">Frequently Asked Questions</h2>
        <div className="faqTopics" role="group" aria-label="FAQ topics">
          {categories.map((name, i) => (
            <button
              key={name}
              aria-pressed={tab === i}
              onClick={() => {
                if (tab !== i) {
                  show(null);
                  set(i);
                }
              }}
            >
              <span style={{ backgroundColor: colors[i] }} /> {name}
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
      </div>
      <div className="answers" role="group" aria-label={categories[tab]}>
        <div className="faqContext" role="status">
          <MorphLabel phrase>{categories[tab]!}</MorphLabel>
          <MorphLabel>
            {opened === null
              ? rows.length + " questions"
              : "Question " + (opened + 1) + " of " + rows.length}
          </MorphLabel>
        </div>
        {rows.map(([q, a], i) => (
          <details
            key={tab + ":" + i}
            name="faq"
            onToggle={(event) => {
              const node = event.currentTarget;
              if (!node.isConnected) return;
              show((current) =>
                node.open ? i : current === i ? null : current,
              );
            }}
          >
            <summary>
              {q}
              <Plus />
            </summary>
            <div className="faqReply">
              <Friend id={tab} />
              <p>{a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
function Links({ start, end }: { start: number; end: number }) {
  return (
    <>
      {links.slice(start, end).map(([name, href]) => (
        <a key={href} href={href}>
          {name}
        </a>
      ))}
    </>
  );
}
function FooterGroup({
  title,
  id,
  children,
}: {
  title: string;
  id: string;
  children: React.ReactNode;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const button = trigger.current!,
      menu = panel.current!;
    let cleanup: (() => void) | undefined;
    function sync() {
      cleanup?.();
      if (!menu.matches(":popover-open")) return;
      cleanup = autoUpdate(button, menu, () => {
        computePosition(button, menu, {
          strategy: "fixed",
          placement: "top-start",
          middleware: [
            offset(6),
            flip({ padding: 12 }),
            shift({ padding: 12 }),
            size({
              padding: 12,
              apply({ availableHeight, rects }) {
                menu.style.maxHeight = Math.min(430, availableHeight) + "px";
                menu.style.width = Math.max(280, rects.reference.width) + "px";
              },
            }),
          ],
        }).then(({ x, y, placement }) =>
          Object.assign(menu.style, {
            transformOrigin: placement.startsWith("top")
              ? "bottom left"
              : "top left",
            left: x + "px",
            top: y + "px",
            visibility: "visible",
          }),
        );
      });
    }
    menu.addEventListener("toggle", sync);
    return () => {
      cleanup?.();
      menu.removeEventListener("toggle", sync);
    };
  }, []);
  return (
    <div className="footgroup">
      <button ref={trigger} popoverTarget={id}>
        {title}
        <ChevronDown size={16} />
      </button>
      <div
        ref={panel}
        id={id}
        popover="auto"
        aria-label={title}
        className="footpanel"
        onBeforeToggle={(e) => {
          if (e.newState === "open") {
            e.currentTarget.style.visibility = "hidden";
            e.currentTarget.scrollTop = 0;
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}
function Footer() {
  const organization = useContext(Audience);
  return (
    <footer>
      <div className="foothead">
        <Brand />
        <div className="wrap">
          <Links start={0} end={2} />
        </div>
      </div>
      <div className="footlinks">
        {(organization
          ? [
              "Education",
              "Solutions",
              "Resources",
              "Company",
              "Legal & Privacy",
            ]
          : [
              "For Students",
              "For Professionals",
              "Resources",
              "Company",
              "Career Counselling Near You",
              "Legal & Privacy",
            ]
        ).map((name, i) => (
          <FooterGroup key={name} title={name} id={"footer-" + i}>
            {i === 2 && (
              <a href={organization ? "/docs/skill-programs" : "/docs"}>Docs</a>
            )}
            {i === 3 && (
              <p>
                {organization
                  ? "Skilling, internships and NEP 2020 programmes for schools, colleges, corporates and governments."
                  : "TalentGro Global: every student, the right career. AI-Powered Career Counselling & Skilling Platform."}{" "}
                DPIIT Recognised Startup.
              </p>
            )}
            {organization ? (
              i === 4 ? (
                <Links start={55} end={69} />
              ) : (
                org.footer
                  .slice([0, 3, 7, 12][i], [3, 7, 12, 17][i])
                  .map(([label, href]) => (
                    <a key={label} href={href}>
                      {label}
                    </a>
                  ))
              )
            ) : (
              <Links
                start={[19, 25, 28, 34, 40, 55][i]!}
                end={[25, 28, 34, 40, 55, 69][i]!}
              />
            )}
            {name === "Legal & Privacy" && (
              <p>
                ISO 9001:2015 Certified Organization · ISO/IEC 27001:2022
                Certified Organization
              </p>
            )}
          </FooterGroup>
        ))}
      </div>
      <Skyline />
      <div className="foothead">
        <p>© 2026 TalentGro Global Private Limited. All rights reserved.</p>
        <div className="wrap">
          {["LinkedIn", "Instagram", "YouTube", "X", "Facebook"].map(
            (name, i) => (
              <a key={name} href={url(i + 2)}>
                {name}
              </a>
            ),
          )}
        </div>
      </div>{" "}
    </footer>
  );
}
function Parade() {
  const row = useRef<HTMLButtonElement>(null);
  const running = useRef<Animation[]>([]);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!!entry?.isIntersecting),
    );
    observer.observe(row.current!);
    return () => observer.disconnect();
  }, []);
  function run() {
    const el = row.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    running.current.forEach((animation) => animation.cancel());
    running.current = Array.from(el.children, (node, i) => {
      // Each character travels one lap. Wrap only beyond the clipped edges.
      const frames = Array.from({ length: 121 }, (_, frame) => {
        const phase = frame / 120;
        const center = Math.sin(Math.PI * phase);
        // A shared pace with a different gait for each mascot.
        const stride = Math.sin(phase * Math.PI * 12 + (i * Math.PI) / 3);
        const lift = Math.abs(stride) * [3, 2, 2, 3, 4, 2][i]!;
        const tilt = stride * [6, 10, 5, 8, 7, 9][i]!;
        return {
          transform: `translate(${(0.5 - phase) * 180}px, ${-lift}px) rotate(${tilt}deg) scale(${0.55 + 0.45 * center * center})`,
          opacity: Math.min(1, center * 4),
        };
      });
      return node.animate(frames, {
        duration: 6000,
        iterations: Infinity,
        delay: -500 - i * 1000,
        easing: "linear",
        fill: "both",
      });
    });
  }
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      running.current.forEach((animation) => animation.cancel());
      running.current = [];
    };
    const sync = () => {
      row.current!.disabled = motion.matches;
      setPaused(false);
      stop();
      run();
    };
    sync();
    motion.addEventListener("change", sync);
    return () => {
      stop();
      motion.removeEventListener("change", sync);
    };
  }, []);
  const organization = useContext(Audience);
  useParadePace(running, organization, paused, visible);
  return (
    <button
      type="button"
      className="parade"
      ref={row}
      aria-label={paused ? "Resume mascot parade" : "Pause mascot parade"}
      onClick={() => setPaused((value) => !value)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const faces = Array.from(
          e.currentTarget.querySelectorAll<SVGGElement>(".eyes"),
          (face) => ({
            face,
            rect: face.ownerSVGElement!.getBoundingClientRect(),
          }),
        );
        for (const { face, rect } of faces) {
          face.style.transform =
            "translateX(" +
            Math.max(
              -2,
              Math.min(2, (e.clientX - rect.left - rect.width / 2) / 8),
            ) +
            "px)";
        }
      }}
      onPointerLeave={(e) =>
        e.currentTarget
          .querySelectorAll<SVGGElement>(".eyes")
          .forEach((face) => (face.style.transform = ""))
      }
    >
      {[4, 3, 2, 1, 0, 5].map((i) => (
        <span key={i}>
          <Friend id={i} />
        </span>
      ))}
    </button>
  );
}
function SolutionArt({ src }: { src: string }) {
  const [pending, wait] = useState(true);
  const part =
    src === individualArt[0]
      ? "scope"
      : src === individualArt[5]
        ? "plane"
        : src === organizationArt[0]
          ? "flag"
          : src === organizationArt[3]
            ? "summit"
            : undefined;
  return (
    <div className="solutionArt" data-part={part}>
      {pending && (
        <span aria-hidden="true" className="artAssembly">
          <Friend id={0} />
          <Friend id={1} />
          <Friend id={2} />
        </span>
      )}
      <span className="inkScene">
        <img
          onLoad={() => wait(false)}
          onError={() => wait(false)}
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ clipPath: accents.get(src) }}
        />
      </span>
    </div>
  );
}
function Partners() {
  return (
    <section className="partners" aria-label="Featured institutions">
      <div className="logoCloud">
        <div className="logos">
          <div className="logoTrack">
            {[false, true].map((copy) => (
              <div className="logoGroup" key={String(copy)} aria-hidden={copy}>
                {photos.slice(0, 20).map((photo) => (
                  <img
                    key={photo.src}
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
const album = [photos[21]!, photos[22]!, photos[20]!, ...photos.slice(23)];
function Collaborations() {
  const [index, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const touch = useRef(0);
  const photo = album[index]!;
  const caption = photo.alt
    .replace("TalentGro MoU signing ceremony with ", "")
    .replace(/^TalentGro /, "");
  function pick(n: number) {
    const next = (n + album.length) % album.length;
    select(next);
    const track = strip.current;
    const thumb = track?.children[next] as HTMLElement | undefined;
    if (track && thumb)
      track.scrollLeft =
        thumb.offsetLeft - (track.clientWidth - thumb.offsetWidth) / 2;
  }
  function controls() {
    return (
      <div className="albumControls">
        <button
          className="btn light"
          aria-label="Previous collaboration"
          onClick={() => pick(index - 1)}
        >
          <ChevronLeft size={18} />
        </button>
        <span>
          <TextMorph duration={250}>
            {String(index + 1).padStart(2, "0")}
          </TextMorph>{" "}
          / {album.length}
        </span>
        <button
          className="btn light"
          aria-label="Next collaboration"
          onClick={() => pick(index + 1)}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    );
  }
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => {
      touch.current = e.touches[0]!.clientX;
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const dx = e.changedTouches[0]!.clientX - touch.current;
      if (Math.abs(dx) > 48) pick(index - Math.sign(dx));
    },
  };
  return (
    <section
      className="album"
      id="collaborations"
      aria-label="Industry collaborations and MOUs"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          pick(index + (e.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <div className="albumIntro">
        <img
          className="partnerSketch"
          alt=""
          src={partnership}
          loading="lazy"
        />
        <h2>Industry Collaborations &amp; MOUs</h2>
        <a className="btn" href={url(16)}>
          Request a Callback <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="albumStage" {...swipe}>
        {[2, 1].map((n) => (
          <div className="print" aria-hidden="true" key={n}>
            <img
              src={album[(index + n) % album.length]!.src}
              alt=""
              loading="lazy"
            />
          </div>
        ))}
        <button
          className="print cover"
          aria-label={"Enlarge " + photo.alt}
          onClick={() => dialog.current?.showModal()}
        >
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
          />
          <span className="zoom">
            <Maximize2 size={15} />
          </span>
          <span className="photoCaption" aria-live="polite">
            {caption}
          </span>
        </button>
      </div>
      <div className="albumBrowse">
        {controls()}
        <div className="film" ref={strip}>
          {album.map((pic, i) => (
            <button
              key={pic.src}
              aria-label={pic.alt}
              aria-pressed={i === index}
              onClick={() => pick(i)}
            >
              <img
                src={pic.thumbnail ?? pic.src}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        className="photoViewer"
        aria-label="Collaboration photos"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div {...swipe}>
          <button
            className="closePhoto"
            aria-label="Close photo"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
          <img src={photo.src} alt={photo.alt} loading="lazy" />
          <div className="viewerBottom">
            <span className="photoCaption">{caption}</span>
            {controls()}
          </div>
        </div>
      </dialog>
    </section>
  );
}
const programIcons = [
  School,
  GraduationCap,
  Landmark,
  Users,
  BrainCircuit,
  BookOpen,
  BriefcaseBusiness,
  ClipboardCheck,
  Users,
  Megaphone,
];
const sectors = [
  {
    id: "education-solutions",
    heading: "For Schools, Colleges and Universities",
    start: 0,
    end: 3,
  },
  {
    id: "companies",
    heading: "For Companies",
    start: 3,
    end: 7,
    action: "Explore Programs",
  },
];
const activities = [
  ["Skill mapping", "Career guidance", "Progress cards"],
  ["Skill courses", "Internships", "Placement drives"],
  ["Course design", "Vocational credits", "Industry MoUs"],
  ["AI training", "Leadership coaching", "Team workshops"],
  ["Skill assessments", "Shortlisting", "Interviews"],
  ["Student outreach", "Campus events", "Impact review"],
];
function useSchedule(selected: number) {
  const [weeks, setWeeks] = useState(8);
  const [week, seek] = useState(0);
  const [running, play] = useState(false);
  const finished = week === weeks;
  function jump(next: number) {
    play(false);
    seek(next);
  }
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      seek(week + 1);
      if (week + 1 >= weeks) play(false);
    }, 1100);
    return () => clearTimeout(timer);
  }, [running, week, weeks]);
  useEffect(() => {
    jump(0);
  }, [selected]);
  return { weeks, setWeeks, week, running, play, finished, jump };
}
function Participation({
  schedule,
  selected,
}: {
  schedule: ReturnType<typeof useSchedule>;
  selected: number;
}) {
  const { week, weeks, jump } = schedule;
  const [preview, peek] = useState<number | null>(null);
  const rates = Array.from({ length: weeks }, (_, i) =>
    Math.round(
      52 +
        (36 * i) / (weeks - 1) +
        [0, 9, 3, 12, -3, 8, 2, 6, 1, 7, 0, 4][(i + selected) % 12]!,
    ),
  );
  const current = Math.min(preview ?? (week || weeks), weeks);
  return (
    <div className="float participation">
      <div>
        <Users size={16} />
        Participation<small>Sample</small>
      </div>
      <div className="attendance">
        <output>
          Week {current}
          <strong>
            <NumberFlow value={rates[current - 1]!} />%
          </strong>
        </output>
        <div className="bars" onPointerLeave={() => peek(null)}>
          {rates.map((rate, i) => (
            <button
              key={i}
              aria-label={"Week " + (i + 1) + ", " + rate + "% participation"}
              aria-pressed={week === i + 1}
              data-active={current === i + 1}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") peek(i + 1);
              }}
              onFocus={() => peek(i + 1)}
              onBlur={() => peek(null)}
              onClick={() => {
                peek(null);
                jump(i + 1);
              }}
            >
              <span style={{ transform: "scaleY(" + rate / 100 + ")" }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
function Planner({
  selected,
  schedule,
}: {
  selected: number;
  schedule: ReturnType<typeof useSchedule>;
}) {
  const [enabled, setEnabled] = useState([true, true, true]);
  const { weeks, setWeeks, week, running, play, finished, jump } = schedule;
  const names = activities[selected]!;
  const chosen = names.filter((_, i) => enabled[i]);

  return (
    <div className="plan">
      <div className="planTop">
        <b>Sample program</b>
        <div aria-label="Program duration" role="group">
          {[4, 8, 12].map((n) => (
            <button
              key={n}
              aria-pressed={weeks === n}
              aria-label={n + " weeks"}
              onClick={() => {
                jump(0);
                setWeeks(n);
              }}
            >
              {n}w
            </button>
          ))}
        </div>
      </div>
      <div className="timeline">
        <div className="ticks">
          {Array.from({ length: weeks }, (_, i) => (
            <button
              key={i}
              aria-label={"Week " + (i + 1)}
              aria-pressed={week === i + 1}
              onClick={() => jump(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
        {names.map((name, i) => {
          const slot = chosen.indexOf(name),
            start = Math.floor((slot * weeks) / chosen.length),
            end = Math.floor(((slot + 1) * weeks) / chosen.length);
          const current = slot >= 0 && week > start && week <= end;
          const progress =
            week === 0
              ? 1
              : Math.min(1, Math.max(0, (week - start) / (end - start)));
          const position = (start + progress * (end - start)) / weeks;
          return (
            <div className="phase" data-current={current} key={i}>
              <button
                aria-pressed={enabled[i]}
                disabled={enabled[i] && chosen.length === 1}
                onClick={() => {
                  jump(0);
                  setEnabled(enabled.map((v, j) => (i === j ? !v : v)));
                }}
              >
                <span>{enabled[i] && <Check size={12} />}</span>
                {name}
                {slot >= 0 && (
                  <small>
                    {end === start + 1
                      ? "Week " + end
                      : "Weeks " + (start + 1) + "–" + end}
                  </small>
                )}
              </button>
              <div
                className="track"
                style={{ backgroundSize: 100 / weeks + "% 100%" }}
              >
                <div className="segment" style={{ color: colors[i] }}>
                  <div
                    className="scheduleRange"
                    style={{
                      clipPath:
                        slot < 0
                          ? "inset(0 100% 0 0 round 6px)"
                          : `inset(0 ${(100 * (weeks - end)) / weeks}% 0 ${(100 * start) / weeks}% round 6px)`,
                    }}
                  >
                    <div
                      className="elapsed"
                      style={{ transform: `scaleX(${Math.max(0, position)})` }}
                    />
                  </div>
                  {slot >= 0 && (
                    <div
                      className="runnerLane"
                      style={{
                        transform: `translateX(calc(${position * 100}% + ${12 - progress * 24}px))`,
                      }}
                    >
                      <button
                        className="runner"
                        aria-label={"Preview " + name}
                        onClick={() => jump(start + 1)}
                      >
                        <Friend id={i} />
                        {finished && current && (
                          <span className="burst" aria-hidden="true">
                            {colors.slice(0, 6).map((color, index) => (
                              <i
                                key={color}
                                style={{
                                  backgroundColor: color,
                                  rotate: index * 60 + "deg",
                                }}
                              />
                            ))}
                          </span>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="planBottom">
        <button
          className="playPlan"
          onClick={() => {
            if (!running && (week === 0 || finished)) jump(1);
            play(!running);
          }}
        >
          <PlaybackIcon playing={running} replay={finished} />
          <MorphLabel>
            {running ? "Pause" : finished ? "Replay" : "Play"}
          </MorphLabel>
        </button>
        <span className="planStatus" aria-live="polite">
          {finished ? (
            <>
              <Trophy size={15} color="#bb7400" />
              Complete
            </>
          ) : week > 0 ? (
            <TextMorph duration={300}>
              {"Week " + week + " of " + weeks}
            </TextMorph>
          ) : (
            <>
              <TextMorph duration={300}>
                {chosen.length +
                  " " +
                  (chosen.length === 1 ? "activity" : "activities") +
                  " · " +
                  weeks +
                  " weeks"}
              </TextMorph>
            </>
          )}
        </span>
        <button
          onClick={() => {
            jump(0);
            setWeeks(8);
            setEnabled([true, true, true]);
          }}
          disabled={!week && weeks === 8 && chosen.length === 3}
        >
          <RotateCcw size={13} />
          Reset
        </button>
      </div>
    </div>
  );
}
function Hero() {
  const organization = useContext(Audience);
  const [compact, setCompact] = useState(() => innerWidth <= 680);
  useEffect(() => {
    const media = matchMedia("(max-width:680px)");
    const sync = () => setCompact(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const heading = organization
    ? compact
      ? "Programs for Schools,\nColleges, Companies\nand Government"
      : "Programs for Schools, Colleges,\nCompanies and Government"
    : compact
      ? "From Career Clarity\nto Real-World\nReadiness"
      : "From Career Clarity to\nReal-World Readiness";
  return (
    <div className="hero">
      <Parade />
      <h1>
        <TextMorph duration={audienceDuration} ease="cubic-bezier(.2,0,0,1)">
          {heading}
        </TextMorph>
      </h1>
      <div className="heroCopy">
        <p hidden={organization}>
          Know your strengths, choose the right path and build practical skills
          for your next step.
        </p>
        <p hidden={!organization}>
          Skilling, assessments, internships and NEP 2020 support. Pick your
          organization below to see what fits.
        </p>
      </div>
      <div className="actions">
        <a
          className="btn"
          href={organization ? "#education-solutions" : "#our-solutions"}
        >
          Explore Solutions
        </a>
        <a className="btn light" href={url(9)}>
          <TextMorph duration={audienceDuration}>
            {organization ? "Partner With Us" : "Book a Call"}
          </TextMorph>
        </a>
      </div>
    </div>
  );
}
function ProgramFinder() {
  const stage = useHeroReveal("organizations");
  const [selected, choose] = useState(0);
  const schedule = useSchedule(selected);
  const options = [
    "Schools",
    "Colleges",
    "Universities",
    "Corporate Training",
    "Campus Hiring",
    "Awareness Campaigns",
  ];
  const index = [0, 1, 2, 3, 6, 9][selected]!;
  const [, body, , href] = org.programs[index]!;
  const Symbol = programIcons[index]!;
  return (
    <div className="stage finder" ref={stage}>
      <div className="window plannerFrame">
        <div className="bar">
          <i />
          <i />
          <i />
          <b>Program planner</b>
        </div>
        <div className="workspace finderWindow">
          <aside className="choices">
            <b>
              <PanelLeft size={16} />
              TalentGro
            </b>
            {options.map((label, i) => {
              const Icon = [
                School,
                GraduationCap,
                Landmark,
                BookOpen,
                BriefcaseBusiness,
                Megaphone,
              ][i]!;
              return (
                <button
                  key={label}
                  aria-pressed={i === selected}
                  onClick={() => choose(i)}
                >
                  <Icon size={16} color={colors[i]} />
                  {label}
                </button>
              );
            })}
          </aside>
          <div className="canvas">
            <div className="intro" key={selected}>
              <div className="prompt">
                <Symbol size={36} color={colors[selected]} />
              </div>
              <h3>{options[selected]}</h3>
              <p>
                {selected === 3
                  ? "Leadership coaching, AI training and workshops for your team."
                  : body}
              </p>
              <a href={href} className="btn">
                Explore <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <Planner selected={selected} schedule={schedule} />
        </div>
      </div>
      <Participation selected={selected} schedule={schedule} />
    </div>
  );
}
function Organization() {
  const theme = useTheme();
  return (
    <>
      <BorderBeam
        size="md"
        theme={theme}
        colorVariant="colorful"
        strength={0.7}
        duration={7}
        glowSize={0.45}
        style={{ display: "block", width: "100%" }}
      >
        <ProgramFinder />
      </BorderBeam>
      <Partners />
      {sectors.map(({ id, heading, start, end, action }) => (
        <section id={id} key={id}>
          <h2>{heading}</h2>
          <div className="grid">
            {org.programs
              .slice(start, end)
              .map(([name, desc, label, href], i) => {
                return (
                  <a onPointerEnter={trackEdge} href={href} key={name}>
                    <SolutionArt src={organizationArt[start + i]!} />
                    <h3>{name}</h3>
                    <p>{desc}</p>
                    <b>
                      {label}
                      <ArrowRight size={16} />
                    </b>
                  </a>
                );
              })}
          </div>
          {action && (
            <a className="btn" href={org.programs[start]![3]}>
              {action}
            </a>
          )}
        </section>
      ))}
      <Government />
      <Showcase organization={true} />
      <Collaborations />
      <div className="metrics">
        {[
          ["50+", "MoUs Signed"],
          ["200+", "Industry Collaborators"],
          ["100%", "NEP 2020 Aligned"],
          ["10,000+", "Learners Community"],
        ].map(([amount, name], i) => (
          <div key={name}>
            <Friend id={i} />
            <strong>{amount}</strong>
            {name}
          </div>
        ))}
      </div>
      <ReadingShelf organization />
      <Questions />
      <section className="end">
        <div>
          <h2>
            Bring <Ink>TalentGro</Ink> to Your Institution
          </h2>
          <p>
            Book a free consultation for NEP 2020 programmes, internships,
            faculty training or workforce upskilling.
          </p>
          <a className="btn" href={url(9)}>
            Book a Call
          </a>
        </div>
        <RouteArt finale id={2} Icon={Landmark} />{" "}
      </section>
    </>
  );
}
export function App() {
  const path = location.pathname.replace(/\/$/, "");
  const professional =
    path === "/career-counselling" &&
    new URLSearchParams(location.search).get("for") === "professionals";
  const route = professional ? path + "?for=professionals" : path;
  const entry = entries.find((p) => p.path === route);
  if (entry)
    return (
      <Audience.Provider value={institutions.includes(path)}>
        <Header />
        <DirectoryPage entry={entry} />
        <Footer />
      </Audience.Provider>
    );
  if (
    !["", "/organizations", "/docs", "/blog"].includes(path) &&
    !pages.some((page) => page.path === path)
  )
    return <Missing />;
  return /^\/(docs|blog)(\/|$)/.test(location.pathname) ? (
    <Library />
  ) : (
    <Landing />
  );
}
function Landing() {
  const [organization, setOrganization] = useState(isOrganization);
  useSmoothScroll(organization);
  const main = usePageMotion(organization);
  useEffect(() => {
    const sync = () => setOrganization(isOrganization());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    document.title = organization
      ? "TalentGro Global | Organization Programs"
      : "TalentGro Global | From Career Clarity to Real-World Readiness";
  }, [organization]);
  function navigate(next: boolean) {
    history.pushState(null, "", next ? "/organizations" : "/");
    setOrganization(next);
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  return (
    <Audience.Provider value={organization}>
      <Header navigate={navigate} />
      <main ref={main} className={organization ? "org" : undefined}>
        <Hero />
        {organization ? (
          <Organization />
        ) : (
          <>
            <Preview />
            <Partners />
            <section id="our-solutions">
              <h2>
                Our <Ink>Solutions</Ink>
              </h2>
              <div className="grid">
                {individualArt.map((src, i) => (
                  <a onPointerEnter={trackEdge} key={i} href={url(10 + i)}>
                    <SolutionArt src={src} />
                    <h3>{solutions[i * 2]}</h3>
                    <p>{solutions[i * 2 + 1]}</p>
                    <b>
                      {links[10 + i]![0]} <ArrowRight size={16} />
                    </b>
                  </a>
                ))}
              </div>
            </section>
            <Showcase organization={organization} />
            <Collaborations />
            <LearnerStories />
            <ReadingShelf />
            <Questions />
            <section className="end">
              <div>
                <h2>
                  Make Your Next <Ink>Career</Ink> Move!
                </h2>
                <p>
                  Take the AI-powered Career Finder and get your personalised
                  roadmap in under 10 minutes.
                </p>
                <a className="btn" href="/assessments">
                  Let's Get Started
                </a>
              </div>
              <RouteArt finale id={0} Icon={GraduationCap} />{" "}
            </section>
          </>
        )}
      </main>
      <Footer key={String(organization)} />
    </Audience.Provider>
  );
}
