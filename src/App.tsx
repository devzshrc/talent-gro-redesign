import { learners } from "./learnerStories";
import { pressFeedback } from "./lib/pressFeedback";
import {AudienceSwitch} from "./AudienceSwitch";
import { accessLabel } from "./discovery";
import {useServiceGuide} from "./ServiceGuide";
import { ServiceIllustration, SolutionScene } from "./SolutionScenes";
import { MorphLabel } from "./MorphLabel";
import { audienceForService } from "./serviceBrief";
import { DirectoryPage, entries, institutions, cities } from "./Directory";
import { ServiceComparison } from "./StoryExamples";
import { trackEdge } from "./Character";
import { Ink, Missing, Skyline } from "./Details";
import { pages } from "./articles";
import { InitiativeDrawing } from "./OrganizationArt";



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
  Users,
  School,
  GraduationCap,
  Landmark,
  Megaphone,
  BrainCircuit,
} from "lucide-react";
import { links, stories } from "./content.json";
import { photos } from "./photos";
import logo from "./logo.svg";
import "./index.css";
import { DiscoveryMenu, Login } from "./DiscoveryMenu";
import {
  people,
  services,
  searchable,
  audiences,
  enquiryFor,
  homeFor,
  aboutService,
  remember,
  current,
  platforms,
  type Person,
} from "./discovery";
import { DirectionPicker } from "./DirectionPicker";
import "./closing.css";
import { usePageMotion } from "./Journey";
import "./journey.css";
import { Library, ReadingShelf } from "./Library";

import { Horizon } from "./Horizon";
import "./site.css";
import org from "./organization.json";
const audienceDuration = 400;
const Profile = createContext<Person>(people[1]);
const Audience = createContext(false);
const isOrganization = () =>
  location.pathname.replace(/\/$/, "") === "/organizations";
const url = (i: number) => links[i]![1]!;
function Brand() {
  return (
    <a href={useContext(Audience) ? "/organizations" : "/"} className="brand">
      <img src={logo} alt="" />
      TalentGro
    </a>
  );
}
function Header({ contact, audience, onSwitch }: { contact?: string; audience?: Person; onSwitch?: (next: Person) => void }) {
  const organization = useContext(Audience);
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
        if (e instanceof KeyboardEvent) {
          const trigger = ref.current?.querySelector<HTMLButtonElement>('nav button[aria-expanded="true"], .loginMenu button[aria-expanded="true"]');
          if (trigger) {
            set(-1);
            trigger.focus();
            return;
          }
          ref.current?.querySelector<HTMLButtonElement>('.mobile[aria-expanded="true"]')?.focus();
        }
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
    <header ref={ref} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
        set(-1);
        toggle(false);
      }
    }}>
      <Brand />
      <AudienceSwitch organization={organization} onSwitch={onSwitch} />
      <DiscoveryMenu
        key={String(organization)}
        selected={audience}
        contact={contact ?? "/contact-us#enquiry"}
        organization={organization}
        mobile={mobile}
        active={active}
        set={set}
        close={() => {
          toggle(false);
          set(-1);
        }}
      />
      <div className="actions">
        <Login
          active={active}
          set={(i) => {
            toggle(false);
            set(i);
          }}
        />
        <a className="btn contactNav" href={contact ?? "/contact-us#enquiry"}>Contact us</a>
        <button
          className="mobile"
          aria-label="Toggle menu"
          aria-expanded={mobile}
          onClick={() => {
            set(-1);
            toggle(!mobile);
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function LearnerStories() {
  const profile = useContext(Profile);
  const [index, select] = useState(0);
  const ordered =
    "story" in profile
      ? [...learners].sort(
          (a, b) =>
            Number(b.program === stories[profile.story * 3]) -
            Number(a.program === stories[profile.story * 3]),
        )
      : learners;
  const reader = useRef<HTMLDialogElement>(null);
  const { name, program, quote, full, icon } = ordered[index]!;
  function step(delta: number) {
    select((i) => (i + delta + learners.length) % learners.length);
  }
  return (
    <section id="learner-stories" aria-label="Learner Stories">
      <div className="row">
        <h2>
          Learner <Ink>stories</Ink>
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
          {ordered.map((person, i) => (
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
            {ordered.map((person, i) => (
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
          stroke="var(--line)"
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
  const programs = org.programs.slice(6);
  const steps = [
    ["Schools", "Colleges", "Teachers"],
    
    ["Institution", "Students", "Training"],
  ];
  return (
    <section id="government">
      <div className="row">
        <h2>
          For <Ink>Government</Ink> Bodies
        </h2>
        <a
          className="btn"
          href={aboutService(people[6], services(people[6])[selected]!.href)}
        >
          {services(people[6])[selected]!.action} <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="initiatives">
        <div className="initiativeArt">
          <InitiativeDrawing index={selected + 7} />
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
  const person = useContext(Profile);
  const categories = organization
    ? org.tabs
    : [
        "Career guidance",
        "Courses & skills",
        person.id === "professional"
          ? "Jobs & portfolios"
          : person.id === "school"
            ? "Study & portfolios"
            : "Internships",
      ];
  const [tab, set] = useState(
    organization ? audiences(true).indexOf(person) : 0,
  );
  const [opened, show] = useState<number | null>(null);
  const topics = organization
    ? org.faq
    : services(person).reduce<string[][][]>(
        (groups, s) => {
          const group = [0, 1].includes(s.art) ? 0 : s.art === 2 ? 1 : 2;
          groups[group]!.push([s.goal, s.details]);
          return groups;
        },
        [[], [], []],
      );
  const rows = topics[tab]!;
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
        <h2 id="faq-title">Frequently asked questions</h2>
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
              <p>{a}{organization && q?.includes("student data") && (
                <> <a className="privacyLink" href="/privacy-policy">Read the privacy policy</a></>
              )}</p>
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
            {i === 2 &&
              platforms.map(([title, , href]) => (
                <a key={href} href={href}>
                  {title} login
                </a>
              ))}
            {i === 2 && (
              <a href={organization ? "/docs/skill-programs" : "/docs"}>Docs</a>
            )}
            {i === 3 && (
              <p>
                {organization
                  ? "Faculty development for educators. Vocational training and internships for colleges and universities."
                  : "TalentGro Global is a career counselling and skilling platform for students, institutions and working professionals."}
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
            ) : i === 4 ? (
              <>
                {cities.map(city => <a href={city.path} key={city.path}>{city.title}</a>)}
                <a href="https://talentg.io/career-counselling-online-india">Online counselling across India</a>
              </>
            ) : (
              <Links
                start={[19, 25, 28, 34, 40, 55][i]!}
                end={[25, 28, 34, 40, 55, 69][i]!}
              />
            )}
            {name === "Legal & Privacy" && (
              <a href="/verified-credentials">Company registrations and certificates</a>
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
function Partners() {
  return (
    <section className="partners" aria-label="Featured institutions">
      <p className="experienceNote">
        <a href="/collaborations">Meet the <strong>institutions</strong> that work with TalentGro <ArrowUpRight size={14} aria-hidden="true" /></a>
      </p>
      <div className="institutionLogos">
        {photos.slice(0, 6).map((photo) => (
          <img key={photo.src} src={photo.src} alt={photo.alt} decoding="async" />
        ))}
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
    .replace("TalentGro MoU signing ceremony with ", "Agreement signing · ")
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
          const next = (index + (e.key === "ArrowRight" ? 1 : -1) + album.length) % album.length;
          pick(next);
          if (strip.current?.contains(e.target as Node))
            (strip.current.children[next] as HTMLButtonElement)?.focus({preventScroll: true});
        }
      }}
    >
      <div className="albumIntro">
        <h2>How we work with colleges</h2>
        <div className="campusEvidence">
          <h3>From training to internships</h3>
          <p>Colleges work with TalentGro to choose skills for placement training. Students then apply those skills on projects with mentors.</p>
          <a href="/universities?audience=campus">Compare vocational subjects <ArrowRight size={15}/></a>
          <a href="/internship?audience=campus">Plan group internships <ArrowRight size={15}/></a>
        </div>
        <a className="btn" href={enquiryFor(people[4], "Institutional collaboration")}>
          Ask about collaboration <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="albumStage" {...swipe}>
        <button
          className="cover"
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
        <div className="film" role="group" aria-label="Collaboration photos" ref={strip}>
          {album.map((pic, i) => (
            <button
              key={pic.src}
              aria-label={pic.alt}
              aria-pressed={i === index}
              tabIndex={i === index ? 0 : -1}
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
    heading: "School and campus programs",
    start: 0,
    end: 3,
  },
  {
    id: "companies",
    heading: "Corporate training",
    start: 3,
    end: 6,
    action: "Explore corporate training",
  },
];
function Hero({ pick }: { pick: (person: Person) => void }) {
  const person = useContext(Profile);
  const organization = useContext(Audience);
  function explore(next: Person) {
    pick(next);
    requestAnimationFrame(() => {
      const section = document.getElementById("our-solutions");
      section?.focus({ preventScroll: true });
      section?.scrollIntoView({ block: "start" });
    });
  }
  return (
    <div className="hero">
      <Horizon organization={organization} />
      <h1>
        <TextMorph duration={audienceDuration} respectReducedMotion>
          {organization ? "Help learners" : "Choose a career path."}
        </TextMorph>
        <br />
        <em><TextMorph duration={audienceDuration} respectReducedMotion>
          {organization ? "build real skills." : "Build real skills."}
        </TextMorph></em>
      </h1>
      <p className="heroIntro">
        {organization
          ? "Arrange teacher workshops for your school or college. Ask about campus training and internships."
          : "Explore career guidance, courses and internships for your stage."}
      </p>
      <DirectionPicker selected={person} onSelect={explore} />
    </div>
  );
}
function ProgramFinder() {
  const person = useContext(Profile);
  const [audience, select] = useState(person);
  return (
    <div className="programChooser">
      <div className="localFilters" role="group" aria-label="Organization type">
        {audiences(true).map(p => (
          <button key={p.id} aria-pressed={p.id === audience.id} onClick={() => select(p)}>{p.nav}</button>
        ))}
      </div>
      <ServiceComparison key={audience.id} person={audience} />
      <a className="guideSource" href={homeFor(audience) + "#our-solutions"}>All options for {audience.nav.toLowerCase()} <ArrowRight size={15} /></a>
    </div>
  );
}
// Allow headings to wrap at normal spaces, including beside the ink underline.
function MorphWords({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <span key={index}>{index > 0 && " "}<MorphLabel phrase>{word}</MorphLabel></span>
  ));
}

function Options({ pick }: { pick: (person: Person) => void }) {
  const person = useContext(Profile);
  const organization = "planner" in person;
  const {items,filters,goal,headline,summary}=useServiceGuide(person);
  return (
    <section id="our-solutions" tabIndex={-1} aria-labelledby="scopeTitle">
      <div className="scopeHeading">
        <h2 id="scopeTitle"><MorphWords text={headline} /></h2>
        <label className="optionsAudience">
          <select aria-label="Show services for" value={person.id} onChange={(event) => {
            const next = people.find(p => p.id === event.target.value);
            if (next) pick(next);
          }}>
            {audiences(organization).map(group => <option key={group.id} value={group.id}>{group.nav}</option>)}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </label>
      </div>
      <p className="guideSummary">{summary}</p>
      {filters}
      <div className="featuredServices">
        {items.slice(0, goal==="All"?3:items.length).map((s) => (
          <a {...pressFeedback} key={s.href} href={aboutService(person, s.href)} onClick={() => remember(person)}>
            <SolutionScene href={s.href} />
            <div>
              <small data-live={s.status === "Available now"}>{accessLabel(person,s)}</small>
              <h3>{s.name} <ArrowUpRight size={20} aria-hidden="true" /></h3>
              <p>{s.goal}</p>
            </div>
          </a>
        ))}
      </div>
      {goal==="All" && items.length > 3 && (
        <div key={person.id} className="moreServices" role="group" aria-label="Other services">
          <div>
            {items.slice(3).map((s) => (
              <a {...pressFeedback} key={s.href} href={aboutService(person, s.href)} onClick={() => remember(person)}>
                <ServiceIllustration href={s.href} />
                <span>{s.name}<small>{accessLabel(person,s)}</small></span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      )}
      <div className="nextLinks">
        <a href="#walkthrough">{person.exampleLink} <ArrowRight size={16} aria-hidden="true" /></a>
        <a href={enquiryFor(person)}>{person.ask} <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
function ClosingMessage() {
  const person = useContext(Profile);
  return (
    <div>
      <h2>
        <MorphWords text={person.closingStart} />{" "}<Ink><MorphLabel>{person.highlight}</MorphLabel></Ink>
        {person.closingEnd === "?" ? "?" : <>{" "}<MorphWords text={person.closingEnd} /></>}
      </h2>
      <p>{person.closingCopy}</p>
      <a
        className="btn"
        href={person.destination ? aboutService(person, person.destination) : enquiryFor(person)}
        onClick={() => remember(person)}
      >
        <MorphLabel phrase>{person.goal}</MorphLabel>
      </a>
    </div>
  );
}
function Organization({ pick }: { pick: (person: Person) => void }) {
  const person = useContext(Profile);
  return (
    <>
      <Partners />
      <Options pick={pick} />
      <Showcase profile={person.id} key={"walk-" + person.id} />
      <div className="programIndex">
        <details>
          <summary>Compare programs by organization <Plus /></summary>
          <ProgramFinder key={person.id} />
        </details>
      {sectors.map(({ id, heading, start, end, action }) => (
        <details key={id}>
          <summary>{heading} <Plus /></summary>
          <section id={id}>
          <div className="grid">
            {org.programs
              .slice(start, end)
              .map(([name, desc, label, href], i) => {
                return (
                  <a
                    onPointerEnter={trackEdge}
                    href={
                      start === 3
                        ? aboutService(people[5], services(people[5])[i]!.href)
                        : aboutService(i === 0 ? people[3] : people[4], href!)
                    }
                    key={name}
                  >
                    <SolutionScene href={href!} />
                    <h3>{name}</h3>
                    <p>{desc}</p>
                    <b>
                      {start === 3
                        ? services(people[5])[i]!.action
                        : [
                            "View school programs",
                            "View college programs",
                            "Compare subjects",
                          ][i]}
                      <ArrowRight size={16} />
                    </b>
                  </a>
                );
              })}
          </div>
          {action && (
            <a className="btn" href={start === 3 ? aboutService(people[5], "/corporates") : org.programs[start]![3]}>
              {action}
            </a>
          )}
          </section>
        </details>
      ))}
        <details>
          <summary>Government enquiries <Plus /></summary>
          <Government />
        </details>
      </div>
      <Collaborations />
      <div className="metrics">
        {[
          ["2023", "Year founded"],
          ["14", "Internship fields"],
          ["3", "Internship formats"],
          ["3", "Learning platforms"],
        ].map(([amount, name], i) => (
          <div key={name}>
            <Friend id={i} />
            <strong>{amount}</strong>
            {name}
          </div>
        ))}
      </div>
      <ReadingShelf organization />
      <Questions key={"faq-" + person.id} />
      <section className="end">
        <ClosingMessage />
        <InitiativeDrawing index={10} />{" "}
      </section>
    </>
  );
}
export function App() {
  const path = location.pathname.replace(/\/$/, "");
  const professional =
    path === "/career-counselling" &&
    (new URLSearchParams(location.search).get("for") === "professionals" ||
      current(false).id === "professional");
  const route = professional ? path + "?for=professionals" : path;
  const explicit = people.find(
    (p) => p.id === new URLSearchParams(location.search).get("audience"),
  );
  const requested = audienceForService(route, explicit ?? current(institutions.includes(path))) ?? explicit;
  const service = requested && searchable(requested).find((s) => s.href === route);
  const entry = entries.find((p) => p.path === route);
  if (entry)
    return (
      <Audience.Provider
        value={requested ? "planner" in requested : institutions.includes(path)}
      >
        <Header audience={requested} contact={path === "/contact-us" ? "#enquiry" : requested ? enquiryFor(requested, service?.name ?? entry.title) : undefined} />
        <DirectoryPage entry={entry} audience={requested} />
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
  const [person, change] = useState(() => current(isOrganization()));
  function pick(next: Person) {
    const org = "planner" in next;
    const destination = homeFor(next) + "#our-solutions";
    if (organization !== org || location.hash !== "#our-solutions") history.pushState(null, "", destination);
    else history.replaceState(null, "", destination);
    remember(next);
    setOrganization(org);
    change(next);
  }
  const main = usePageMotion(organization, person.id);
  useEffect(() => {
    function revealSection() {
      const section = document.getElementById(location.hash.slice(1));
      if (!section) return;
      const parent = section.closest("details");
      if (parent) parent.open = true;
      section.scrollIntoView({ behavior: "instant" });
    }
    revealSection();
    window.addEventListener("hashchange", revealSection);
    return () => window.removeEventListener("hashchange", revealSection);
  }, []);
  useEffect(() => {
    if (new URLSearchParams(location.search).has("audience"))
      remember(person);
  }, [person]);
  useEffect(() => {
    const sync = () => {
      const org = isOrganization();
      setOrganization(org);
      change(current(org));
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    document.title = new URLSearchParams(location.search).has("audience")
      ? person.nav + " | TalentGro Global"
      : "TalentGro Global | Career guidance and practical skills";
  }, [person]);
  return (
    <Profile.Provider value={person}>
      <Audience.Provider value={organization}>
        <Header onSwitch={next => {
          setOrganization("planner" in next);
          change(next);
        }} audience={person} contact={new URLSearchParams(location.search).has("audience") || organization ? enquiryFor(person) : undefined} />
        <main ref={main} className={organization ? "org" : undefined}>
          <Hero pick={pick} />
          {organization ? (
            <Organization pick={pick} />
          ) : (
            <>
              <Partners />
              <Options pick={pick} />
              <Showcase profile={person.id} key={"walk-" + person.id} />
              <Collaborations />
              <LearnerStories key={"stories-" + person.id} />
              <ReadingShelf />
              <Questions key={"faq-" + person.id} />
              <section className="end">
                <ClosingMessage />
                <RouteArt finale id={0} Icon={GraduationCap} />{" "}
              </section>
            </>
          )}
        </main>
        <Footer key={String(organization)} />
      </Audience.Provider>
    </Profile.Provider>
  );
}
