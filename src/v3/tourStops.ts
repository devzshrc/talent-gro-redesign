export type TourVisual =
  | {
      kind: "bars";
      caption: string;
      items: readonly { label: string; value: string; pct: number }[];
    }
  | {
      kind: "steps";
      caption: string;
      items: readonly { title: string; note: string }[];
    };

export type TourStop = {
  href: string;
  shortTitle: string;
  /** Ultra-short mono tag shown in the quiet list row (price, free, or format). */
  tag: string;
  /** Factual subtitle inside the floating preview card. */
  meta: string;
  /** Clean, single-surface visual preview (zero nested cards). */
  visual: TourVisual;
};

/**
 * Curated product-tour stops for all 7 TalentGro audiences.
 * Every href matches src/catalog.json and every fact matches src/published.json.
 */
export const tourStopsByAudience: Record<string, readonly TourStop[]> = {
  school: [
    {
      href: "/assessments",
      shortTitle: "TG Career SPACE",
      tag: "₹2,400",
      meta: "Classes 6–12 · ₹2,400 + GST",
      visual: {
        kind: "bars",
        caption: "Sample strength profile",
        items: [
          { label: "Creative thinking", value: "Strong", pct: 88 },
          { label: "Analytical reasoning", value: "High", pct: 76 },
          { label: "Communication", value: "Growing", pct: 68 },
        ],
      },
    },
    {
      href: "/career-counselling",
      shortTitle: "Career Counselling",
      tag: "45 min",
      meta: "1-on-1 video call · ₹3,100–₹5,500 + GST",
      visual: {
        kind: "steps",
        caption: "How a session works",
        items: [
          { title: "Review report", note: "Strengths & interests" },
          { title: "45-min call", note: "Students & parents" },
          { title: "Clear shortlist", note: "Subjects & careers" },
        ],
      },
    },
    {
      href: "/university-finder",
      shortTitle: "College Finder",
      tag: "Free",
      meta: "Free self-serve tool · Indian colleges",
      visual: {
        kind: "steps",
        caption: "Compare side by side",
        items: [
          { title: "Tuition & fees", note: "Public & private" },
          { title: "Entrance exams", note: "CUET, JEE, NEET" },
          { title: "Placements", note: "Published records" },
        ],
      },
    },
    {
      href: "/school-courses",
      shortTitle: "Future Founders",
      tag: "Class 6–12",
      meta: "Mentor-led student cohort",
      visual: {
        kind: "steps",
        caption: "From idea to pitch",
        items: [
          { title: "Pick problem", note: "Real school need" },
          { title: "Build prototype", note: "With live mentors" },
          { title: "Pitch live", note: "Mentor panel review" },
        ],
      },
    },
  ],
  college: [
    {
      href: "/internship",
      shortTitle: "Internships",
      tag: "Mentor-led",
      meta: "Online · Hybrid · In-person",
      visual: {
        kind: "steps",
        caption: "Internship workflow",
        items: [
          { title: "Choose field", note: "Tech, research, growth" },
          { title: "Mentor sprints", note: "Weekly live reviews" },
          { title: "Portfolio proof", note: "Reviewed deliverable" },
        ],
      },
    },
    {
      href: "/college-courses",
      shortTitle: "Skill Courses",
      tag: "Live",
      meta: "AI, marketing, sales & communication",
      visual: {
        kind: "steps",
        caption: "Built around college",
        items: [
          { title: "Live classes", note: "Compare hours & fees" },
          { title: "Applied tasks", note: "Real project briefs" },
          { title: "Work samples", note: "Ready for interviews" },
        ],
      },
    },
    {
      href: "/resume-builder",
      shortTitle: "Resume Builder",
      tag: "Free PDF",
      meta: "Free self-serve tool · ATS-safe PDF",
      visual: {
        kind: "steps",
        caption: "Three quick steps",
        items: [
          { title: "Pick layout", note: "Or upload existing" },
          { title: "Check clarity", note: "Clean hierarchy" },
          { title: "Export PDF", note: "Free download" },
        ],
      },
    },
    {
      href: "/study-abroad",
      shortTitle: "Study Abroad",
      tag: "1-on-1",
      meta: "Course selection & overseas applications",
      visual: {
        kind: "steps",
        caption: "Overseas roadmap",
        items: [
          { title: "Shortlist", note: "Country & budget fit" },
          { title: "Applications", note: "Exams, SOP & dates" },
          { title: "Final offers", note: "Compare clearly" },
        ],
      },
    },
  ],
  professional: [
    {
      href: "/professional-courses",
      shortTitle: "Skill Courses",
      tag: "Live",
      meta: "Automation, AI, marketing & communication",
      visual: {
        kind: "steps",
        caption: "Practical upskilling",
        items: [
          { title: "Pick skill", note: "Matched to your role" },
          { title: "Live practice", note: "Real workplace tasks" },
          { title: "Apply at work", note: "Immediate workflows" },
        ],
      },
    },
    {
      href: "/career-counselling?for=professionals",
      shortTitle: "Career Counselling",
      tag: "45 min",
      meta: "1-on-1 video call · ₹3,100–₹5,500 + GST",
      visual: {
        kind: "steps",
        caption: "Role transition call",
        items: [
          { title: "Target role", note: "Audit current skills" },
          { title: "45-min call", note: "Honest trade-offs" },
          { title: "90-day plan", note: "Clear next move" },
        ],
      },
    },
    {
      href: "/resume-builder",
      shortTitle: "Resume Builder",
      tag: "Free PDF",
      meta: "Clean layout · Free PDF export",
      visual: {
        kind: "steps",
        caption: "Sharpen your résumé",
        items: [
          { title: "Upload CV", note: "Or start fresh" },
          { title: "Highlight impact", note: "Clear outcomes" },
          { title: "Download PDF", note: "Recruiter-ready" },
        ],
      },
    },
    {
      href: "/assessments",
      shortTitle: "TG Career SPACE",
      tag: "₹2,400",
      meta: "Online report · ₹2,400 + GST",
      visual: {
        kind: "bars",
        caption: "Sample work-style profile",
        items: [
          { label: "Strategic thinking", value: "Strong", pct: 90 },
          { label: "Communication", value: "High", pct: 84 },
          { label: "Execution", value: "High", pct: 78 },
        ],
      },
    },
  ],
  schools: [
    {
      href: "/faculty-development",
      shortTitle: "Faculty Workshops",
      tag: "Live FDP",
      meta: "Mentor-led educator workshops · 1,000+ schools",
      visual: {
        kind: "steps",
        caption: "Workshop format",
        items: [
          { title: "Live demo", note: "Pedagogy & AI tools" },
          { title: "Hands-on lab", note: "Build lesson assets" },
          { title: "Next-day use", note: "Ready templates" },
        ],
      },
    },
    {
      href: "/holistic-progress-card",
      shortTitle: "Holistic Progress Card",
      tag: "PARAKH",
      meta: "PARAKH-NCERT aligned · Basic & Excellence plans",
      visual: {
        kind: "bars",
        caption: "Sample 360° competency view",
        items: [
          { label: "Critical thinking", value: "Proficient", pct: 84 },
          { label: "Collaboration", value: "Advanced", pct: 91 },
          { label: "Digital fluency", value: "Proficient", pct: 79 },
        ],
      },
    },
    {
      href: "/group-counselling",
      shortTitle: "Career Counselling",
      tag: "Cohorts",
      meta: "Structured class guidance · Classes 8–12",
      visual: {
        kind: "steps",
        caption: "School cohort flow",
        items: [
          { title: "Group by class", note: "Collect questions" },
          { title: "Review reports", note: "Visual strengths" },
          { title: "Guide streams", note: "Clarity for families" },
        ],
      },
    },
    {
      href: "/vocational-basket",
      shortTitle: "Digital Skills",
      tag: "Students",
      meta: "Digital literacy & AI sessions for schools",
      visual: {
        kind: "steps",
        caption: "Applied student sessions",
        items: [
          { title: "Core habits", note: "Responsible AI use" },
          { title: "Mini project", note: "Hands-on practice" },
          { title: "Grade-ready", note: "Tailored by class" },
        ],
      },
    },
  ],
  campus: [
    {
      href: "/internship",
      shortTitle: "Group Internships",
      tag: "Cohorts",
      meta: "Available for groups · Department cohorts",
      visual: {
        kind: "steps",
        caption: "Campus cohort pipeline",
        items: [
          { title: "Match fields", note: "By department" },
          { title: "Mentor sprints", note: "Guided projects" },
          { title: "Placement proof", note: "Reviewed portfolio" },
        ],
      },
    },
    {
      href: "/universities",
      shortTitle: "Skills Training",
      tag: "Semester",
      meta: "AI tools, office automation & communication",
      visual: {
        kind: "steps",
        caption: "Cohort skill track",
        items: [
          { title: "Scope gaps", note: "Technical & soft" },
          { title: "Live labs", note: "Applied workflows" },
          { title: "Cohort demo", note: "Tangible outputs" },
        ],
      },
    },
    {
      href: "/faculty-development",
      shortTitle: "Faculty Workshops",
      tag: "Live FDP",
      meta: "Modern teaching methods & AI for faculty",
      visual: {
        kind: "steps",
        caption: "Faculty development",
        items: [
          { title: "Teaching goal", note: "Department brief" },
          { title: "Mentor lab", note: "AI & pedagogy" },
          { title: "Classroom use", note: "Immediate adoption" },
        ],
      },
    },
    {
      href: "/alumni-network",
      shortTitle: "Alumni Network",
      tag: "Directory",
      meta: "Verified profiles of TalentGro completers",
      visual: {
        kind: "steps",
        caption: "Visible learner proof",
        items: [
          { title: "Real projects", note: "Interns & courses" },
          { title: "Filter tracks", note: "By skill domain" },
          { title: "Cohort signal", note: "Verified profiles" },
        ],
      },
    },
  ],
  employer: [
    {
      href: "/leadership-training",
      shortTitle: "Leadership",
      tag: "Managers",
      meta: "1-on-1 coaching or team workshops",
      visual: {
        kind: "steps",
        caption: "Manager capability",
        items: [
          { title: "Identify gap", note: "Team challenges" },
          { title: "Live labs", note: "Communication & alignment" },
          { title: "Apply daily", note: "Practical habits" },
        ],
      },
    },
    {
      href: "/staff-upskilling",
      shortTitle: "Staff Training",
      tag: "AI & Digital",
      meta: "AI readiness & digital fluency for teams",
      visual: {
        kind: "steps",
        caption: "Workplace fluency",
        items: [
          { title: "Audit tasks", note: "Role workflows" },
          { title: "Hands-on labs", note: "AI & digital tools" },
          { title: "Team adoption", note: "Daily efficiency" },
        ],
      },
    },
    {
      href: "/corporates",
      shortTitle: "Custom Programs",
      tag: "Tailored",
      meta: "Scoped around your team & calendar",
      visual: {
        kind: "steps",
        caption: "Custom delivery",
        items: [
          { title: "Define goals", note: "Size & outcomes" },
          { title: "Build track", note: "Online or on-site" },
          { title: "Run cohort", note: "Mentor-led sessions" },
        ],
      },
    },
  ],
  government: [
    {
      href: "/government-teachers",
      shortTitle: "Teacher Training",
      tag: "Public FDP",
      meta: "Faculty workshops for public institutions",
      visual: {
        kind: "steps",
        caption: "District workshop scope",
        items: [
          { title: "Define cohort", note: "Schools & locations" },
          { title: "Set syllabus", note: "Pedagogy & AI tools" },
          { title: "Deliver FDP", note: "Mentor-led batches" },
        ],
      },
    },
    {
      href: "/government-skilling",
      shortTitle: "Skills Training",
      tag: "Regional",
      meta: "Youth skilling tracks for public cohorts",
      visual: {
        kind: "steps",
        caption: "Regional skilling scope",
        items: [
          { title: "Map learners", note: "Region & stage" },
          { title: "Choose tracks", note: "Applied job skills" },
          { title: "Run batches", note: "Structured delivery" },
        ],
      },
    },
  ],
};
