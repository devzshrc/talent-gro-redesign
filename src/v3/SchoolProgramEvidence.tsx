import { ArrowUpRight } from "lucide-react";
import workshopPhoto from "../media/press/14.webp";

const progressCard = "https://parakh.ncert.gov.in/publications/holistic-progress-card-preparatory-stage/";
const schoolSession = "https://www.linkedin.com/posts/talentgroglobal_talentgroglobal-education-skills-activity-7248724937794838528-dDkU";

export function SchoolProgramEvidence() {
  return (
    <div className="school-evidence" role="group" aria-label="School program examples">
      <article className="school-evidence-card">
        <div className="school-evidence-heading">
          <h3>Inside a Holistic Progress Card</h3>
          <p>PARAKH’s sample for Classes 3–5</p>
        </div>
        <dl className="school-evidence-sample">
          <div><dt>Teacher observations</dt><dd>Skills demonstrated in class</dd></div>
          <div><dt>Student reflection</dt><dd>What went well and what to practise</dd></div>
          <div><dt>Family feedback</dt><dd>Observations from parents or caregivers</dd></div>
        </dl>
        <a className="wl-text-link" href={progressCard}>
          View the official template <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </article>

      <article className="school-evidence-card">
        <div className="school-evidence-heading">
          <h3>Indu and Sanjay Aggarwal</h3>
          <p>Career guidance at Unison International School</p>
        </div>
        <div className="school-evidence-session">
          <img
            src={workshopPhoto}
            alt="Learners and facilitators at Unison International School"
            loading="lazy"
            decoding="async"
          />
          <p>TalentGro’s co-founders led the session for Classes 9 and 10. Indu helped parents support subject and career choices, while Sanjay worked directly with students.</p>
        </div>
        <a className="wl-text-link" href={schoolSession}>
          See the school session <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </article>
    </div>
  );
}
