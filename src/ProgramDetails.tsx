import {
  BookOpen, Brain, BriefcaseBusiness, CalendarDays, ChartNoAxesCombined,
  Compass, Download, FileCheck2, GraduationCap, Handshake, Landmark,
  Laptop, Lightbulb, MapPin, MessagesSquare, MonitorPlay, PencilLine,
  Presentation, School, Shapes, Users, Video, type LucideIcon
} from "lucide-react";
import { aboutService, type Person } from "./discovery";
import { SiteLink } from "./SiteLink";

type Point = [LucideIcon, string, string, string?];
type Outline = [string, ...Point[]];

// Short reading guides based on the program pages linked in published.json.
const school: Outline = ["Compare school plans",
  [FileCheck2,"Basic","Create Holistic Progress Cards for every class."],
  [School,"Excellence","Keep the progress cards and add AI tools and TG Career SPACE."],
];
const campus: Outline = ["From class to work",
  [ChartNoAxesCombined,"Assess skills","Identify gaps in students’ technical and communication skills."],
  [Laptop,"Plan training","Choose topics such as AI tools, office automation and productivity."],
  [BriefcaseBusiness,"Apply skills","Students work on live projects. Top interns can get placement support."],
];
const founder: Outline = ["From idea to pitch",
  [Lightbulb,"Find a problem","Identify who would use your idea and why."],
  [Shapes,"Make a prototype","Build a first version that shows how your idea works."],
  [Presentation,"Pitch the idea","Explain the problem and demonstrate your solution."],
];
const counselling: Outline = ["Your counselling session",
  [FileCheck2,"Before the call","Complete the included TG Career SPACE assessment so the expert can review your reports."],
  [Video,"45 minutes on video","Discuss your results with a career expert. Parents can join the call."],
  [Compass,"Your next decision","Compare the options that fit your interests and strengths."],
];
const outlines: Record<string,Outline> = {
  "/career-counselling": counselling,
  "/career-counselling?for=professionals": counselling,
  "/schools":school, "/holistic-progress-card":school,
  "/colleges":campus, "/universities":campus,
  "/courses/future-founder":founder, "/courses/startup-launchpad":founder,
  "/school-courses":founder,
  "/study-abroad":["When to start",
    [BookOpen,"After Class 10","Check which subjects and exams your preferred course requires."],
    [GraduationCap,"After Class 12","Shortlist bachelor’s degrees and check application deadlines."],
    [Landmark,"During college","Compare master’s programs and prepare your documents."],
  ],
  "/university-finder":["Compare Indian colleges",
    [PencilLine,"Entry requirements","Check which entrance exams each college accepts."],
    [Landmark,"Fees","Compare course fees against your budget."],
    [ChartNoAxesCombined,"Outcomes","Review placements alongside college rankings."],
  ],
  "/resume-builder":["Prepare your résumé",
    [PencilLine,"Choose a design","Start with a template or upload your existing résumé."],
    [FileCheck2,"Review suggestions","Check what needs attention before you apply."],
    [Download,"Save a PDF","Download your résumé for free, without a watermark."],
  ],
  "/internship":["Choosing an internship",
    [MapPin,"Format","Compare online, hybrid and in-person options."],
    [CalendarDays,"College requirements","Confirm which formats your college accepts before you apply."],
    [Handshake,"Project work","Work on a live project with an industry mentor."],
  ],
  "/faculty-development":["Workshop topics",
    [Presentation,"Teaching methods","Explore approaches to classroom teaching."],
    [MonitorPlay,"Digital literacy","Build confidence with digital classroom tools."],
    [Brain,"AI for educators","Explore how AI tools can support teaching."],
  ],
  "/corporates":["Training options",
    [Users,"Leadership","Choose individual coaching or workshops for teams."],
    [MessagesSquare,"Communication","Practise handling conflict at work."],
    [Laptop,"Digital skills","Focus on AI readiness and workplace productivity."],
  ],
};

export function ProgramDetails({path, person}:{path:string;person:Person}) {
  let outline = outlines[path];
  if (path === "/internship" && person.id === "campus") outline = campus;
  if (path === "/assessments" || path === "/group-assessments") {
    outline = ["Inside TG Career SPACE",
      [Lightbulb,"Strengths","See what you do well and how your strengths work together.","/strength-finder"],
      [Users,"Personality","Explore how you think, feel and work with others.","/personality-assessment"],
      [Compass,"Career interests","Connect the work you enjoy with careers and courses.","/career-audit"],
      [Shapes,"Aptitude","Verbal, numerical and spatial reasoning for Classes 6–12 only.","/aptitude-assessment"],
    ];
  }
  if (!outline) return null;
  const [title,...points] = outline;
  return <section className="programOutline">
    <h2>{title}</h2>
    <ul>{points.map(([Icon,name,detail,href])=>
      <li key={name}><Icon size={23} strokeWidth={1.65} aria-hidden/>
        <strong>{href && path === "/assessments" ? (
          <SiteLink href={aboutService(person, href)}>{name} <span aria-hidden>↗</span></SiteLink>
        ) : name}</strong><span>{detail}</span>
      </li>)}</ul>
  </section>;
}
