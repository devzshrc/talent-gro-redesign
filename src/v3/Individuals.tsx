import { serviceName } from "./serviceName";
import { Journey } from "./Journey";

import { ProductExplorer } from "./ProductExplorer";
import { FaqSpotIllustration } from "./VisualScenes";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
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
  onQuickFinish,
}: {
  person: Person;
  onSelectAudience: (next: Person) => void;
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
    },
    {
      story: learners[2]!,
      badge: "Internship Experience",
    },
    {
      story: learners[5]!,
      badge: "Learner Outcome",
    },
  ];

  const institutionLogos = photos.slice(0, 10);

  return (
    <main id="main-content" className="wl-page wl-hubspot">

      <section className="wl-hero" aria-label="Individual service finder">
        <div className="wl-hero-frame">
          <div className="wl-hero-stage">
            <div className="sky-clouds" aria-hidden="true" />
            <div className="wl-hero-copy">
              <h1>
                Find your strengths.{" "}
                <span className="wl-hs-highlight">Choose your next step.</span>
              </h1>
              <p>
                Explore careers, try an internship or learn a new skill with a mentor.
              </p>
              <div className="wl-hero-actions">
                <a className="wl-btn-primary" href="#our-solutions">
                  Explore services <ArrowDown size={16} aria-hidden="true" />
                </a>
                <Link className="wl-text-link" href={aboutService(person, person.id === "professional" ? "/career-counselling?for=professionals" : "/career-counselling")}>
                  Career counselling
                </Link>
              </div>
            </div>
          </div>

          <Journey person={person} select={onSelectAudience} />
        </div>
      </section>

      <section className="wl-trusted" aria-label="Collaborating schools and universities">
        <Link href="/collaborations" className="partner-grid" aria-label="Explore all collaborations">
          {institutionLogos.map(logo => (
            <img key={logo.src} src={logo.src} alt={logo.alt} loading="lazy" />
          ))}
        </Link>
      </section>

      <ProductExplorer
        person={person}
        onSelectAudience={onSelectAudience}
        onQuickFinish={onQuickFinish}
      />

      <section className="wl-section wl-container" id="stories">
        <div className="wl-sec-header wl-sec-split">
          <h2>Learner stories</h2>
          <Link className="wl-text-link" href="/reviews">
            All reviews <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="wl-quote-grid">
          {featuredStories.map(({ story, badge }) => (
            <article className="wl-quote-card" key={story.name}>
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
                          Open {serviceName(s)}{" "}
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
