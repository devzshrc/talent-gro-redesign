import {accessLabel} from "./availability";
import {Journey,Preview} from "./Journey";
import { FinderFriends } from "./FinderFriends";
import { RouteLines } from "./RouteLines";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Plus, Search } from "lucide-react";
import {
  aboutService,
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
  const [profile, setProfile] = useState(0);
  const [activeWalkStep, setActiveWalkStep] = useState(0);
  const [compareIdx, setCompareIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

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
            <FinderFriends onChoose={setProfile} />
            <div className="wl-hero-copy">
              <h1>What are you <span className="wl-hs-highlight">good at?</span></h1>
              <p>Explore your strengths, compare career paths and find a project to try next.</p>
              <div className="wl-hero-actions">
                <a className="wl-btn-primary" href="#preview">Try a sample report <ArrowRight size={16}/></a>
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

          <Journey person={person} select={next=>{onSelectAudience(next);setActiveWalkStep(0);setCompareIdx(0);setOpenFaq(0);}}/>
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

      <Preview person={person} index={profile} choose={setProfile}/>
      <details className="wl-container journey-full" id="learner-paths">
        <summary>Compare all services</summary>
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
      </details>
      {/* 5. ROLE-BASED SERVICE DIRECTORY & DECISION HELPER */}
      <section className="wl-section wl-container" id="our-solutions">
        <div className="wl-dir-head">
          <div>
            <h2>What would you like to explore?</h2>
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
                      status === "Available now"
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
                    View details <ArrowRight size={14} aria-hidden="true" />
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
            <h2>Frequently asked questions</h2>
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
