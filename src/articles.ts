export type Page = {
  path: string;
  group: string;
  title: string;
  intro: string;
  color: number;
  steps: [string, string, string][];
  example: string;
};
export const pages: Page[] = [
  {
    path: "/docs/career-assessment",
    group: "Individuals",
    title: "Career assessments",
    color: 0,
    intro:
      "Use your assessment results to choose a small project that tests whether a career fits you.",
    steps: [
      [
        "Read your results",
        "Review",
        "Start with two strengths you recognise and one result that surprises you. For each one, write down a time you used that skill at school, at work or at home. If you cannot think of an example, mark it as a question for your counsellor.",
      ],
      [
        "Compare two roles",
        "Compare",
        "Find a recent job description for each role. Highlight the verbs. A marketing analyst might compare results and present findings. A content strategist might interview customers and plan stories. Which tasks would you want to repeat every week?",
      ],
      [
        "Run a small experiment",
        "Try it",
        "Give yourself an afternoon to try one task from each role. Keep the materials the same so you can compare the work itself. Record what held your attention, where you needed help and whether you wanted to keep going.",
      ],
      [
        "Prepare for counselling",
        "Discuss",
        "Bring your results, both samples and one question to the session. Ask which course or internship would let you test the part of the role you still know least about.",
      ],
    ],
    example:
      "For a college festival, compare registrations across three channels. Then write a short invitation for the channel with the fewest sign-ups. Which task would you choose again?",
  },
  {
    path: "/docs/internship-portfolio",
    group: "Individuals",
    title: "Build an internship portfolio",
    color: 2,
    intro:
      "Turn one internship project into a work sample that explains your decisions and your contribution.",
    steps: [
      [
        "Define the brief",
        "Brief",
        "Write one sentence that names the audience and the decision they needed to make. Specify what you owned and what your team supplied.",
      ],
      [
        "Show your process",
        "Process",
        "Pick one decision that changed the outcome. Include the alternative you considered and the evidence that helped you choose. A small annotated chart can explain more than a screenshot of an entire dashboard.",
      ],
      [
        "Check permissions",
        "Review",
        "Ask your mentor what you can share publicly. Remove customer details, internal links and private figures. If you recreate the work with sample data, label it clearly.",
      ],
      [
        "Publish the result",
        "Share",
        "Put the recommendation at the top. Add a short explanation, the work sample and a link to your résumé. Open every link in a signed-out window before sending it to a recruiter.",
      ],
    ],
    example:
      "“I compared cost per registration across three channels. I recommended a smaller test on the channel with fewer leads because it had the lowest cost per confirmed attendee.”",
  },
  {
    path: "/docs/skill-programs",
    group: "Organizations",
    title: "Plan a skills program",
    color: 1,
    intro:
      "Build an eight-week program around one task learners should be able to complete independently.",
    steps: [
      [
        "Choose a learning outcome",
        "Goal",
        "Ask a teacher or team lead for an example of good work. Turn it into an observable task. For example, a learner should be able to clean a spreadsheet and explain one finding to a non-technical audience.",
      ],
      [
        "Map starting skills",
        "Assess",
        "In weeks one and two, give everyone the same short exercise. Record which steps learners can complete alone and where they need help. Use the gaps to group practice sessions.",
      ],
      [
        "Schedule guided practice",
        "Practice",
        "In weeks three to five, demonstrate one task, let learners try it with new material and review the result together. Assign an owner to each review so feedback arrives before the next exercise.",
      ],
      [
        "Review progress",
        "Review",
        "In weeks six to eight, ask learners to complete a comparable task without help. Compare the two samples using the same criteria. Share one improvement and one next step with each learner.",
      ],
    ],
    example:
      "An assessment might ask learners to find duplicate rows, choose a chart and explain a trend. Score each step separately so a strong chart cannot hide a data error.",
  },
  {
    path: "/docs/campus-hiring",
    group: "Organizations",
    title: "Run a campus hiring drive",
    color: 3,
    intro:
      "Give the placement team and hiring managers a shared way to review work samples and prepare interviews.",
    steps: [
      [
        "Agree on the role",
        "Brief",
        "List three tasks a new hire would perform during the first month. Ask the hiring manager which skills candidates need on day one and which they can learn after joining.",
      ],
      [
        "Design a work sample",
        "Task",
        "Choose one representative task and provide the same brief, sample materials and time limit to each candidate. Explain the evaluation criteria before the exercise.",
      ],
      [
        "Align reviewers",
        "Review",
        "Have two reviewers independently score a practice submission. Discuss any disagreement and revise unclear criteria before reviewing candidate work.",
      ],
      [
        "Prepare the shortlist",
        "Interview",
        "Record the evidence behind each decision. Give interviewers a specific question about the candidate’s approach. Tell candidates when they can expect an update.",
      ],
    ],
    example:
      "For an analyst role, give candidates a small sample dataset. Ask them to identify one reporting error and explain how correcting it changes the recommendation.",
  },
  {
    path: "/blog/choosing-a-course",
    group: "Blog",
    title: "Before you choose a course",
    color: 4,
    intro:
      "A course title tells you the subject. The final assignment tells you what you will actually practise.",
    steps: [
      [
        "Start at the finish",
        "Outcome",
        "Imagine showing a recruiter your work a month from now. What would you put on the screen? If you want to work in analytics, you might want a dashboard that answers a real business question. Look for a course where you build one yourself.",
      ],
      [
        "Read a sample assignment",
        "Sample",
        "Compare the instructions in two course outlines. One may ask you to follow a tutorial. Another may give you a messy dataset and ask you to choose which numbers matter. Both can help, but they train different skills.",
      ],
      [
        "Find the feedback loop",
        "Feedback",
        "Look for a chance to revise the work. Ask who reviews it, what kind of comments you receive and whether you can submit a second version. The difference between those versions is often the best story to tell in an interview.",
      ],
    ],
    example:
      "Ask the instructor, “Can you show me an example of a first draft and what the learner changed after feedback?”",
  },
  {
    path: "/blog/mentor-feedback",
    group: "Blog",
    title: "Feedback learners can use",
    color: 5,
    intro:
      "A useful mentor comment gives a learner something specific to try in the next draft.",
    steps: [
      [
        "Name the decision",
        "Notice",
        "“Improve the presentation” leaves a learner guessing. Point to the exact moment you lost the thread. Perhaps the slide compares three options but never says which one the team should choose.",
      ],
      [
        "Ask for one change",
        "Revise",
        "Give the learner a clear constraint. Ask them to put the recommendation in the slide title and keep only the evidence needed to defend it. Leave the design choices to them.",
      ],
      [
        "Close the loop",
        "Reflect",
        "At the next review, put both drafts side by side. Ask what changed and why. If the learner can explain the difference, ask where else they could apply the same idea.",
      ],
    ],
    example:
      "“I can see the totals, but I cannot tell which campaign to repeat. What would you recommend if we could fund only one?”",
  },
];
