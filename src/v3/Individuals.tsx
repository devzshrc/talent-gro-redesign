import { LearnerReviews } from "./StoryStrip";
import { LandingHeading } from "./LandingHeading";
import "./landingStories.css";
import { ServiceQuestions } from "./ServiceQuestions";
import { Journey } from "./Journey";

import { ProductExplorer } from "./ProductExplorer";
import { ProgramExamples } from "./ProgramExamples";
import { ArrowUpRight } from "lucide-react";
import {
  services,
  type Person,
} from "../discovery";
import { FeaturedGuides, ProjectStory } from "./LandingChoices";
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

  const featuredStories = [learners[0]!, learners[2]!, learners[3]!];

  return (
    <main id="main-content" tabIndex={-1} className="wl-page wl-hubspot">

      <Journey person={person} select={onSelectAudience} />

      <PartnerLogos />

      <ProductExplorer
        person={person}
        onSelectAudience={onSelectAudience}
        onQuickFinish={onQuickFinish}
      />

      <ProgramExamples person={person} />

      <section className="wl-section wl-container" id="stories" tabIndex={-1}>
        <LandingHeading title="Learner stories">
          <Link className="wl-text-link" href="/reviews">
            All reviews <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </LandingHeading>

        <ProjectStory />
        <LearnerReviews stories={featuredStories} />

        <SessionGallery />

        <FeaturedGuides person={person} />
      </section>

      <ServiceQuestions key={person.id} person={person} />
    </main>
  );
}
