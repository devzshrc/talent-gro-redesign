export type Page = {
  path: string;
  group: string;
  title: string;
  intro: string;
  color: number;
  steps: [string, string, string][];
  source: string;
};

// Keep existing article addresses. Each summary links to the full TalentGro article.
export const pages: Page[] = [
  {
    path: "/docs/career-assessment",
    group: "Individuals",
    title: "How career counselling works",
    color: 0,
    intro:
      "A career assessment can help you describe your strengths. A counsellor can help you decide what to do with that information.",
    steps: [
      [
        "Name the decision",
        "Decision",
        "Are you choosing a stream after Class 10, a degree or a new role? Start with the choice you face.",
      ],
      [
        "Review your interests",
        "Interests",
        "Consider which subjects or tasks you enjoy. Discuss how they fit with the strengths in your assessment.",
      ],
      [
        "Compare paths",
        "Options",
        "Ask which courses lead to the work you want to do. Check the entry requirements for each route.",
      ],
      [
        "Check the session details",
        "Booking",
        "Before booking, ask what the fee covers and what guidance you will receive after the session.",
      ],
    ],
    source: "https://talentg.io/blog/career-counselling-as-a-service-india",
  },
  {
    path: "/docs/internship-portfolio",
    group: "Individuals",
    title: "How to choose a college internship",
    color: 2,
    intro:
      "Look closely at the project and the support you will get. Both affect what you can learn and show an employer.",
    steps: [
      [
        "Choose a field",
        "Field",
        "Compare the tasks in each role with the skills you want to develop.",
      ],
      [
        "Check the format",
        "Format",
        "Compare remote and in-person work. Confirm the dates and your college’s requirements.",
      ],
      [
        "Ask about the project",
        "Project",
        "Find out what you will make, who will review it and how often you can speak with a mentor.",
      ],
      [
        "Record your contribution",
        "Portfolio",
        "Keep a record of your work and explain which part you completed. Check what you can share in a portfolio.",
      ],
    ],
    source: "https://talentg.io/blog/internships-for-college-students-in-india",
  },
  {
    path: "/docs/skill-programs",
    group: "Organizations",
    title: "Introduce Holistic Progress Cards",
    color: 1,
    intro:
      "TalentGro’s 90-day school guide starts with teacher preparation and a small classroom trial.",
    steps: [
      [
        "Days 1–30. Prepare teachers",
        "Prepare",
        "Agree on what teachers will observe. Choose the evidence they will record and explain the process to staff.",
      ],
      [
        "Days 31–60. Run a pilot",
        "Pilot",
        "Start with a small group of classes. Check how teachers record progress and where the process takes too much time.",
      ],
      [
        "Days 61–90. Extend the process",
        "Expand",
        "Review the pilot with teachers. Agree on a common format before introducing it to other classes.",
      ],
    ],
    source: "https://talentg.io/blog/hpc-implementation-90-day-school-plan",
  },
  {
    path: "/docs/campus-hiring",
    group: "Organizations",
    title: "Plan AI training for your team",
    color: 3,
    intro:
      "Start with a task your team already performs. Decide how much AI knowledge each role needs.",
    steps: [
      [
        "Identify the work",
        "Tasks",
        "Ask each department where staff spend time on routine writing, research or analysis.",
      ],
      [
        "Choose the level",
        "Level",
        "Separate general AI awareness from the hands-on training people need to use a tool in their role.",
      ],
      [
        "Review practice tasks",
        "Practice",
        "Ask the provider which workplace exercises the course includes and how employees will check the output.",
      ],
    ],
    source:
      "https://talentg.io/blog/ai-training-programs-for-corporates-in-india",
  },
  {
    path: "/blog/choosing-a-course",
    group: "Blog",
    title: "Which skill should you learn first?",
    color: 4,
    intro:
      "Start with a skill you can practise in your current studies. TalentGro’s student guide covers AI literacy, analysis and communication.",
    steps: [
      [
        "Choose a study goal",
        "Goal",
        "Pick a subject or career that interests you. Identify a task you want to do better.",
      ],
      [
        "Connect a skill to the task",
        "Skill",
        "Research calls for checking sources. Presentations call for clear explanations. Choose the skill your task needs.",
      ],
      [
        "Practise on coursework",
        "Practice",
        "Use a class assignment to practise. If you use AI for research or a presentation, check its output yourself.",
      ],
    ],
    source:
      "https://talentg.io/blog/future-skills-for-students-skills-to-learn-in-2026",
  },
  {
    path: "/blog/mentor-feedback",
    group: "Blog",
    title: "AI tools for teachers",
    color: 5,
    intro:
      "Choose a classroom task first. A lesson plan, a worksheet and a quiz each need a different kind of review.",
    steps: [
      [
        "Plan a lesson",
        "Lesson",
        "Specify the subject and class level. Check that the activities suit your students.",
      ],
      [
        "Prepare practice material",
        "Worksheet",
        "Turn the lesson topic into worksheet questions. Review the language and adjust the difficulty.",
      ],
      [
        "Check each answer",
        "Quiz",
        "Check the answers before sharing a quiz. Keep identifiable student information out of prompts.",
      ],
    ],
    source: "https://talentg.io/blog/ai-tools-for-teachers",
  },
];
