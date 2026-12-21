import { Journey } from "./Journey";
import { RouteLines } from "./RouteLines";
import { ProductExplorer, SectionJumpBar } from "./ProductExplorer";
import { FaqSpotIllustration } from "./VisualScenes";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus, Search } from "lucide-react";
import {
  aboutService,
  enquiryFor,
  remember,
  services,
  type Person,
} from "../discovery";
import { pages } from "../articles";
import { learners } from "../learnerStories";
import { photos } from "../photos";
import { press } from "../press";
import { SiteLink as Link } from "../SiteLink";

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
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    setOpenFaq(0);
  }, [person.id]);

  const personServices = services(person);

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
      {/* 1. PIXEL-LOCKED LEARNER HERO (IDENTICAL GEOMETRY TO ORGANIZATIONS) */}
      <section className="wl-hero" aria-label="Individual service finder">
        <div className="wl-hero-frame">
          <div className="wl-hero-stage">
            <div className="wl-hero-copy">
              <h1>
                What are you{" "}
                <span className="wl-hs-highlight">good at?</span>
              </h1>
              <p>
                Discover your strengths. Pick your next step.
              </p>
              <div className="wl-hero-actions">
                <a className="wl-btn-primary" href="#our-solutions">
                  Explore services <ArrowDown size={16} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="wl-btn-outline"
                  onClick={onOpenSearch}
                >
                  <Search size={15} aria-hidden="true" />
                  Search all
                  <kbd>⌘K</kbd>
                </button>
              </div>
            </div>
          </div>

          <Journey person={person} select={onSelectAudience} />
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

      {/* 3. INTUITIVE 1-TAP SECTION JUMP BAR */}
      <SectionJumpBar organization={false} />

      {/* 4. UNIFIED CATEGORY + VISUAL SERVICE EXPLORER + WALKTHROUGH */}
      <ProductExplorer
        person={person}
        onSelectAudience={onSelectAudience}
        onOpenSearch={onOpenSearch}
        onQuickFinish={onQuickFinish}
      />

      {/* 5. LEARNER OUTCOMES & GUIDES */}
      <section className="wl-section wl-container" id="stories">
        <div className="wl-sec-header wl-sec-split">
          <h2>Learner stories</h2>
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
                <span className="wl-photo-frame">
                  <img loading="lazy" src={src} alt={label} />
                </span>
                <span className="wl-photo-caption">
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

      {/* 6. 2-COLUMN ILLUSTRATED FAQ */}
      <section className="wl-section wl-container" id="faq">
        <div className="wl-faq-layout">
          <div className="wl-faq-intro">
            <h2>Frequently asked questions</h2>
            <p>Answers for {person.nav.toLowerCase()}.</p>
            <Link className="wl-text-link" href={enquiryFor(person)}>
              Contact TalentGro <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <FaqSpotIllustration organization={false} />
          </div>

          <div className="wl-faq-list">
            {personServices.slice(0, 4).map((s, i) => {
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
                      <div className="wl-faq-inner">
                        <p>{s.details}</p>
                        <Link
                          href={aboutService(person, s.href)}
                          onClick={() => remember(person)}
                        >
                          Open {s.name}{" "}
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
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
