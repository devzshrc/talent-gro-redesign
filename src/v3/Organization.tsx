import { LearnerReviews } from "./StoryStrip";
import { LandingHeading } from "./LandingHeading";
import "./landingStories.css";
import { ServiceQuestions } from "./ServiceQuestions";
import { Journey } from "./Journey";

import { ProductExplorer } from "./ProductExplorer";
import { ProgramExamples } from "./ProgramExamples";
import { ProgramShortlist, useShortlist } from "./ProgramShortlist";
import { CollaborationMap } from "./CollaborationMap";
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
  const shortlist = useShortlist(person);

  const featuredStories = [learners[3]!, learners[0]!, learners[1]!];

  return (
    <main id="main-content" tabIndex={-1} className="wl-page wl-org-theme">

      <Journey person={person} select={onSelectAudience} />

      <PartnerLogos />

      <ProductExplorer
        shortlist={shortlist}
        person={person}
        onSelectAudience={onSelectAudience}
        onQuickFinish={onQuickFinish}
      />

      <ProgramExamples person={person} />
      {"planner" in person && <ProgramShortlist person={person} shortlist={shortlist} />}

      <section className="wl-section wl-container" id="stories" tabIndex={-1}>
        <LandingHeading title="What interns say about their experience">
          <Link className="wl-text-link" href="/reviews">
            All reviews <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </LandingHeading>

        <ProjectStory organization />
        <LearnerReviews stories={featuredStories} />

        <CollaborationMap />

        <SessionGallery organization />

        <FeaturedGuides person={person} />
      </section>

      <ServiceQuestions key={person.id} person={person} />
    </main>
  );
}
