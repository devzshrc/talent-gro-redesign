import type { Person } from "./discovery";

export type Visual =
  | ["rows", string, ...[string, string][]]
  | ["finding", string, string, string]
  | ["flow", string, string, string, string];

type Walk = {
  heading: string;
  description: string;
  title: string;
  source: string;
  steps: { title: string; body: string; visual: Visual }[];
};

function step(title: string, body: string, visual: Visual) {
  return { title, body, visual };
}

// Each guide follows a published TalentGro page. Availability stays in discovery.ts.
export const walks: Record<Person["id"], Walk> = {
  college: {
    heading: "How a TalentGro internship works",
    description:
      "You work on a project with a mentor. Check which fields and formats your college accepts before you start.",
    title: "Internship guide",
    source: "https://talentg.io/online-internship",
    steps: [
      step(
        "Choose a field",
        "Pick the kind of work you want to do. TalentGro lists internships in technology, business and creative fields.",
        [
          "rows",
          "Internship fields",
          ["Web development", "Build websites"],
          ["Research", "Analyse and report"],
          ["Content creation", "Create digital content"],
        ],
      ),
      step(
        "Compare formats",
        "You can work online from India. Hybrid internships include some days at the Zirakpur office.",
        [
          "rows",
          "Where you work",
          ["Online", "From home"],
          ["Hybrid", "Home and office"],
          ["In person", "Zirakpur, Punjab"],
        ],
      ),
      step(
        "Check college requirements",
        "Ask your placement office which formats count towards your degree and how many hours you need.",
        ["flow", "Before you start", "Format", "Hours", "Approval"],
      ),
      step(
        "Work with a mentor",
        "Online interns attend live classes, speak with mentors and take part in project reviews.",
        ["flow", "Project support", "Learn", "Practise", "Review"],
      ),
      step(
        "Document your work",
        "The internship certificate records your project and hours. Keep it with the work you can share.",
        [
          "finding",
          "Internship certificate",
          "Project and hours",
          "Show your college what you worked on and how much time you spent.",
        ],
      ),
    ],
  },
  school: {
    heading: "Which subjects keep your options open?",
    description:
      "Start with your interests. Compare the subjects and entrance exams you need for courses in India or abroad.",
    title: "Study choices",
    source: "https://talentg.io/study-abroad",
    steps: [
      step(
        "Start with your interests",
        "Think about the subjects you enjoy and where you want to study. Your marks also matter for admission.",
        [
          "rows",
          "What to consider",
          ["Interests", "What you enjoy"],
          ["Marks", "Entry requirements"],
          ["Goals", "What you want to study"],
        ],
      ),
      step(
        "Choose subjects after Class 10",
        "Check which subjects and exams your preferred degree requires before you choose a stream.",
        ["flow", "Work back from a degree", "Degree", "Subjects", "Exams"],
      ),
      step(
        "Compare colleges in India",
        "Compare entrance exams and fees. Look at placement information for the colleges on your list.",
        [
          "rows",
          "College Finder",
          ["Admission", "Entrance exams"],
          ["Cost", "Course fees"],
          ["Careers", "Placements"],
        ],
      ),
      step(
        "Consider studying abroad",
        "After Class 12, compare countries and universities that offer your chosen bachelor’s degree.",
        ["flow", "Study abroad", "Country", "Course", "University"],
      ),
      step(
        "Check your application",
        "Review the documents and deadlines with a parent. Each university decides who gets admission.",
        [
          "rows",
          "Application checklist",
          ["Documents", "What to send"],
          ["Deadlines", "When to apply"],
        ],
      ),
    ],
  },
  professional: {
    heading: "Which skill would help you at work?",
    description:
      "Compare the topics in TalentGro’s course catalogue. Ask which levels and dates are open to working professionals.",
    title: "Course guide",
    source: "https://talentg.io/courses",
    steps: [
      step(
        "Automate a task",
        "AI Tools & Automation covers prompts, AI agents and automated workflows.",
        ["flow", "AI Tools & Automation", "Prompts", "Agents", "Workflows"],
      ),
      step(
        "Reach customers online",
        "Digital marketing covers search, social media and advertising. Analytics helps you understand which activities reach your audience.",
        [
          "rows",
          "Digital marketing",
          ["Search", "SEO"],
          ["Advertising", "Online ads"],
          ["Measurement", "Analytics"],
        ],
      ),
      step(
        "Speak with confidence",
        "Master Communication covers spoken English, public speaking and job interviews.",
        [
          "rows",
          "Communication skills",
          ["Interviews", "Spoken English"],
          ["Presentations", "Public speaking"],
          ["At work", "Workplace communication"],
        ],
      ),
      step(
        "Develop sales skills",
        "Sales and Marketing Mastery covers finding customers, pitching and handling objections.",
        ["flow", "Sales conversations", "Find leads", "Pitch", "Respond"],
      ),
      step(
        "Compare course levels",
        "Check the level, class hours and fees before you choose a course. Ask which sessions fit your working hours.",
        [
          "rows",
          "Questions for TalentGro",
          ["Level", "Basic or advanced?"],
          ["Timetable", "When are classes?"],
          ["Cost", "What fees apply?"],
        ],
      ),
    ],
  },
  schools: {
    heading: "What can your teachers learn?",
    description:
      "TalentGro runs faculty development programs for school teachers. Choose a focus for your next workshop.",
    title: "School workshops",
    source: "https://talentg.io/schools",
    steps: [
      step(
        "Identify a teaching need",
        "Start with the methods teachers use in class. Ask which faculty sessions fit the subjects they teach.",
        [
          "rows",
          "Faculty development",
          ["Teaching", "Classroom methods"],
          ["Digital skills", "Tools for teachers"],
        ],
      ),
      step(
        "Explore AI tools",
        "Discuss how staff can use AI for classroom activities and office automation.",
        [
          "rows",
          "Staff workshop topics",
          ["Classroom", "AI tools"],
          ["School office", "Automation"],
        ],
      ),
      step(
        "Include student guidance",
        "Ask how teachers and parents can use assessment reports to discuss subject and career choices.",
        ["flow", "Career guidance", "Interests", "Report", "Discussion"],
      ),
      step(
        "Choose a format",
        "TalentGro lists online, on-campus and hybrid sessions. Confirm which formats fit your school.",
        [
          "rows",
          "Session formats",
          ["On campus", "At your school"],
          ["Online", "Live sessions"],
          ["Hybrid", "Both formats"],
        ],
      ),
      step(
        "Discuss the workshop",
        "Share your teaching priorities and ask TalentGro to confirm the workshop plan and dates.",
        ["flow", "School enquiry", "Topic", "Format", "Dates"],
      ),
    ],
  },
  campus: {
    heading: "From campus training to an internship",
    description:
      "Plan a program around the skills your students need. TalentGro works with colleges on training, internships and faculty development.",
    title: "Campus programs",
    source: "https://talentg.io/colleges-and-universities",
    steps: [
      step(
        "Discuss student needs",
        "Tell TalentGro which skills students need for placements. Agree on the course content and timing.",
        ["flow", "Program design", "Goals", "Content", "Timing"],
      ),
      step(
        "Choose training topics",
        "Compare technical training with communication skills. Ask how students can apply each skill in a project.",
        [
          "rows",
          "Training topics",
          ["Technical", "AI and automation"],
          ["Communication", "Interviews and speaking"],
        ],
      ),
      step(
        "Involve faculty",
        "Faculty sessions cover digital literacy, AI tools and office automation for educators.",
        [
          "rows",
          "Faculty sessions",
          ["AI literacy", "AI tools"],
          ["Productivity", "Office automation"],
        ],
      ),
      step(
        "Arrange internships",
        "Your placement team can arrange group internships. Students work on live projects with mentors.",
        ["flow", "Group internships", "Field", "Project", "Review"],
      ),
      step(
        "Review the program",
        "Agree on what the campus needs to know about student work and how TalentGro will report it.",
        [
          "rows",
          "Program review",
          ["Projects", "What did students do?"],
          ["Outcomes", "Which skills did they use?"],
        ],
      ),
    ],
  },
  employer: {
    heading: "What does your team need to practise?",
    description:
      "Explore leadership coaching, team workshops and digital skills training.",
    title: "Employer training",
    source: "https://talentg.io/corporates",
    steps: [
      step(
        "Identify the audience",
        "Individual coaching focuses on a leader’s skills. Team workshops focus on how people work together.",
        [
          "rows",
          "Leadership formats",
          ["Individual", "Coaching"],
          ["Team", "Workshops"],
        ],
      ),
      step(
        "Develop individual leaders",
        "Discuss communication, emotional intelligence and strategic thinking as coaching priorities.",
        [
          "rows",
          "Individual coaching",
          ["Communication", "Executive presence"],
          ["Strategy", "Decision making"],
        ],
      ),
      step(
        "Plan a team workshop",
        "Team leadership topics include group dynamics, conflict resolution and collaboration.",
        [
          "finding",
          "Team leadership",
          "Conflict resolution",
          "How does your team handle a disagreement?",
        ],
      ),
      step(
        "Consider digital skills",
        "Identify which teams need help with AI tools or automation in their daily work.",
        [
          "rows",
          "Staff development",
          ["Technology", "AI readiness"],
          ["Productivity", "Automation"],
        ],
      ),
      step(
        "Discuss a training plan",
        "Tell TalentGro which teams would take part. Ask about content and timing for your organization.",
        ["flow", "Training enquiry", "Team", "Skills", "Format"],
      ),
    ],
  },
  government: {
    heading: "Training for public institutions",
    description:
      "TalentGro lists collaborations with government colleges. Ask about training for your institution. Government program availability is unconfirmed.",
    title: "Institution enquiries",
    source: "https://talentg.io/collaborations",
    steps: [
      step(
        "Review existing collaborations",
        "TalentGro’s gallery includes Government College of Education and Government PG College for Women.",
        [
          "rows",
          "Institution gallery",
          ["Collaboration", "Govt College of Education"],
          ["MoU", "Govt PG College for Women"],
        ],
      ),
      step(
        "Identify the group",
        "Specify whether the request is for school teachers, college faculty or students.",
        [
          "rows",
          "Who needs training?",
          ["Schools", "Teachers or students"],
          ["Colleges", "Faculty or students"],
        ],
      ),
      step(
        "Ask about teacher training",
        "Use the school and college workshop topics to describe what your educators need.",
        [
          "rows",
          "Faculty topics",
          ["Teaching", "Classroom methods"],
          ["Technology", "Digital literacy and AI"],
        ],
      ),
      step(
        "Describe the format",
        "Ask about online and on-campus options for your institutions.",
        ["flow", "Training request", "Location", "Format", "Dates"],
      ),
      step(
        "Confirm the scope",
        "Contact TalentGro to check which services it can provide to your institution.",
        [
          "finding",
          "Government enquiries",
          "Confirm availability",
          "Discuss your requirements before you set a date.",
        ],
      ),
    ],
  },
};
