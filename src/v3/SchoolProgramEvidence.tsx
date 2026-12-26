import { ArrowUpRight } from "lucide-react";
import workshopPhoto from "../media/press/14.webp";

const progressCard = "https://parakh.ncert.gov.in/publications/holistic-progress-card-preparatory-stage/";
const schoolSession = "https://www.linkedin.com/posts/talentgroglobal_talentgroglobal-education-skills-activity-7248724937794838528-dDkU";

export function SchoolProgramEvidence() {
  return (
    <div className="school-evidence" role="group" aria-label="School program examples">
      <article className="school-evidence-card">
        <div className="school-evidence-heading">
          <h3>Holistic Progress Card</h3>
          <p>PARAKH template for Classes 3–5</p>
        </div>
        <dl className="school-evidence-sample">
          <div><dt>Teacher observations</dt><dd>Skills shown in class</dd></div>
          <div><dt>Student reflection</dt><dd>Strengths and next steps</dd></div>
          <div><dt>Family feedback</dt><dd>What families notice at home</dd></div>
        </dl>
        <a className="wl-text-link" href={progressCard}>
          View PARAKH template <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </article>

      <article className="school-evidence-card">
        <div className="school-evidence-heading">
          <h3>Subject choices after Class 10</h3>
          <p>Unison International School · Classes 9–10</p>
        </div>
        <div className="school-evidence-session">
          <img
            src={workshopPhoto}
            alt="Learners and facilitators at Unison International School"
            loading="lazy"
            decoding="async"
          />
          <p>Indu Aggarwal discussed subject choices with parents and Sanjay Aggarwal worked with students.</p>
        </div>
        <a className="wl-text-link" href={schoolSession}>
          View session on LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </article>
    </div>
  );
}
