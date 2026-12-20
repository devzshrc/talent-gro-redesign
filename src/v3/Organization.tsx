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
  platforms,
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
  CorporateOfficeIcon,
  GovHallIcon,
  HpcCardIcon,
  InternshipBriefcaseIcon,
  SchoolCampusIcon,
  ServiceSvgIcon,
  WhiteboardFdpIcon,
} from "./CustomIcons";

/* ---------- Interactive Feature Mockups (Cobalt Blue / Indigo / Mint) ---------- */

function SchoolFeatureMockup() {
  const [tab, setTab] = useState(0);
  const tabs = [
    {
      label: "HPC Solution",
      tag: "PARAKH-NCERT",
      rows: [
        ["Foundational", "Up to Class 2", "Holistic Progress Card"],
        ["Preparatory", "Classes 3–5", "Teacher, parent & student views"],
        ["Middle Stage", "Classes 6–8", "HPC + TG Career SPACE"],
        ["Secondary", "Classes 9–12", "HPC + Career Counselling"],
      ],
      href: "/holistic-progress-card",
    },
    {
      label: "Faculty FDPs",
      tag: "Live workshops",
      rows: [
        ["AI Tools for Educators", "Hands-on", "Lesson plans & review"],
        ["Classroom Pedagogy", "Mentor-led", "Practical activity design"],
        ["Digital Literacy", "Staff cohort", "Everyday school workflows"],
        ["Progress Observation", "Workshop", "Evidence-based reporting"],
      ],
      href: "/faculty-development",
    },
    {
      label: "Career SPACE",
      tag: "Classes 6–12",
      rows: [
        ["Strengths Report", "12 dimensions", "Natural student strengths"],
        ["Personality Profile", "Holistic view", "Working & learning style"],
        ["Career Interests", "2 study paths", "India or study abroad"],
        ["Group Counselling", "Guided call", "Stream & subject choices"],
      ],
      href: "/group-assessments",
    },
  ] as const;

  const active = tabs[tab]!;

  return (
    <div className="wl-mock-card">
      <div className="wl-mock-head">
        <div
          className="wl-mock-tabs"
          role="tablist"
          aria-label="School program previews"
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
        <span className="wl-mock-pill wl-pill-blue">{active.tag}</span>
      </div>
      <div className="wl-mock-rows" key={tab}>
        {active.rows.map(([left, mid, right]) => (
          <div className="wl-mock-row" key={left}>
            <span className="wl-mock-dot wl-dot-blue" aria-hidden="true" />
            <strong>{left}</strong>
            <span className="wl-mock-meta">{mid}</span>
            <span className="wl-mock-val">{right}</span>
          </div>
        ))}
      </div>
      <div className="wl-mock-foot">
        <span>School Platform · school.talentg.io</span>
        <Link href={aboutService(people[3], active.href)}>
          Open {active.label} <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function CampusFeatureMockup() {
  const [tab, setTab] = useState(0);
  const tabs = [
    {
      label: "Vocational Courses",
      badge: "Mentor-led",
      items: [
        ["AI & Automation", "Live projects", "Available now"],
        ["Digital Marketing", "Campaign labs", "Available now"],
        ["Data Visualization", "Portfolio work", "Available now"],
        ["Master Communication", "Interview prep", "Available now"],
      ],
      href: "/universities",
    },
    {
      label: "Group Internships",
      badge: "14 fields · 3 formats",
      items: [
        ["Online Cohorts", "Mentor reviews", "Group format"],
        ["Hybrid Projects", "Campus + remote", "Group format"],
        ["In-Person Batches", "Placement-ready", "Group format"],
        ["Project Showcase", "Employer-ready", "Portfolio proof"],
      ],
      href: "/internship",
    },
    {
      label: "Startup Launchpad",
      badge: "Entrepreneurship",
      items: [
        ["Customer Discovery", "Problem framing", "Available now"],
        ["Prototype Sprint", "Mentor feedback", "Available now"],
        ["Pitch Deck Review", "Panel practice", "Available now"],
        ["Alumni Network", "Peer showcase", "Completed cohorts"],
      ],
      href: "/courses/startup-launchpad",
    },
  ] as const;

  const active = tabs[tab]!;

  return (
    <div className="wl-mock-card">
      <div className="wl-mock-head">
        <div
          className="wl-mock-tabs"
          role="tablist"
          aria-label="Campus program previews"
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
        <span className="wl-mock-pill wl-pill-blue">{active.badge}</span>
      </div>
      <div className="wl-mock-rows" key={tab}>
        {active.items.map(([title, sub, status]) => (
          <div className="wl-mock-row" key={title}>
            <span className="wl-mock-dot wl-dot-indigo" aria-hidden="true" />
            <strong>{title}</strong>
            <span className="wl-mock-meta">{sub}</span>
            <span className="wl-mock-badge">{status}</span>
          </div>
        ))}
      </div>
      <div className="wl-mock-foot">
        <span>Campus Platform · campus.talentg.io</span>
        <Link href={aboutService(people[4], active.href)}>
          Open {active.label} <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function ScopeFeatureMockup() {
  const [preset, setPreset] = useState(0);
  const presets = [
    {
      label: "Corporate Team",
      person: people[5],
      href: "/corporates",
      steps: [
        ["Role focus", "Leadership & AI readiness"],
        ["Delivery", "Workshops & hands-on practice"],
        ["Practice tasks", "Real workplace exercises"],
        ["Review", "Team output & next steps"],
      ],
    },
    {
      label: "Public Institutions",
      person: people[6],
      href: "/government-teachers",
      steps: [
        ["Audience", "School or college educators"],
        ["Topic", "Teaching methods & digital tools"],
        ["Format", "Batch workshops by district"],
        ["Schedule", "Confirm dates & cohort size"],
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
          aria-label="Workforce & public institution presets"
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
        <span className="wl-mock-pill wl-pill-blue">Tailored scope</span>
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
        <span>Scoped to your group</span>
        <Link href={aboutService(active.person, active.href)}>
          Open {active.label.toLowerCase()}{" "}
          <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

/* ---------- Organizations Landing Page (Executive Blue Primary) ---------- */

export function WavelengthOrgPage({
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
  const orgGroups = audiences(true);
  const [bentoRole, setBentoRole] = useState(0);
  const [activeWalkStep, setActiveWalkStep] = useState(0);
  const [compareIdx, setCompareIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const bentoPerson = orgGroups[bentoRole] ?? orgGroups[0]!;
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
    ["School", "School workshops", press.find(([t]) => t === "School")![1]],
    ["College", "Campus sessions", press.find(([t]) => t === "College")![1]],
    [
      "Internship",
      "Internship cohorts",
      press.find(([t]) => t === "Internship")![1],
    ],
  ] as const;

  const orgResources = [pages[2]!, pages[3]!, pages[5]!];

  const featuredStories = [
    {
      story: learners[3]!,
      badge: "Educator Feedback",
      accent: "#2563eb",
    },
    {
      story: learners[0]!,
      badge: "Campus Skilling",
      accent: "#6366f1",
    },
    {
      story: learners[2]!,
      badge: "Internship Cohort",
      accent: "#10b981",
    },
  ];

  const institutionLogos = photos.slice(0, 14);

  return (
    <main id="main-content" className="wl-page wl-org-theme">
      <RouteLines />
      {/* 1. CLEAN EXECUTIVE HERO WITH ARCHITECTURAL BUILDINGS & WHITEBOARD */}
      <section className="wl-hero" aria-label="Organizations program finder">
        <div className="wl-hero-frame">
          <div className="wl-hero-stage">
            <FinderFriends organization />
            <div className="wl-hero-copy">
              <h1>
                Skills training for{" "}
                <span className="wl-org-highlight">your organization</span>
              </h1>
              <p>
                Explore school reporting tools, faculty workshops, vocational courses and group internships.
              </p>
              <div className="wl-hero-actions">
                <Link className="wl-btn-blue" href={enquiryFor(person)}>
                  Plan a program <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  className="wl-btn-outline"
                  onClick={onOpenSearch}
                >
                  <Search size={15} aria-hidden="true" />
                  Search all programs
                  <kbd>⌘K</kbd>
                </button>
              </div>
            </div>
          </div>

          {/* Centerpiece Hero Program Dashboard */}
          <HeroServiceTable
            organization={true}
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

      {/* 2. TRUSTED INSTITUTIONS MARQUEE */}
      <section className="wl-trusted" aria-label="Collaborating institutions">
        <div className="wl-trusted-center wl-container">
          <div className="wl-trusted-head">
            <span>Collaborations across Indian schools &amp; universities</span>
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

      {/* 3. THREE FOCUSED INSTITUTIONAL PILLARS */}
      <section className="wl-section wl-container" id="institution-programs">
        <div className="wl-sec-header">
          <h2>
            Programs built for <strong>every institution type</strong>
          </h2>
          <p>
            Inspect live deliverables for schools, colleges, and workplace
            teams.
          </p>
        </div>

        <div className="wl-feature-stack">
          <article className="wl-feature-card">
            <div className="wl-feature-visual wl-bg-blue-panel">
              <SchoolFeatureMockup />
            </div>
            <div className="wl-feature-body">
              <div className="wl-feature-tag">
                <span className="wl-tag-svg">
                  <HpcCardIcon size={22} />
                </span>
                <span>Schools · PARAKH-NCERT</span>
              </div>
              <h3>Progress cards and faculty workshops</h3>
              <p>
                Run Holistic Progress Cards for every class and mentor-led
                Faculty Development Programs teachers apply immediately.
              </p>
              <div className="wl-feature-links">
                <Link href={aboutService(people[3], "/holistic-progress-card")}>
                  Holistic Progress Cards{" "}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href={aboutService(people[3], "/faculty-development")}>
                  Faculty FDPs <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          <article className="wl-feature-card wl-feature-reverse">
            <div className="wl-feature-body">
              <div className="wl-feature-tag">
                <span className="wl-tag-svg">
                  <CollegeFinderIcon size={22} />
                </span>
                <span>Colleges &amp; Universities</span>
              </div>
              <h3>Vocational courses and group internships</h3>
              <p>
                Combine AI, marketing, and communication training with
                mentor-guided group projects students explain in interviews.
              </p>
              <div className="wl-feature-links">
                <Link href={aboutService(people[4], "/colleges")}>
                  Campus programs <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href={aboutService(people[4], "/internship")}>
                  Group internships{" "}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wl-feature-visual wl-bg-slate-panel">
              <CampusFeatureMockup />
            </div>
          </article>

          <article className="wl-feature-card">
            <div className="wl-feature-visual wl-bg-sky-panel">
              <ScopeFeatureMockup />
            </div>
            <div className="wl-feature-body">
              <div className="wl-feature-tag">
                <span className="wl-tag-svg">
                  <CorporateOfficeIcon size={22} />
                </span>
                <span>Employers &amp; Public Institutions</span>
              </div>
              <h3>Training scoped to your team</h3>
              <p>
                Share your group size, role goals, and schedule. TalentGro
                aligns mentors, practice work, and review milestones.
              </p>
              <div className="wl-feature-links">
                <Link href={aboutService(people[5], "/corporates")}>
                  Corporate training <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href={aboutService(people[6], "/government-teachers")}>
                  Public institutions{" "}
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
          <h2>How institutions use TalentGro</h2>
          <p>Switch roles, inspect assessments, or follow our 90-day rollout.</p>
        </div>

        <div className="wl-bento-grid">
          <div className="wl-bento-card wl-span-3">
            <div className="wl-bento-top">
              <span className="wl-tag-svg">
                <SchoolCampusIcon size={22} />
              </span>
              <h3>Programs by Organization</h3>
              <p>Jump straight to eligible programs for your institution.</p>
            </div>
            <div className="wl-bento-ui wl-bento-ui-pane">
              <div
                className="wl-mini-tab-bar"
                role="tablist"
                aria-label="Preview by organization type"
              >
                {orgGroups.map((g, i) => (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={bentoRole === i}
                    className={bentoRole === i ? "is-active" : ""}
                    onClick={() => setBentoRole(i)}
                  >
                    {g.id === "campus" ? "Colleges" : g.nav}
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
              <p>Strengths, personality, and career-interest reports in bulk.</p>
            </div>
            <div className="wl-bento-ui wl-bento-ui-accent">
              <div className="wl-accent-chrome">
                <span className="wl-accent-pill">Cohort Reports</span>
                <span>Class 6–12 &amp; College</span>
              </div>
              <div className="wl-accent-body">
                <div className="wl-insight-line">
                  <Check size={14} aria-hidden="true" />
                  <span>12-dimension strengths mapping</span>
                </div>
                <div className="wl-insight-line">
                  <Check size={14} aria-hidden="true" />
                  <span>Study in India &amp; abroad paths</span>
                </div>
                <Link
                  className="wl-bento-inline-link"
                  href={aboutService(people[3], "/group-assessments")}
                >
                  Explore assessments <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="wl-bento-card wl-span-2">
            <div className="wl-bento-top">
              <span className="wl-tag-svg">
                <WhiteboardFdpIcon size={22} />
              </span>
              <h3>Dedicated Platforms</h3>
              <p>Separate sign-in environments for schools and campuses.</p>
            </div>
            <div className="wl-bento-ui wl-bento-ui-inbox">
              <div className="wl-inbox-chips wl-inbox-single">
                {platforms.slice(1).map(([name, desc, url]) => (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>
                      <strong>{name}</strong>
                      <small>{desc}</small>
                    </span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="wl-bento-card wl-span-3">
            <div className="wl-bento-top">
              <span className="wl-tag-svg">
                <InternshipBriefcaseIcon size={22} />
              </span>
              <h3>90-Day Campus Rollout</h3>
              <p>Prepare faculty, run a pilot cohort, then expand cleanly.</p>
            </div>
            <div className="wl-bento-ui wl-bento-ui-table">
              <div className="wl-rollout-rows">
                <div>
                  <span className="wl-check-box is-done" aria-hidden="true">
                    <Check size={11} />
                  </span>
                  <span>Days 1–30 · Prepare educators</span>
                  <span className="wl-state-chip is-done">Step 01</span>
                </div>
                <div>
                  <span className="wl-check-box is-progress" aria-hidden="true" />
                  <span>Days 31–60 · Run a pilot cohort</span>
                  <span className="wl-state-chip is-progress">Step 02</span>
                </div>
                <div>
                  <span className="wl-check-box" aria-hidden="true" />
                  <span>Days 61–90 · Review projects &amp; scale</span>
                  <Link href="/docs/skill-programs">
                    Read guide <ArrowUpRight size={12} aria-hidden="true" />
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
            <h2>Browse by organization</h2>
            <p>Select your institution type to view every eligible service.</p>
          </div>

          <div
            className="wl-role-tabs"
            role="tablist"
            aria-label="Organization role"
          >
            {orgGroups.map((p) => {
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
                  {p.id === "schools" ? (
                    <SchoolCampusIcon size={16} />
                  ) : p.id === "campus" ? (
                    <CollegeFinderIcon size={16} />
                  ) : p.id === "employer" ? (
                    <CorporateOfficeIcon size={16} />
                  ) : (
                    <GovHallIcon size={16} />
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
                      status === "Available now"
                        ? "is-live"
                        : status === "Available for groups"
                          ? "is-group"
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

      {/* 6. DARK INSTITUTIONAL CREDIBILITY BAND */}
      <section className="wl-section wl-container">
        <div className="wl-scale-band wl-scale-org">
          <div className="wl-scale-inner">
            <h2>Built for institutional scale</h2>
            <p>
              PARAKH-NCERT certified assessments, 15+ years mentoring educators,
              and dedicated school and campus platforms.
            </p>
            <Link className="wl-btn-blue" href={enquiryFor(person)}>
              Plan a campus program <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <div className="wl-scale-panel">
              <div className="wl-scale-col">
                <span className="wl-scale-num">01</span>
                <h3>15+ Years Mentoring</h3>
                <p>
                  Workshops across 1,000+ schools and active university
                  collaborations across India.
                </p>
              </div>
              <div className="wl-scale-col">
                <span className="wl-scale-num">02</span>
                <h3>PARAKH-NCERT Certified</h3>
                <p>
                  Holistic Progress Cards and structured student assessments
                  aligned to national school stages.
                </p>
              </div>
              <div className="wl-scale-col">
                <span className="wl-scale-num">03</span>
                <h3>Three Dedicated Platforms</h3>
                <p>
                  Separate environments for independent learners, licensed
                  schools, and college campuses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. OUTCOMES, CAMPUS PHOTOS & GUIDES */}
      <section className="wl-section wl-container">
        <div className="wl-sec-header wl-sec-split">
          <div>
            <h2>Outcomes across campuses</h2>
            <p>Real feedback from educators, learners, and cohorts.</p>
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
            <h3>Campus sessions &amp; institutional guides</h3>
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
            {orgResources.map((page) => (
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
                    aria-controls={`wl-org-faq-${i}`}
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  >
                    <span>{s.goal}</span>
                    <Plus size={18} aria-hidden="true" />
                  </button>
                  <div
                    id={`wl-org-faq-${i}`}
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
