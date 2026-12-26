import { LandingHeading } from "./LandingHeading";
import "./landingStories.css";
import { serviceName } from "./serviceName";
import { Journey } from "./Journey";

import { ProductExplorer } from "./ProductExplorer";
import { ProgramExamples } from "./ProgramExamples";
import { FaqSpotIllustration } from "./VisualScenes";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import {
  aboutService,
  enquiryFor,
  remember,
  services,
  type Person,
} from "../discovery";
import { pages } from "../articles";
import { learners } from "../learnerStories";
import { PartnerLogos } from "./PartnerLogos";
import { SessionGallery } from "./SessionGallery";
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
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);

  useEffect(() => {
    setOpenFaqs([0]);
  }, [person.id]);

  const personServices = services(person);

  const learnerResources = [pages[0]!, pages[1]!, pages[4]!];

  const featuredStories = [learners[0]!, learners[1]!, learners[3]!];

  return (
    <main id="main-content" tabIndex={-1} className="wl-page wl-hubspot">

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
                Compare career paths, find an internship or build skills for your next role.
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

      <PartnerLogos />

      <ProductExplorer
        person={person}
        onSelectAudience={onSelectAudience}
        onQuickFinish={onQuickFinish}
      />

      <ProgramExamples person={person} />

      <section className="wl-section wl-container" id="stories">
        <LandingHeading title="Learner stories">
          <Link className="wl-text-link" href="/reviews">
            All reviews <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </LandingHeading>

        <div className="wl-quote-grid">
          {featuredStories.map((story) => (
            <article className="wl-quote-card" key={story.name}>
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

        <SessionGallery />

        <div className="wl-campus-strip">
          <div className="wl-strip-head">
            <h3>Student guides</h3>
            <div className="wl-strip-links">
              <Link href="/blog">
                All guides <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="wl-media-row">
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
            <p>Service details for {person.nav.toLowerCase()}.</p>
            <Link className="wl-text-link" href={enquiryFor(person)}>
              Contact TalentGro <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <FaqSpotIllustration organization={false} />
          </div>

          <div className="wl-faq-list">
            {personServices.slice(0, 4).map((s, i) => {
              const isOpen = openFaqs.includes(i);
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
                    onClick={() =>
                      setOpenFaqs((current) =>
                        current.includes(i)
                          ? current.filter((index) => index !== i)
                          : [...current, i],
                      )
                    }
                  >
                    <span>{s.goal}</span>
                    <ChevronDown size={18} aria-hidden="true" />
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
                          {serviceName(s)}{" "}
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
