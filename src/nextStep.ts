import { enquiryFor, searchable, type Person } from "./discovery";
type Decision = {
  label: string;
  title: string;
  advice: string;
  question: string;
};
type Guide = {
  heading: string;
  hint: string;
  prompt: string;
  options: Decision[];
};

const classes: Guide = {
  heading: "Start with your class",
  hint: "TG Career SPACE and Future Founders start in Class 6.",
  prompt: "Which class are you in?",
  options: [
    {
      label: "Classes 6–9",
      title: "Start with subjects",
      advice:
        "Discuss the subjects you enjoy and the careers that interest you. Explore your strengths with TG Career SPACE.",
      question:
        "I’m in Classes 6–9. Can I get guidance on subject choices before Class 10?",
    },
    {
      label: "Classes 10–12",
      title: "Compare course plans",
      advice:
        "Explore Future Founders to develop a business idea, build a prototype and pitch it to mentors.",
      question:
        "I’m in Classes 10–12. Which courses can I join, and when would they start?",
    },
  ],
};
const campusInternships: Guide = {
  heading: "Plan a group internship",
  hint: "Check how many students can join, when mentors review work and what records your college receives.",
  prompt: "What do you need to plan?",
  options: [
    {
      label: "Group size",
      title: "Check capacity first",
      advice:
        "Count students by department. Ask how many students each mentor can review.",
      question:
        "We’re planning group internships. What group sizes, mentor ratios and fees can you support?",
    },
    {
      label: "Semester dates",
      title: "Schedule the reviews",
      advice:
        "Mark exam weeks first. Leave time between feedback and the final submission.",
      question:
        "Can you fit a group internship around our exams? When would mentors review each project?",
    },
    {
      label: "Completion records",
      title: "Agree on the evidence",
      advice:
        "TalentGro lists the project and hours on the internship certificate. Ask which records your college receives.",
      question:
        "What completion records, feedback and project evidence will our campus receive for each student?",
    },
  ],
};
const guides: Record<string, Guide> = {
  "/school-courses": classes,
  "/internship": {
    heading: "Check campus access",
    hint: "Check which projects, formats and hours your college accepts.",
    prompt: "Has your college arranged an internship?",
    options: [
      {
        label: "Yes",
        title: "Check your campus invitation",
        advice:
          "Ask your placement office for the project brief, deadline and sign-in instructions.",
        question:
          "My college arranged an internship. How do I access the project brief and check my submission date?",
      },
      {
        label: "I’m not sure",
        title: "Ask your placement office",
        advice:
          "Check whether your department has a TalentGro group this semester.",
        question:
          "How can I check whether my college participates in TalentGro internships this semester?",
      },
      {
        label: "No",
        title: "Check your college’s rules",
        advice:
          "Ask your placement officer if the college accepts an internship you arrange yourself.",
        question:
          "How do I apply directly for an internship?",
      },
    ],
  },
  "/professional-courses": {
    heading: "Compare course topics",
    hint: "Select a skill to see what the course covers and ask about class times.",
    prompt: "What do you want to practise?",
    options: [
      {
        label: "AI tools",
        title: "AI & Automation",
        advice:
          "Write prompts, build an AI agent and automate tasks with no-code tools.",
        question:
          "Which AI & Automation level fits my experience? When are the live classes?",
      },
      {
        label: "Marketing",
        title: "Digital Marketing",
        advice:
          "Explore search, social media and online advertising. Advanced topics include analytics and automation.",
        question:
          "Which digital marketing classes cover analytics? What are the dates and fees?",
      },
      {
        label: "Speaking",
        title: "Master Communication",
        advice: "Practise interviews, presentations and workplace English.",
        question:
          "Which sessions include interview practice and presentations? When can I join?",
      },
    ],
  },
  "/faculty-development": {
    heading: "Plan a faculty workshop",
    hint: "Choose a topic to ask about a workshop for your educators.",
    prompt: "What would your faculty like to learn?",
    options: [
      {
        label: "Teaching methods",
        title: "Classroom practice",
        advice: "Share the subjects and classes your teachers work with.",
        question:
          "Which teaching methods can your mentors cover in a faculty workshop?",
      },
      {
        label: "AI tools",
        title: "AI for educators",
        advice:
          "Ask about using AI to prepare lessons and classroom materials.",
        question:
          "Can our faculty practise preparing lesson plans and worksheets with AI? What are the dates and fees?",
      },
      {
        label: "Digital skills",
        title: "Office automation",
        advice:
          "Identify the routine office tasks your team wants to automate.",
        question:
          "Which office automation tools do you cover in staff workshops?",
      },
    ],
  },
  "/universities": {
    heading: "Compare vocational subjects",
    hint: "Choose a subject and ask which topics your campus can include.",
    prompt: "Which subject fits your students?",
    options: [
      [
        "Entrepreneurship",
        "Identify a customer problem and prepare a business pitch.",
      ],
      ["AI & Automation", "Explore prompts, AI agents and no-code automation."],
      [
        "Data Visualization",
        "Turn a spreadsheet into a chart and explain a trend.",
      ],
      ["Digital Marketing", "Explore SEO, online advertising and analytics."],
      [
        "Sales Mastery",
        "Practise a pitch, respond to objections and track leads.",
      ],
      [
        "Master Communication",
        "Present a proposal and answer audience questions.",
      ],
    ].map(([label, advice]) => ({
      label: label!,
      advice: advice!,
      title: label!,
      question: `Could you share the ${label} training plan for our campus, including project work, fees and semester dates?`,
    })),
  },
};
export function decisionFor(person: Person, path: string) {
  if (person.id === "school" && path === "/assessments") return classes;
  if (person.id === "campus" && path === "/internship")
    return campusInternships;
  return guides[path];
}
export function draftFor(person: Person, name: string, choice: number) {
  return enquiryFor(person, name).replace(
    "#enquiry",
    "&choice=" + choice + "#enquiry",
  );
}
export function draftQuestion(
  person: Person,
  topic: string,
  choice: string | null,
) {
  if (!choice || !/^\d+$/.test(choice)) return;
  const service = searchable(person).find(
    (s) => topic === person.name + " · " + s.name,
  );
  return (
    service &&
    decisionFor(person, service.href)?.options[Number(choice)]?.question
  );
}
