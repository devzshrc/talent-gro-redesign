import { LandingHeading } from "./LandingHeading";
import "./landingStories.css";
import { serviceName } from "./serviceName";
import { Journey } from "./Journey";

import { ProductExplorer } from "./ProductExplorer";
import { ProgramExamples } from "./ProgramExamples";
import { ProgramShortlist } from "./ProgramShortlist";
import { CollaborationMap } from "./CollaborationMap";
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

export function WavelengthOrgPage({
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

  const orgResources = [pages[2]!, pages[3]!, pages[5]!];

  const featuredStories = [learners[3]!, learners[0]!, learners[4]!];

  return (
    <main id="main-content" tabIndex={-1} className="wl-page wl-org-theme">

      <section className="wl-hero" aria-label="Organizations program finder">
        <div className="wl-hero-frame">
          <div className="wl-hero-stage">
            <div className="sky-clouds" aria-hidden="true" />
            <div className="wl-hero-copy">
              <h1>Build skills across{" "}<span className="wl-org-highlight">your organization.</span></h1>
              <p>Plan teacher workshops, student assessments or team training.</p>
              <div className="wl-hero-actions">
                <Link className="wl-btn-blue" href={enquiryFor(person)}>
                  Plan a program <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a className="wl-text-link" href="#our-solutions">
                  Explore programs <ArrowDown size={16} aria-hidden="true" />
                </a>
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
      {"planner" in person && <ProgramShortlist person={person} />}

      <section className="wl-section wl-container" id="stories">
        <LandingHeading title="Student feedback">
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

        <CollaborationMap />

        <SessionGallery organization />

        <div className="wl-campus-strip">
          <div className="wl-strip-head">
            <h3>Guides for organizations</h3>
            <div className="wl-strip-links">
              <Link href="/blog">
                All guides <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="wl-media-row">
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

      <section className="wl-section wl-container" id="faq">
        <div className="wl-faq-layout">
          <div className="wl-faq-intro">
            <h2>Frequently asked questions</h2>
            <p>Program details for {person.nav.toLowerCase()}.</p>
            <Link className="wl-text-link" href={enquiryFor(person)}>
              Contact TalentGro <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <FaqSpotIllustration organization={true} />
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
                    aria-controls={`wl-org-faq-${i}`}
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
                    id={`wl-org-faq-${i}`}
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
