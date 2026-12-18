import { pressFeedback } from "../lib/pressFeedback";
import { TextMorph } from "torph/react";
import { accessLabel } from "../discovery";

import { AudienceGuide, useServiceGuide } from "../ServiceGuide";
import { HeroArt } from "../HeroArt";
import { WalkVisual } from "../WalkVisual";
import { ProgramArt } from "../EditionArt";
import { CampusGallery } from "../CampusGallery";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Plus,
} from "lucide-react";
import { SiteLink as Link, siteBase } from "../SiteLink";
import {
  aboutService,
  audiences,
  homeFor,
  people,
  type Person,
  enquiryFor,
} from "../discovery";
import { learners } from "../learnerStories";
import { photos } from "../photos";
import { walks } from "../walks";
import { GuideSource, ServiceComparison } from "../StoryExamples";
import { Preview } from "./Preview";
import org from "../organization.json";

function Hero({ org }: { org: boolean }) {
  return (
    <div className="m-hero">
      <div className="heroCopy">
        <h1>
          <TextMorph duration={320} respectReducedMotion>
            {org ? "Train your faculty." : "Find your career path."}
          </TextMorph>
          <br />
          <TextMorph duration={320} respectReducedMotion>
            {org ? "Prepare students for work." : "Show your skills."}
          </TextMorph>
        </h1>
        <p>
          {org
            ? "Plan a teacher workshop, run a vocational program or arrange internships for your students."
            : "Compare study options, explore internship fields or choose a skill to practise at work."}
        </p>
      </div>
      <HeroArt org={org} />
    </div>
  );
}
function CampusPlan() {
  return (
    <div className="m-split campusPlan">
      <div>
        <span>For colleges and universities</span>
        <h2>Plan a program for your campus</h2>
        <p>
          Start with the skills students need for placements. Agree on timing
          and how your team will review their progress.
        </p>
        <Link
          className="guideSource"
          href="/contact-us?audience=campus&topic=Campus%20program#enquiry"
        >
          Discuss a campus program <ArrowUpRight size={15} />
        </Link>
      </div>
      <ol className="campusProcess">
        <li>Discuss student needs</li>
        <li>Agree on course content and dates</li>
        <li>Run the program and review outcomes</li>
      </ol>
    </div>
  );
}
function Reach() {
  return (
    <div className="m-stats">
      {[
        ["2023", "Year founded"],
        ["14", "Internship fields"],
        ["3", "Internship formats"],
      ].map(([value, key]) => (
        <div key={key}>
          <strong>{value}</strong>
          {key}
        </div>
      ))}
    </div>
  );
}
function Logos() {
  return (
    <div
      id="collaborations"
      className="m-logos"
      aria-label="Featured institutions"
    >
      {photos.slice(0, 10).map((p) => (
        <Link href="/collaborations" key={p.src}>
          <img loading="lazy" src={p.src} alt={p.alt} />
        </Link>
      ))}
    </div>
  );
}
const programTopics: Record<string, string[]> = {
  "/internship": ["Internship formats", "Online", "Hybrid", "In Zirakpur"],
  "/college-courses": [
    "Course topics",
    "AI & Automation",
    "Communication",
    "Entrepreneurship",
  ],
  "/professional-courses": [
    "Course topics",
    "AI tools",
    "Digital marketing",
    "Communication",
  ],
  "/school-courses": [
    "Future Founders", "Business idea", "Prototype", "Pitch",
  ],
  "/assessments": [
    "TG Career SPACE",
    "Strength Finder",
    "Personality Assessment",
    "Career interests",
  ],
  "/career-counselling": [
    "Discussion notes",
    "Favourite subjects",
    "Career interests",
    "Next steps",
  ],
  "/study-abroad": [
    "Study options",
    "Country",
    "Entry requirements",
    "Living costs",
  ],
  "/jobs": ["Job search", "Role", "Required skills", "Work samples"],
  "/portfolio": ["Portfolio outline", "Project brief", "Results", "Reflection"],
  "/faculty-development": [
    "Faculty development",
    "Teaching methods",
    "Digital literacy",
    "AI tools",
  ],
  "/universities": [
    "Vocational subjects",
    "AI tools",
    "Office automation",
    "Communication",
  ],
  "/holistic-progress-card": [
    "Progress card",
    "Learning goal",
    "Observation",
    "Feedback",
  ],
  "/schools": [
    "Excellence Plan",
    "Student assessments",
    "Faculty development",
    "Holistic Progress Cards",
  ],
  "/leadership-training": [
    "Leadership topics",
    "Team dynamics",
    "Communication",
    "Conflict resolution",
  ],
  "/staff-upskilling": [
    "Practice plan",
    "Identify a skill gap",
    "Choose a work task",
    "Review progress",
  ],
  "/government-teachers": [
    "Training enquiries",
    "School teachers",
    "College faculty",
    "Group size",
  ],
  "/contract-workforce": [
    "Staffing questions",
    "Roles required",
    "Staff numbers",
    "Agency verification",
  ],
  "/colleges": [
    "Campus programs",
    "Skills training",
    "Internships",
    "Placement preparation",
  ],
};
function Miniature({ href }: { href: string }) {
  const path = href.split("?")[0]!;
  const topics = programTopics[path];
  return (
    <div className="m-mini" aria-hidden="true">
      <ProgramArt href={path} />
      {topics && (
        <div className="draftNote">
          <strong>{topics[0]}</strong>
          {topics.slice(1).map((line, i) => (
            <div key={line}>
              <span>0{i + 1}</span>
              {line}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
function Shelf({
  person,
  choose,
}: {
  person: Person;
  choose: (next: Person) => void;
}) {
  const { items, filters, headline, summary } = useServiceGuide(person);
  return (
    <div id="our-solutions" className="m-shelf" tabIndex={-1}>
      <div className="m-split">
        <div>
          <label className="m-select">
            <select
              aria-label="Services for"
              value={person.id}
              onChange={(e) => {
                const next = people.find((p) => p.id === e.target.value)!;
                choose(next);
              }}
            >
              {audiences("planner" in person).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nav}
                </option>
              ))}
            </select>
            <ChevronDown size={14} />
          </label>
          <h2>{headline}</h2>
        </div>
        <div>
          <p>{summary}</p>
        </div>
      </div>
      {filters}
      <div className="m-rail serviceIndex" key={headline}>
        {items.map((s, i) => (
          <Link
            {...pressFeedback}
            key={s.href}
            href={aboutService(person, s.href)}
            className={i < 2 ? "indexFeature" : "indexRow"}
          >
            {i < 2 ? (
              <Miniature href={s.href} />
            ) : (
              <ProgramArt href={s.href} mini />
            )}
            <div className="m-description">
              <h3>
                {s.name}
                <ArrowUpRight size={16} />
              </h3>
              <p>{s.goal}</p>
              <small data-live={s.status === "Available now"}>
                {accessLabel(person, s)}
              </small>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
function Programs() {
  const cards = [
    [
      "Faculty development",
      "Arrange a workshop on teaching methods, digital literacy or AI tools.",
      "Teacher workshops",
      "/faculty-development?audience=schools",
    ],
    [
      "Vocational training",
      "Explore AI tools, office automation and communication training.",
      "Explore subjects",
      "/universities?audience=campus",
    ],
    [
      "Campus internships",
      "Give students a project brief and a chance to explain their work to a mentor.",
      "Group internships",
      "/internship?audience=campus",
    ],
  ] as const;
  return (
    <div className="m-programs">
      <div className="m-split">
        <div>
          <span>TalentGro for institutions</span>
          <h2>
            Bring practical learning
            <br /> into the classroom
          </h2>
        </div>
        <p>
          Schools and colleges can arrange workshops for educators. Colleges can
          also arrange training and internships for students.
        </p>
      </div>
      <div className="m-trio">
        {cards.map(([title, body, action, href], i) => (
          <Link key={title} href={href}>
            <div className="m-figure" aria-hidden="true">
              <ProgramArt href={href} />
            </div>
            <div className="m-description">
              <h3>{title}</h3>
              <p>{body}</p>
              <strong>
                {action} <ChevronRight size={13} />
              </strong>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function ProgramGuide({ person }: { person: Person }) {
  const project = walks[person.id];
  const [step, setStep] = useState(0);
  return (
    <div id="walkthrough">
      <div className="m-split">
        <div>
          <span>{person.nav}</span>
          <h2>{project.heading}</h2>
        </div>
        <p>{project.description}</p>
      </div>
      <div className="m-case">
        <div className="m-caseWindow">
          <div className="m-tasklist">
            <strong>
              <GraduationCap size={18} /> {project.title}
            </strong>
            {project.steps.map(({ title }, i) => (
              <button
                key={i}
                aria-pressed={step === i}
                onClick={() => setStep(i)}
              >
                <span>0{i + 1}</span>
                {title}
              </button>
            ))}
          </div>
          <div className="m-task">
            <WalkVisual visual={project.steps[step]!.visual} />
            <span>
              Step {step + 1} of {project.steps.length}
            </span>
            <h3>{project.steps[step]!.title}</h3>
            <p>{project.steps[step]!.body}</p>
            <div className="m-ctas">
              <button
                className="m-btn"
                disabled={step === 0}
                onClick={() => setStep(step - 1)}
              >
                Previous
              </button>
              <button
                className="m-btn m-darkBtn"
                onClick={() => setStep((step + 1) % project.steps.length)}
              >
                {step === project.steps.length - 1
                  ? "Start again"
                  : "Next step"}{" "}
                <ChevronRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <GuideSource profile={person.id} />
      <ServiceComparison person={person} />
    </div>
  );
}
function Voices() {
  const [active, set] = useState(0);
  const quotes = [learners[1]!, learners[0]!, learners[4]!];
  return (
    <div className="m-voices" id="learner-stories">
      {quotes.map(({ name, quote, program }, index) => (
        <button
          aria-expanded={active === index}
          key={name}
          onClick={() => set(index)}
        >
          <span>{name}</span>
          {active === index && (
            <>
              <i>“</i>
              <blockquote>{quote}</blockquote>
              <small>{program}</small>
            </>
          )}
        </button>
      ))}
    </div>
  );
}
function FAQ({ person }: { person: Person }) {
  const questions =
    "planner" in person
      ? org.faq[people.indexOf(person) - 3]!
      : [
          [
            "How do I get access?",
            "Use the individual platform if you joined on your own. If your school or college arranged access, select its platform under Log in.",
          ],
          [
            "Which internship formats can I choose?",
            "TalentGro lists online, hybrid and office internships in Zirakpur. Ask your college which formats it accepts.",
          ],
          [
            "Are the career assessments available?",
            "Yes. TG Career SPACE starts in Class 6 and includes working professionals. Aptitude is available only for Classes 6–12.",
          ],
        ];
  return (
    <div className="m-faq" id="faq">
      <h2>Common questions</h2>
      <div>
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={16} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
export function Home({
  person,
  refresh,
}: {
  person: Person;
  refresh: () => void;
}) {
  const org = "planner" in person;
  function choose(next: Person) {
    const href = siteBase() + homeFor(next) + "#our-solutions";
    if (location.pathname + location.search + location.hash !== href) {
      history.pushState(null, "", href);
      refresh();
    }
    requestAnimationFrame(() => {
      const section = document.getElementById("our-solutions");
      section?.focus({ preventScroll: true });
      section?.scrollIntoView({ behavior: "instant" });
    });
  }

  return (
    <div className="m-frame" role="main">
      <Hero org={org} />
      <AudienceGuide selected={person} business={org} choose={choose} />
      <Shelf key={person.id} person={person} choose={choose} />
      <div className="m-gap" />
      <ProgramGuide key={"project-" + person.id} person={person} />
      {org ? <CampusPlan /> : <Preview person={person} />}
      {org && <Reach />}
      <Logos />
      <Programs />
      <CampusGallery />
      <Voices />
      <div className="m-gap" />
      <FAQ key={"faq-" + person.id} person={person} />
      <div className="m-gap" />
      <div className="m-close">
        <span>{person.nav}</span>
        <h2>
          {person.closingStart} {person.highlight}
          {person.closingEnd === "?" ? "?" : " " + person.closingEnd}
        </h2>
        <p>{person.closingCopy}</p>
        <Link
          className="m-btn m-darkBtn"
          href={
            person.destination
              ? aboutService(person, person.destination)
              : enquiryFor(person)
          }
        >
          {person.goal}
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
