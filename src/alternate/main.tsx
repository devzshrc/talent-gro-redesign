import { createRoot } from "react-dom/client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Plus,
  Expand,
  Pause,
  Play,
  Quote,
} from "lucide-react";
import {
  aboutService,
  audiences,
  enquiryFor,
  remember,
  services,
  type Person,
} from "../discovery";
import { serviceName } from "../v3/serviceName";
import { learners } from "../learnerStories";
import { photos } from "../photos";
import student from "../v3/student.jpg";
import college from "../v3/college.jpg";
import professional from "../v3/professional.jpg";
import school from "../v3/school.jpg";
import campus from "../v3/campus.jpg";
import team from "../v3/team.jpg";
import training from "../v3/training.jpg";
import fair from "../v3/sessions/career-fair.webp";
import workshop from "../v3/sessions/workshop.webp";
import internship from "../v3/sessions/internship.webp";
import teachers from "../v3/sessions/teacher-training.webp";
import university from "../v3/sessions/vocational-session.webp";
import corporate from "../v3/sessions/corporate-training.webp";
import "./style.css";

const org = location.pathname.replace(/\/$/, "").endsWith("/organizations");
const profiles = audiences(org);
const pictures = {
  school: student,
  college,
  professional,
  schools: school,
  campus,
  employer: team,
  government: training,
};
const short = {
  school: "School",
  college: "College",
  professional: "Work",
  schools: "Schools",
  campus: "Campus",
  employer: "Employers",
  government: "Government",
};
const sessions = org
  ? ([
      [teachers, "Teacher workshop", "Shemrock World School"],
      [university, "Vocational training", "Geeta University"],
      [corporate, "Team problem-solving", "Corporate workshop"],
    ] as const)
  : ([
      [fair, "Career fair", "Unison International School"],
      [workshop, "Paper modelling workshop", "JIET"],
      [internship, "Campus internship", "OSGU"],
    ] as const);
const category = org ? "Programs" : "Services";
const links = [
  [category, "#services"],
  ["Gallery", "#gallery"],
  ["Reviews", "#reviews"],
  ["FAQ", "#faq"],
] as const;

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="TalentGro home">
      <svg width="30" viewBox="0 0 36 36" aria-hidden="true">
        <path
          fill="currentColor"
          d="M1 5h33l-5 7H19l-6 19H5l6-19H1zm21 10h12l-5 16H17z"
        />
      </svg>
      TalentGro
    </a>
  );
}
function Nav({ contact }: { contact: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const outside = (e: globalThis.PointerEvent) => {
      if (e.target instanceof Element && !e.target.closest("header"))
        setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  const [floating, setFloating] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => setFloating(scrollY > 32);
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className={floating || open ? "raised" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <Logo />
      <div className="switch">
        <a href="/v2" aria-current={!org ? "page" : undefined}>
          Individuals
        </a>
        <a href="/v2/organizations" aria-current={org ? "page" : undefined}>
          Organizations
        </a>
      </div>
      <button
        className="menu"
        ref={toggle}
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-controls="navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="navigation" data-open={open}>
        {links.map(([name, url]) => (
          <a href={url} key={url}>
            {name}
          </a>
        ))}
        <a href={contact} className="btn">
          Contact us
        </a>
      </nav>
    </header>
  );
}

function illuminate(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget,
    r = el.getBoundingClientRect();
  el.style.setProperty("--x", e.clientX - r.left + "px");
  el.style.setProperty("--y", e.clientY - r.top + "px");
}
function Beams({ prefix }: { prefix: string }) {
  return (
    <div className="sky" aria-hidden="true">
      <div className="light" />
      <div className="dots" />
      <svg
        viewBox="0 0 1440 640"
        preserveAspectRatio="none"
        style={{ stroke: "url(#" + prefix + "spectrum)" }}
      >
        <defs>
          <linearGradient id={prefix + "spectrum"}>
            <stop stopColor="var(--a)" />
            <stop offset=".45" stopColor="var(--b)" stopOpacity=".09" />
            <stop offset=".59" stopColor="var(--a)" stopOpacity=".1" />
            <stop offset="1" stopColor="var(--b)" />
          </linearGradient>
        </defs>
        {Array.from({ length: 24 }, (_, i) => (
          <g key={i}>
            <path
              id={prefix + "ray" + i}
              d={`M-10 ${222 + i * 12} C310 ${270 + i * 14} 340 ${750 - i * 6} 770 ${550 + i * 3} S1190 ${240 + i * 16} 1450 ${300 + i * 12}`}
            />
            {i % 4 === 0 && (
              <use
                href={"#" + prefix + "ray" + i}
                style={{ animationDelay: -i * 1.27 + "s" }}
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
function Hero({
  pick,
  contact,
}: {
  pick: (p: Person) => void;
  contact: string;
}) {
  return (
    <section className="hero" onPointerMove={illuminate}>
      <Beams prefix="hero" />
      <div className="wrap">
        <h1>
          {org ? "Bring practical learning" : "Turn your interests"}
          <br />
          {org ? "to " : "into "}
          <mark>{org ? "your team." : "a career."}</mark>
        </h1>
        <p>
          {org
            ? "Plan workshops for teachers, internships for students and leadership training for managers."
            : "Choose subjects with a counsellor, try a mentored internship or learn a skill for your next role."}
        </p>
        <div className="actions">
          <a className="btn" href="#services">
            Explore {category.toLowerCase()} <ArrowRight size={17} />
          </a>
          <a className="btn ghost" href={contact}>
            {org ? "Discuss a program" : "Ask a question"}
          </a>
        </div>
        <div className="photos" aria-label="Choose your audience" role="group">
          {profiles.map((p) => (
            <a
              key={p.id}
              href={"?audience=" + p.id + "#services"}
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey || e.shiftKey) return;
                e.preventDefault();
                pick(p);
                const section = document.getElementById("services");
                section?.focus({ preventScroll: true });
                section?.scrollIntoView();
              }}
              className="focus-card"
            >
              <img src={pictures[p.id]} alt="" />
              <span>
                {p.nav}
                <ArrowUpRight size={20} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  const [paused, pause] = useState(false);
  return (
    <section className="partners wrap" aria-label="Our partners">
      <a href="/collaborations">
        Our partners <ArrowUpRight size={16} />
      </a>
      <div className="marquee" data-paused={paused}>
        {[0, 1].map((n) => (
          <div key={n} aria-hidden={n === 1}>
            {photos.slice(0, 12).map(({ src, alt }) => (
              <img key={src} src={src} alt={alt} />
            ))}
          </div>
        ))}
      </div>
      <button
        onClick={() => pause(!paused)}
        aria-label={paused ? "Play partner logos" : "Pause partner logos"}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </section>
  );
}

function Programs({
  profile,
  pick,
}: {
  profile: Person;
  pick: (p: Person) => void;
}) {
  const tabs = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const list = services(profile);
  return (
    <section className="block wrap" id="services" tabIndex={-1}>
      <h2>{org ? "Programs for your organization" : "Where are you today?"}</h2>
      <div
        className="tabs"
        role="tablist"
        ref={tabs}
        aria-label="Choose your audience"
      >
        {profiles.map((p, i) => (
          <button
            key={p.id}
            id={p.id}
            role="tab"
            aria-selected={p === profile}
            tabIndex={p === profile ? 0 : -1}
            aria-controls="options"
            onClick={() => pick(p)}
            onKeyDown={(e) => {
              const last = profiles.length - 1;
              const target = (
                {
                  ArrowLeft: i ? i - 1 : last,
                  ArrowRight: i === last ? 0 : i + 1,
                  Home: 0,
                  End: last,
                } as Record<string, number>
              )[e.key];
              if (target === undefined) return;
              e.preventDefault();
              pick(profiles[target]!);
              tabs.current?.querySelectorAll("button")[target]?.focus();
            }}
          >
            {p === profile && (
              <motion.span
                layoutId="selection"
                transition={{ type: "spring", bounce: 0.14, duration: 0.38 }}
              />
            )}
            <b>{short[p.id]}</b>
          </button>
        ))}
      </div>
      <div id="options" role="tabpanel" aria-labelledby={profile.id}>
        <motion.div
          className="stack"
          key={profile.id}
          initial={reduced ? false : { opacity: 0.4, y: 12, scale: 0.988 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.28 }}
        >
          <div className="intro">
            <h3>{profile.heading}</h3>
            <p>{profile.copy}</p>
            <a className="btn" href={enquiryFor(profile)}>
              {org ? "Discuss your needs" : "Ask about options"}
              <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="options-list">
            {list.map((s) => (
              <a
                onPointerMove={illuminate}
                key={s.href}
                href={aboutService(profile, s.href)}
              >
                {serviceName(s)}
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Gallery() {
  const [index, setIndex] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  function move(n: number) {
    setIndex((i) => (i + n + sessions.length) % sessions.length);
  }
  const [image, title, place] = sessions[index]!;
  return (
    <section className="block wrap" id="gallery">
      <h2>{org ? "Inside our training sessions" : "Learning in action"}</h2>
      <div className="bento">
        {sessions.map(([src, name, venue], i) => (
          <button
            key={src}
            onClick={() => {
              setIndex(i);
              viewer.current?.showModal();
            }}
          >
            <img loading="lazy" src={src} alt="" />
            <span>
              {name}
              <small>{venue}</small>
            </span>
            <Expand size={18} />
          </button>
        ))}
      </div>
      <dialog
        ref={viewer}
        aria-label="Session photos"
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <button
          className="close"
          aria-label="Close gallery"
          onClick={() => viewer.current?.close()}
        >
          <X />
        </button>
        <img key={image} src={image} alt={title} />
        <div className="controls">
          <button aria-label="Previous photo" onClick={() => move(-1)}>
            <ChevronLeft />
          </button>
          <span aria-live="polite">
            {title}
            <small>{place}</small>
          </span>
          <button aria-label="Next photo" onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </div>
      </dialog>
    </section>
  );
}

function Reviews() {
  const [i, set] = useState(0);
  const entry = learners[i]!;
  return (
    <section className="block wrap review" id="reviews">
      <div>
        <h2>From our interns</h2>
        <a href="/reviews">
          Read all reviews <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="testimonial">
        <Quote aria-hidden="true" />
        <figure key={i} aria-live="polite">
          <blockquote>{entry.quote}</blockquote>
          <figcaption>
            {entry.name}
            <small>{entry.program}</small>
          </figcaption>
        </figure>
        <div className="controls">
          <button
            aria-label="Previous review"
            onClick={() => set((i + learners.length - 1) % learners.length)}
          >
            <ChevronLeft />
          </button>
          <button
            aria-label="Next review"
            onClick={() => set((i + 1) % learners.length)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

function Page() {
  const [chosen, choose] = useState(
    profiles.some(
      (p) => p.id === new URLSearchParams(location.search).get("audience"),
    ),
  );
  const [profile, set] = useState(
    () =>
      profiles.find(
        (p) => p.id === new URLSearchParams(location.search).get("audience"),
      ) ?? profiles[org ? 0 : 1]!,
  );
  const contact = chosen ? enquiryFor(profile) : "/contact-us#enquiry";
  function pick(p: Person) {
    set(p);
    remember(p);
    const url = new URL(location.href);
    url.searchParams.set("audience", p.id);
    history.replaceState(null, "", url);
    choose(true);
  }
  return (
    <div id="top" className={org ? "org" : "ind"}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav contact={contact} />
      <main id="main">
        <Hero pick={pick} contact={contact} />
        <Partners />
        <Programs profile={profile} pick={pick} />
        <Gallery />
        <Reviews />
        <section className="block wrap faq" id="faq">
          <h2>{org ? "Program questions" : "Common questions"}</h2>
          <div key={profile.id}>
            {services(profile).map((s) => (
              <details key={s.href}>
                <summary>
                  {s.goal}
                  <Plus size={20} />
                </summary>
                <p>{s.details}</p>
                <a href={aboutService(profile, s.href)}>
                  {serviceName(s)} <ArrowUpRight size={16} />
                </a>
              </details>
            ))}
          </div>
        </section>
        <section className="closing" onPointerMove={illuminate}>
          <Beams prefix="closing" />
          <h2>
            {org ? "Plan your next program." : "What do you want to try?"}
          </h2>
          <a className="btn" href={contact}>
            {org ? "Contact our team" : "Ask TalentGro"}{" "}
            <ArrowRight size={17} />
          </a>
        </section>
      </main>
      <footer className="wrap">
        <Logo />
        <a href="/about-us">About</a>
        <a href="/blog">Blog</a>
        <a href="/collaborations">Partners</a>
        <a href="/privacy-policy">Privacy</a>
        <a href="/terms-and-conditions">Terms</a>
        <a href="mailto:contact@talentgroglobal.com">
          contact@talentgroglobal.com
        </a>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("edition")!).render(
  <MotionConfig reducedMotion="user">
    <Page />
  </MotionConfig>,
);
