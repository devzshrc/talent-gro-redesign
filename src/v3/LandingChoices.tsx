import {
  ArrowRight, ArrowUpRight, Bookmark, BookOpen, BriefcaseBusiness, Building2,
  Compass, GraduationCap, Handshake, House, Laptop, Megaphone, MessagesSquare,
  Mic, MonitorSmartphone, Presentation, ScanSearch, School, Workflow, type LucideIcon,
} from "lucide-react";
import { pages } from "../articles";
import type { Person } from "../discovery";
import { SiteLink } from "../SiteLink";
import "./landingChoices.css";

type Audience = Person["id"];
type Option = [icon: LucideIcon, name: string, description: string];
const training: Option[] = [
  [Laptop, "Online", "Connect teams across locations. Check devices and internet access first."],
  [School, "On campus", "Practise together in one room. Arrange space and materials for the group."],
  [MonitorSmartphone, "Hybrid", "Combine remote and on-site sessions. Decide which activities need a shared space."],
];
const choices: Record<Audience, Option[]> = {
  school: [
    [ScanSearch, "Assessment", "Explore your strengths. Start with the subjects you enjoy."],
    [MessagesSquare, "Counselling", "Talk through a stream or degree choice. Bring your marks and questions."],
    [GraduationCap, "College search", "Shortlist colleges by course and budget. Check their entry requirements."],
  ],
  college: [
    [House, "Online", "Work from home in India. Check when you’ll need to join live classes."],
    [MonitorSmartphone, "Hybrid", "Work from home and on site. Plan travel to Zirakpur on office days."],
    [Building2, "In person", "Work at the Zirakpur office. Confirm the hours and your daily commute."],
  ],
  professional: [
    [Workflow, "AI tools", "Save time on routine work. Bring a task you repeat each week."],
    [Mic, "Public speaking", "Practise for presentations and interviews. Prepare a short introduction."],
    [Megaphone, "Marketing", "Learn to reach new customers. Pick a product to promote."],
  ],
  schools: training,
  government: training,
  campus: [
    [BriefcaseBusiness, "Internships", "Help students build a portfolio. Check project hours and credit rules."],
    [Presentation, "Interview practice", "Prepare students for placements. Identify target roles and skill gaps."],
    [BookOpen, "Faculty training", "Explore AI tools with teachers. Choose a classroom task to practise."],
  ],
  employer: [
    [Compass, "Coaching", "Develop individual leadership skills. Bring a decision to discuss."],
    [Handshake, "Team workshop", "Practise resolving disagreements. Choose a situation the team knows."],
    [Workflow, "AI training", "Improve everyday workflows. Identify a task your team repeats."],
  ],
};

const headings: Record<Audience, string> = {
  school: "Which kind of guidance fits?",
  college: "Compare internship formats",
  professional: "Which skill do you want to build?",
  schools: "Compare workshop formats",
  government: "Compare workshop formats",
  campus: "Compare campus programs",
  employer: "Compare team training options",
};

export function ChoiceTable({ person }: { person: Person }) {
  return (
    <section className="choice-table" id="comparison" tabIndex={-1} aria-labelledby="choice-title">
      <h3 id="choice-title">{headings[person.id]}</h3>
      <ul className="choice-formats" role="list">
        {choices[person.id].map(([Icon, name, description]) => (
          <li key={name}>
            <Icon size={28} strokeWidth={1.65} aria-hidden="true" />
            <h4>{name}</h4>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const guideSummaries = [
  "See how a counsellor can turn your assessment results into a shortlist of study options.",
  "Check the project brief, mentor support and work you can keep for your portfolio.",
  "Plan a 90-day rollout, from teacher preparation to a trial in one classroom.",
  "Choose a task your team already does and match the training to each role.",
  "Compare AI literacy, data analysis and communication through tasks you can practise.",
  "Learn what to check before using an AI-generated lesson plan, worksheet or quiz.",
];

const featured: Record<Audience, number> = {
  school: 0, college: 1, professional: 4, schools: 2, campus: 5, employer: 3, government: 5,
};

export function FeaturedGuides({ person }: { person: Person }) {
  const lead = pages[featured[person.id]]!;
  const others = ("planner" in person ? [2, 3, 5] : [0, 1, 4]).map(i => pages[i]!).filter(page => page !== lead);
  return (
    <section className="wl-campus-strip" id="guides" tabIndex={-1} aria-labelledby="guide-title">
      <div className="wl-strip-head">
        <h3 id="guide-title">Featured guides</h3>
        <div className="wl-strip-links">
          <SiteLink href="/blog">All guides <ArrowUpRight size={15} aria-hidden /></SiteLink>
        </div>
      </div>
      <div className="reading-list">
        <SiteLink href={lead.path}>
          <strong>
            {lead.title}
            <Bookmark className="guide-bookmark" aria-hidden strokeWidth={1.5} />
          </strong>
          <p>{guideSummaries[featured[person.id]]}</p>
          <span>Read guide <ArrowRight size={16} aria-hidden /></span>
        </SiteLink>
        {others.map(page => (
          <SiteLink key={page.path} href={page.path}>
            <strong>{page.title}</strong><ArrowRight size={18} aria-hidden />
          </SiteLink>
        ))}
      </div>
    </section>
  );
}

export function ProjectStory({ organization = false }: { organization?: boolean }) {
  return (
    <article className="project-story">
      <ProjectSketch web={organization} />
      {organization ? <>
        <div>
          <span>Gomji · Geeta University</span>
          <h3>45 days in web development and design</h3>
        </div>
        <p>Through Geeta University’s partnership with TalentGro, Gomji completed the internship and reports finishing among the top interns in the field.</p>
      </> : <>
        <div>
          <span>Pushpa Rani · Data analytics and finance</span>
          <h3>Where did the marketing budget go?</h3>
        </div>
        <p>Pushpa cleaned campaign data in Excel. Her Power BI dashboards compared cost per lead and return on investment across platforms.</p>
      </>}
    </article>
  );
}


function ProjectSketch({ web }: { web: boolean }) {
  return (
    <svg className="project-sketch" viewBox="0 0 158 126" fill="#fffefd" stroke="#514e49"
      strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g transform="rotate(-5 78 62)">
        <rect x="16" y="23" width="121" height="90" rx="9" stroke="none" fill="#655745" opacity=".12" />
        <rect x="13" y="18" width="121" height="90" rx="9" />
        <path d="M13 37h121M25 28h1m7 0h1m7 0h1" />
        {web ? <>
          <rect x="24" y="48" width="45" height="48" rx="4" fill="#edf4fe" />
          <circle cx="55" cy="60" r="4" fill="#ff965a" />
          <path d="m25 83 15-17 12 13 6-5 10 11M81 52h40M81 62h29M81 72h35" fill="none" />
          <rect x="81" y="83" width="25" height="9" rx="4" fill="#ff965a" />
        </> : <>
          <path d="M25 50h24M25 58h14M25 95h56" />
          <rect x="29" y="78" width="10" height="17" rx="2" />
          <rect x="47" y="69" width="10" height="26" rx="2" fill="#ffdab7" />
          <rect x="65" y="53" width="10" height="42" rx="2" fill="#ff965a" />
          <path d="M103 48a18 18 0 1 0 18 18h-18z" />
          <path d="M108 43v18h18a18 18 0 0 0-18-18Z" fill="#ff965a" />
        </>}
      </g>
      <path d="m116 75 31 18-13 3 7 14-8 4-7-15-9 10z" fill={web ? "#90bdff" : "#ffab74"} />
      <path d="m137 15 6-7m-1 16 10-2" stroke="#ee8747" strokeWidth="3" />
    </svg>
  );
}
