import { FinderFriends } from "./FinderFriends";
import { RouteLines } from "./RouteLines";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Plus, Search } from "lucide-react";
import {
  aboutService,
  accessLabel,
  audiences,
  enquiryFor,
  homeFor,
  people,
  remember,
  services,
  type Person,
} from "../discovery";
import { pages } from "../articles";
import { learners } from "../learnerStories";
import { photos } from "../photos";
import { press } from "../press";
import { comparisons } from "../StoryExamples";
import { walks } from "../walks";
import { SiteLink as Link } from "../SiteLink";
import { HeroServiceTable } from "./ServiceFinder";
import {
  CareerCompassIcon,
  CollegeFinderIcon,
  CoursesBookIcon,
  InternshipBriefcaseIcon,
  ResumeDocIcon,
  SchoolCampusIcon,
  ServiceSvgIcon,
  StartupRocketIcon,
} from "./CustomIcons";

/* ---------- Interactive Feature Mockups (HubSpot Orange Primary) ---------- */

function SchoolLearnerMockup() {
  const [tab, setTab] = useState(0);
  const tabs = [
    {
      label: "TG Career SPACE",
      tag: "₹2,400 + GST · Class 6+",
      rows: [
        ["Strengths", "12 dimensions", "What comes naturally"],
        ["Personality", "Holistic view", "How you think & work"],
        ["Career Interests", "2 study paths", "India or study abroad"],
        ["Aptitude", "Classes 6–12", "Words, numbers & shapes"],
      ],
      href: "/assessments",
    },
    {
      label: "Counselling",
      tag: "45-min video call",
      rows: [
        ["With Career SPACE", "₹5,500 + GST", "Assessment + 1-on-1 call"],
        ["Call Only", "₹3,100 + GST", "If you already have reports"],
        ["Subject Choice", "Class 9–12", "Streams & entrance routes"],
        ["Parent Review", "Clear plan", "Next steps after the call"],
      ],
      href: "/career-counselling",
    },
    {
      label: "Future Founders",
      tag: "Classes 6–12",
      rows: [
        ["Idea Framing", "Mentor-led", "Spot a real problem"],
        ["Prototype", "Hands-on", "Try your first concept"],
        ["Mentor Pitch", "Live feedback", "Present to a panel"],
        ["Study Abroad", "Optional path", "Country & college shortlist"],
      ],
      href: "/school-courses",
    },
  ] as const;

  const active = tabs[tab]!;

  return (
    <div className="wl-mock-card">
      <div className="wl-mock-head">
        <div
          className="wl-mock-tabs"
          role="tablist"
          aria-label="School student previews"
        >
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              aria-selected={i === tab}
              className={i === tab ? "is-active" : ""}
              onClick={() => setTab(i)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="wl-mock-pill wl-pill-hs">{active.tag}</span>
      </div>
      <div className="wl-mock-rows" key={tab}>
        {active.rows.map(([left, mid, right]) => (
          <div className="wl-mock-row" key={left}>
            <span className="wl-mock-dot wl-dot-hs" aria-hidden="true" />
            <strong>{left}</strong>
            <span className="wl-mock-meta">{mid}</span>
            <span className="wl-mock-val">{right}</span>
          </div>
        ))}
      </div>
      <div className="wl-mock-foot">
        <span>For school students &amp; parents</span>
        <Link href={aboutService(people[0], active.href)}>
          Open {active.label} <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function CollegeLearnerMockup() {
  const [tab, setTab] = useState(0);
  const tabs = [
    {
      label: "Internships",
      badge: "Apply directly",
      items: [
        ["Online Format", "Remote mentor reviews", "Available now"],
        ["Hybrid Format", "Flexible campus mix", "Available now"],
        ["In-Person Format", "Hands-on workplace", "Available now"],
        ["14 Fields", "Real project proof", "Credit check"],
      ],
      href: "/internship",
    },
    {
      label: "Skill Courses",
      badge: "Live classes",
      items: [
        ["AI & Automation", "Practical assignments", "Available now"],
        ["Digital Marketing", "Campaign execution", "Available now"],
        ["Sales & Communication", "Workplace fluency", "Available now"],
        ["Startup Launchpad", "Prototype & pitch", "Available now"],
      ],
      href: "/college-courses",
    },
    {
      label: "Free Tools",
      badge: "₹0 · Free",
      items: [
        ["College Finder", "Fees, exams & rankings", "Free"],
        ["Resume Builder", "Clean PDF download", "Free"],
        ["Study Abroad", "Shortlists & guidance", "Available now"],
        ["TG Career SPACE", "4 college paths", "₹2,400 + GST"],
      ],
      href: "/university-finder",
    },
  ] as const;

  const active = tabs[tab]!;

  return (
    <div className="wl-mock-card">
      <div className="wl-mock-head">
        <div
          className="wl-mock-tabs"
          role="tablist"
          aria-label="College student previews"
        >
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              aria-selected={i === tab}
              className={i === tab ? "is-active" : ""}
              onClick={() => setTab(i)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="wl-mock-pill wl-pill-hs">{active.badge}</span>
      </div>
      <div className="wl-mock-rows" key={tab}>
        {active.items.map(([title, sub, status]) => (
          <div className="wl-mock-row" key={title}>
            <span className="wl-mock-dot wl-dot-hs" aria-hidden="true" />
            <strong>{title}</strong>
            <span className="wl-mock-meta">{sub}</span>
            <span className="wl-mock-badge">{status}</span>
          </div>
        ))}
      </div>
      <div className="wl-mock-foot">
        <span>For college &amp; university students</span>
        <Link href={aboutService(people[1], active.href)}>
          Open {active.label} <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function ProfessionalMockup() {
  const [preset, setPreset] = useState(0);
  const presets = [
    {
      label: "Upskill for Work",
      href: "/professional-courses",
      steps: [
        ["Automation & AI", "Practical tools for daily workflows"],
        ["Digital Marketing", "Strategy & measurable campaigns"],
        ["Sales Mastery", "Client conversations & pipeline"],
        ["Communication", "Clear executive & team delivery"],
      ],
    },
    {
      label: "Switch Roles",
      href: "/career-counselling?for=professionals",
      steps: [
        ["Clarify your move", "India or international career path"],
        ["TG Career SPACE", "Strengths & personality baseline"],
        ["45-min counselling", "Discuss realistic transition steps"],
        ["Resume Builder", "Polish your résumé & download PDF"],
      ],
    },
  ] as const;

  const active = presets[preset]!;

  return (
    <div className="wl-mock-card">
      <div className="wl-mock-head">
        <div
          className="wl-mock-tabs"
          role="tablist"
          aria-label="Working professional tracks"
        >
          {presets.map((p, i) => (
            <button
              key={p.label}
              type="button"
              role="tab"
              aria-selected={i === preset}
              className={i === preset ? "is-active" : ""}
              onClick={() => setPreset(i)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <span className="wl-mock-pill wl-pill-hs">Career growth</span>
      </div>
      <div className="wl-mock-rows" key={preset}>
        {active.steps.map(([k, v], idx) => (
          <div className="wl-mock-row" key={k}>
            <span className="wl-mock-index">0{idx + 1}</span>
            <strong>{k}</strong>
            <span className="wl-mock-val">{v}</span>
          </div>
        ))}
      </div>
      <div className="wl-mock-foot">
        <span>For working professionals</span>
        <Link href={aboutService(people[2], active.href)}>
          Open {active.label.toLowerCase()}{" "}
          <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

/* ---------- Individuals Landing Page (HubSpot Orange Primary) ---------- */

export function WavelengthIndividualsPage({
  person,
  onSelectAudience,
  onOpenSearch,
  onQuickFinish,
}: {
  person: Person;
  onSelectAudience: (next: Person) => void;
  onOpenSearch: () => void;
  onQuickFinish: (
    p: Person,
    s: ReturnType<typeof services>[number],
  ) => void;
}) {
  const learnerGroups = audiences(false);
  const [bentoRole, setBentoRole] = useState(1);
  const [activeWalkStep, setActiveWalkStep] = useState(0);
  const [compareIdx, setCompareIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const bentoPerson = learnerGroups[bentoRole] ?? learnerGroups[1]!;
  const personServices = services(person);
  const walk = walks[person.id];
  const safeWalkIdx = Math.min(activeWalkStep, walk.steps.length - 1);
  const walkStep = walk.steps[safeWalkIdx]!;

  const [compareQuestion, ...compareOptions] = comparisons[person.id];
  const safeCompareIdx = Math.min(compareIdx, compareOptions.length - 1);
  const comparedHref = compareOptions[safeCompareIdx]![1];
  const comparedService =
    personServices.find((s) => s.href === comparedHref) ?? personServices[0]!;

  const campusPhotos = [
    ["School", "Student workshops", press.find(([t]) => t === "School")![1]],
    ["College", "Campus sessions", press.find(([t]) => t === "College")![1]],
    [
      "Internship",
      "Internship projects",
      press.find(([t]) => t === "Internship")![1],
    ],
  ] as const;

  const learnerResources = [pages[0]!, pages[1]!, pages[4]!];

  const featuredStories = [
    {
      story: learners[0]!,
      badge: "Digital Marketing Internship",
      accent: "#ff5c35",
    },
    {
      story: learners[2]!,
      badge: "Internship Experience",
      accent: "#ffdd03",
    },
    {
      story: learners[5]!,
      badge: "Learner Outcome",
      accent: "#63f6b5",
    },
  ];

  const institutionLogos = photos.slice(0, 14);

  return (
    <main id="main-content" className="wl-page wl-hubspot">
      <RouteLines />
      {/* 1. EXPRESSIVE LEARNER HERO (HUBSPOT ORANGE PRIMARY) */}
      <section className="wl-hero" aria-label="Individual service finder">
        <div className="wl-hero-frame">
          <div className="wl-hero-stage">
            <FinderFriends />
            <div className="wl-hero-copy">
              <h1>
                Career guidance and{" "}
                <span className="wl-hs-highlight">practical skills</span>
              </h1>
              <p>
                Choose subjects from Class 6 onwards, find a college internship or build skills for work.
              </p>
              <div className="wl-hero-actions">
                <a className="wl-btn-primary" href="#service-finder">
                  Explore services{" "}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="wl-btn-outline"
                  onClick={onOpenSearch}
                >
                  <Search size={15} aria-hidden="true" />
                  Search all services
                  <kbd>⌘K</kbd>
                </button>
              </div>
            </div>
          </div>

          {/* Centerpiece HubSpot-Orange Hero Service Dashboard */}
          <HeroServiceTable
            organization={false}
            activePerson={person}
            onSelectAudience={(next) => {
              onSelectAudience(next);
              setActiveWalkStep(0);
              setCompareIdx(0);
              setOpenFaq(0);
            }}
            onQuickFinish={onQuickFinish}
          />
        </div>
      </section>

      {/* 2. TRUSTED MARQUEE */}
      <section
        className="wl-trusted"
        aria-label="Collaborating schools and universities"
      >
        <div className="wl-trusted-center wl-container">
          <div className="wl-trusted-head">
            <span>Workshops &amp; campus sessions across India</span>
            <Link href="/collaborations">
              All collaborations <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="wl-marquee">
            <div className="wl-marquee-track">
              {[...institutionLogos, ...institutionLogos].map((p, i) => (
                <img
                  key={p.src + "-" + i}
                  src={p.src}
                  alt={i < institutionLogos.length ? p.alt : ""}
                  aria-hidden={i >= institutionLogos.length}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE LEARNER STAGES */}
      <section className="wl-section wl-container" id="learner-paths">
        <div className="wl-sec-header">
          <h2>
            Clear paths for <strong>every stage</strong>
          </h2>
          <p>
            See transparent pricing, eligibility, and free tools before you
            commit.
          </p>
        </div>

        <div className="wl-feature-stack">
          <article className="wl-feature-card">
            <div className="wl-feature-visual wl-bg-hubspot">
              <SchoolLearnerMockup />
            </div>
            <div className="wl-feature-body">
              <div className="wl-feature-tag">
                <span className="wl-tag-svg">
                  <CareerCompassIcon size={22} />
                </span>
                <span>School Students · Class 6+</span>
              </div>
              <h3>Choose subjects with clarity</h3>
              <p>
                Map strengths and aptitude with TG Career SPACE, talk to a
                counsellor, or pitch a prototype in Future Founders.
              </p>
              <div className="wl-feature-links">
                <Link href={aboutService(people[0], "/assessments")}>
                  TG Career SPACE <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href={aboutService(people[0], "/career-counselling")}>
                  Career counselling{" "}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          <article className="wl-feature-card wl-feature-reverse">
            <div className="wl-feature-body">
              <div className="wl-feature-tag">
                <span className="wl-tag-svg">
                  <InternshipBriefcaseIcon size={22} />
                </span>
                <span>College &amp; University Students</span>
              </div>
              <h3>Internships and real project proof</h3>
              <p>
                Apply directly across 14 fields, join live skill courses, or use
                our free College Finder and Resume Builder.
              </p>
              <div className="wl-feature-links">
                <Link href={aboutService(people[1], "/internship")}>
                  Internships <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href={aboutService(people[1], "/college-courses")}>
                  Live courses <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wl-feature-visual wl-bg-peach">
              <CollegeLearnerMockup />
            </div>
          </article>

          <article className="wl-feature-card">
            <div className="wl-feature-visual wl-bg-amber-soft">
              <ProfessionalMockup />
            </div>
            <div className="wl-feature-body">
              <div className="wl-feature-tag">
                <span className="wl-tag-svg">
                  <CoursesBookIcon size={22} />
                </span>
                <span>Working Professionals</span>
              </div>
              <h3>Practical skills for your next role</h3>
              <p>
                Learn automation, marketing, sales, and communication, refine
                your résumé for free, or book a 1-on-1 counselling call.
              </p>
              <div className="wl-feature-links">
                <Link href={aboutService(people[2], "/professional-courses")}>
                  Browse courses <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href={aboutService(people[2], "/resume-builder")}>
                  Free résumé builder{" "}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 4. CLEAN 4-CARD BENTO OVERVIEW */}
      <section className="wl-section wl-container">
        <div className="wl-sec-header wl-sec-centered">
          <h2>Everything you need in one place</h2>
          <p>Assessments, free tools, live courses, and internships.</p>
        </div>

        <div className="wl-bento-grid">
          <div className="wl-bento-card wl-span-3">
            <div className="wl-bento-top">
              <span className="wl-tag-svg">
                <SchoolCampusIcon size={22} />
              </span>
              <h3>Browse by Stage</h3>
              <p>Pick your stage to see matching programs immediately.</p>
            </div>
            <div className="wl-bento-ui wl-bento-ui-pane">
              <div
                className="wl-mini-tab-bar"
                role="tablist"
                aria-label="Preview learner services by stage"
              >
                {learnerGroups.map((g, i) => (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={bentoRole === i}
                    className={bentoRole === i ? "is-active" : ""}
                    onClick={() => setBentoRole(i)}
                  >
                    {g.nav}
                  </button>
                ))}
              </div>
              <div className="wl-mini-service-list" key={bentoPerson.id}>
                {services(bentoPerson)
                  .slice(0, 3)
                  .map((s) => (
                    <Link
                      key={s.href}
                      href={aboutService(bentoPerson, s.href)}
                      onClick={() => remember(bentoPerson)}
                    >
                      <div>
                        <strong>{s.name}</strong>
                        <span>{s.goal}</span>
                      </div>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  ))}
              </div>
            </div>
          </div>

          <div className="wl-bento-card wl-span-2">
            <div className="wl-bento-top">
              <span className="wl-tag-svg">
                <CareerCompassIcon size={22} />
              </span>
              <h3>TG Career SPACE</h3>
              <p>Strengths, personality, and career matches in one report.</p>
            </div>
            <div className="wl-bento-ui wl-bento-ui-accent">
              <div className="wl-accent-chrome">
                <span className="wl-accent-pill">4 Assessments</span>
                <span>₹2,400 + GST</span>
              </div>
              <div className="wl-accent-body">
                <div className="wl-insight-line">
                  <Check size={14} aria-hidden="true" />
                  <span>12-dimension strengths report</span>
                </div>
                <div className="wl-insight-line">
                  <Check size={14} aria-hidden="true" />
                  <span>Aptitude included for Classes 6–12</span>
                </div>
                <Link
                  className="wl-bento-inline-link"
                  href={aboutService(person, "/assessments")}
                >
                  Start assessment <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="wl-bento-card wl-span-2">
            <div className="wl-bento-top">
              <span className="wl-tag-svg">
                <ResumeDocIcon size={22} />
              </span>
              <h3>Free Career Tools</h3>
              <p>Start right now at ₹0 — no credit card required.</p>
            </div>
            <div className="wl-bento-ui wl-bento-ui-inbox">
              <div className="wl-inbox-chips wl-inbox-single">
                <Link href={aboutService(people[1], "/university-finder")}>
                  <span>
                    <strong>College Finder</strong>
                    <small>Compare Indian colleges, fees &amp; exams</small>
                  </span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link href={aboutService(people[1], "/resume-builder")}>
                  <span>
                    <strong>Resume Builder</strong>
                    <small>Build &amp; download a clean PDF résumé</small>
                  </span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="wl-bento-card wl-span-3">
            <div className="wl-bento-top">
              <span className="wl-tag-svg">
                <StartupRocketIcon size={22} />
              </span>
              <h3>From Clarity to Proof</h3>
              <p>Three straightforward steps from discovery to action.</p>
            </div>
            <div className="wl-bento-ui wl-bento-ui-table">
              <div className="wl-rollout-rows">
                <div>
                  <span className="wl-check-box is-done" aria-hidden="true">
                    <Check size={11} />
                  </span>
                  <span>01 · Map strengths &amp; career options</span>
                  <span className="wl-state-chip is-done">Class 6+</span>
                </div>
                <div>
                  <span className="wl-check-box is-progress" aria-hidden="true" />
                  <span>02 · Practise live with mentors</span>
                  <span className="wl-state-chip is-progress">Courses</span>
                </div>
                <div>
                  <span className="wl-check-box" aria-hidden="true" />
                  <span>03 · Apply with a project &amp; clean résumé</span>
                  <Link href={aboutService(people[1], "/internship")}>
                    Internships <ArrowUpRight size={12} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ROLE-BASED SERVICE DIRECTORY & DECISION HELPER */}
      <section className="wl-section wl-container" id="our-solutions">
        <div className="wl-dir-head">
          <div>
            <h2>Where are you today?</h2>
            <p>Select your stage to see every matching service.</p>
          </div>

          <div
            className="wl-role-tabs"
            role="tablist"
            aria-label="Learner stage"
          >
            {learnerGroups.map((p) => {
              const active = p.id === person.id;
              return (
                <Link
                  key={p.id}
                  role="tab"
                  aria-selected={active}
                  aria-current={active ? "true" : undefined}
                  className={active ? "is-active" : ""}
                  href={homeFor(p) + "#our-solutions"}
                  onClick={(event) => {
                    if (
                      event.metaKey ||
                      event.ctrlKey ||
                      event.altKey ||
                      event.shiftKey ||
                      event.button !== 0
                    )
                      return;
                    event.preventDefault();
                    if (p.id === person.id) return;
                    onSelectAudience(p);
                    setActiveWalkStep(0);
                    setCompareIdx(0);
                    setOpenFaq(0);
                  }}
                >
                  {p.id === "school" ? (
                    <SchoolCampusIcon size={16} />
                  ) : p.id === "college" ? (
                    <CollegeFinderIcon size={16} />
                  ) : (
                    <InternshipBriefcaseIcon size={16} />
                  )}
                  <span>{p.nav}</span>
                  <span className="wl-tab-count">{services(p).length}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="wl-service-cards" key={person.id}>
          {personServices.map((s) => {
            const status = accessLabel(person, s);
            return (
              <article className="wl-service-card" key={s.href}>
                <div className="wl-service-card-top">
                  <span className="wl-custom-icon-box wl-icon-lg">
                    <ServiceSvgIcon href={s.href} size={22} />
                  </span>
                  <span
                    className={`wl-status-tag ${
                      status === "Available now" || status === "Apply directly"
                        ? "is-live"
                        : "is-enquiry"
                    }`}
                  >
                    {status}
                  </span>
                </div>
                <h3>{s.name}</h3>
                <p className="wl-service-desc">{s.details}</p>
                <div className="wl-service-card-actions">
                  <Link
                    className="wl-card-primary"
                    href={aboutService(person, s.href)}
                    onClick={() => remember(person)}
                  >
                    {s.action} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    className="wl-card-ghost"
                    onClick={() => onQuickFinish(person, s)}
                  >
                    Quick enquire
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Walkthrough + Decision Helper */}
        <div className="wl-assist-grid" id="walkthrough">
          <div className="wl-assist-card">
            <div className="wl-assist-head">
              <h3>{walk.heading}</h3>
            </div>
            <div
              className="wl-step-pills"
              role="tablist"
              aria-label={walk.heading}
            >
              {walk.steps.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={i === safeWalkIdx}
                  className={i === safeWalkIdx ? "is-active" : ""}
                  onClick={() => setActiveWalkStep(i)}
                >
                  <span>0{i + 1}</span>
                  {s.title}
                </button>
              ))}
            </div>
            <div className="wl-walk-panel" key={`${person.id}-${safeWalkIdx}`}>
              <div className="wl-walk-sheet">
                <strong>{walkStep.visual[1]}</strong>
                {walkStep.visual[0] === "rows" ? (
                  walkStep.visual.slice(2).map(
                    (row) =>
                      Array.isArray(row) && (
                        <div key={row[0]}>
                          <b>{row[0]}</b>
                          <span>{row[1]}</span>
                        </div>
                      ),
                  )
                ) : walkStep.visual[0] === "finding" ? (
                  <div>
                    <b>{walkStep.visual[2]}</b>
                    <span>{walkStep.visual[3]}</span>
                  </div>
                ) : (
                  walkStep.visual.slice(2).map((label, i) => (
                    <div key={label}>
                      <b>0{i + 1}</b>
                      <span>{label}</span>
                    </div>
                  ))
                )}
              </div>
              <div className="wl-walk-copy">
                <h4>{walkStep.title}</h4>
                <p>{walkStep.body}</p>
                <a
                  href={walk.source}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Published details <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="wl-assist-card wl-compare-card">
            <div className="wl-assist-head">
              <h3>{compareQuestion}</h3>
            </div>
            <div className="wl-compare-buttons">
              {compareOptions.map(([label], i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={i === safeCompareIdx}
                  className={i === safeCompareIdx ? "is-active" : ""}
                  onClick={() => setCompareIdx(i)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div
              className="wl-compare-result"
              key={`${person.id}-${safeCompareIdx}`}
              aria-live="polite"
            >
              <h4>{comparedService.name}</h4>
              <p>{comparedService.details}</p>
              <div className="wl-compare-links">
                <Link href={aboutService(person, comparedService.href)}>
                  Open details <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  className="wl-card-ghost"
                  onClick={() => onQuickFinish(person, comparedService)}
                >
                  Quick enquire
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DARK LEARNER TRUST BAND */}
      <section className="wl-section wl-container">
        <div className="wl-scale-band wl-scale-ind">
          <div className="wl-scale-inner">
            <h2>Built for real career decisions</h2>
            <p>
              Transparent pricing, mentor-reviewed projects, and free career
              tools from Class 6 onwards.
            </p>
            <Link className="wl-btn-primary" href={enquiryFor(person)}>
              {person.ask} <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <div className="wl-scale-panel">
              <div className="wl-scale-col">
                <span className="wl-scale-num">01</span>
                <h3>15+ Years Mentoring</h3>
                <p>
                  Workshops across 1,000+ schools and active guidance for
                  students and parents.
                </p>
              </div>
              <div className="wl-scale-col">
                <span className="wl-scale-num">02</span>
                <h3>14 Internship Fields</h3>
                <p>
                  Online, hybrid, or in-person projects with real mentor
                  feedback.
                </p>
              </div>
              <div className="wl-scale-col">
                <span className="wl-scale-num">03</span>
                <h3>Free &amp; Honest Tools</h3>
                <p>
                  Free College Finder and Resume Builder, plus clear GST-stated
                  fees for counselling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LEARNER OUTCOMES & GUIDES */}
      <section className="wl-section wl-container">
        <div className="wl-sec-header wl-sec-split">
          <div>
            <h2>Learner stories</h2>
            <p>Real feedback from students and interns.</p>
          </div>
          <Link className="wl-text-link" href="/reviews">
            All reviews <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="wl-quote-grid">
          {featuredStories.map(({ story, badge, accent }) => (
            <article className="wl-quote-card" key={story.name}>
              <div
                className="wl-quote-bar"
                style={{ backgroundColor: accent }}
                aria-hidden="true"
              />
              <div className="wl-quote-brand">
                <span>{badge}</span>
              </div>
              <blockquote>“{story.quote.trim()}”</blockquote>
              <div className="wl-quote-author">
                <span className="wl-quote-avatar" aria-hidden="true">
                  {story.name
                    .split(" ")
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </span>
                <div>
                  <strong>{story.name}</strong>
                  <span>{story.program}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="wl-campus-strip">
          <div className="wl-strip-head">
            <h3>Sessions &amp; student guides</h3>
            <div className="wl-strip-links">
              <Link href="/gallery">
                Gallery <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/blog">
                All guides <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="wl-media-row">
            {campusPhotos.map(([category, label, src]) => (
              <Link
                key={category}
                className="wl-photo-tile"
                href={"/gallery?category=" + category + "#content"}
              >
                <img loading="lazy" src={src} alt={label} />
                <span>
                  {label} <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
            {learnerResources.map((page) => (
              <Link key={page.path} className="wl-guide-tile" href={page.path}>
                <strong>{page.title}</strong>
                <p>{page.intro}</p>
                <span className="wl-guide-cta">
                  Read guide <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. 2-COLUMN PILL FAQ */}
      <section className="wl-section wl-container">
        <div className="wl-faq-layout">
          <div className="wl-faq-intro">
            <h2>Frequently Asked</h2>
            <p>Answers for {person.nav.toLowerCase()}.</p>
            <Link className="wl-text-link" href={enquiryFor(person)}>
              Contact TalentGro <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="wl-faq-list">
            {personServices.map((s, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  className={`wl-faq-item ${isOpen ? "is-open" : ""}`}
                  key={s.href}
                >
                  <button
                    type="button"
                    className="wl-faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`wl-ind-faq-${i}`}
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  >
                    <span>{s.goal}</span>
                    <Plus size={18} aria-hidden="true" />
                  </button>
                  <div
                    id={`wl-ind-faq-${i}`}
                    className="wl-faq-body"
                    inert={!isOpen}
                  >
                    <div>
                      <p>{s.details}</p>
                      <Link
                        href={aboutService(person, s.href)}
                        onClick={() => remember(person)}
                      >
                        Open {s.name} <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
