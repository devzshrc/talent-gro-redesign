import type { Person } from "../discovery";
import { ServiceIllustration, sceneFor } from "../SolutionScenes";
import { categoryForService, type CategoryId } from "./categories";
import { ServiceSvgIcon } from "./CustomIcons";

import indDiscoverArt from "./art/ind-discover.webp";
import indInternshipsArt from "./art/ind-internships.webp";
import indCoursesArt from "./art/ind-courses.webp";
import indCollegesArt from "./art/ind-colleges.webp";
import orgProgressArt from "./art/org-progress.webp";
import orgFacultyArt from "./art/org-faculty.webp";
import orgCampusArt from "./art/org-campus.webp";
import orgTeamsArt from "./art/org-teams.webp";
import faqGuideArt from "./art/faq-guide.webp";

const categoryArt: Record<CategoryId, string> = {
  discover: indDiscoverArt,
  experience: indInternshipsArt,
  courses: indCoursesArt,
  colleges: indCollegesArt,
  progress: orgProgressArt,
  faculty: orgFacultyArt,
  campus: orgCampusArt,
  teams: orgTeamsArt,
};

/**
 * Animated bespoke SVG illustration frame for every Service Card.
 * Every service renders its own unique interactive illustration whose
 * moving parts respond cleanly on card hover/focus (--art-on: 1).
 */
export function ServiceCardArtwork({
  href,
  organization,
}: {
  href: string;
  organization: boolean;
}) {
  const hasScene = Boolean(sceneFor(href));
  return (
    <div
      className={`wl-card-art ${organization ? "is-org" : "is-ind"}`}
      aria-hidden="true"
    >
      {hasScene ? (
        <ServiceIllustration href={href} />
      ) : (
        <div className="wl-card-art-fallback">
          <ServiceSvgIcon href={href} size={42} />
        </div>
      )}
    </div>
  );
}

/**
 * Bespoke editorial illustration inside the Hero Journey recommendation panel.
 * Maps every goal directly to its matching category editorial artwork so
 * switching goals gives instant visual recognition.
 */
export function HeroRecommendationArt({
  href,
  person,
}: {
  href: string;
  person: Person;
}) {
  const organization = "planner" in person;
  const cat = categoryForService(href, person);
  const src = categoryArt[cat.id];

  return (
    <div
      className={`journey-next-art ${organization ? "is-org" : "is-ind"}`}
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        width={960}
        height={540}
        className="journey-next-img"
        loading="eager"
        decoding="async"
      />
    </div>
  );
}

/**
 * Editorial spot illustration for the sticky FAQ sidebar.
 */
export function FaqSpotIllustration({
  organization,
}: {
  organization: boolean;
}) {
  return (
    <div
      className={`wl-faq-spot ${organization ? "is-org" : "is-ind"}`}
      aria-hidden="true"
    >
      <img
        src={faqGuideArt}
        alt=""
        width={960}
        height={540}
        className="wl-faq-spot-img"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
