import type { Person } from "../discovery";

export type ConciseServiceCopy = {
  /** Single crisp scannable line (7-10 words max, no prose walls). */
  oneLiner: string;
  /** Short factual meta pill (price, free tag, or format). */
  meta: string;
};

const byPath: Record<string, ConciseServiceCopy> = {
  "/assessments": {
    oneLiner: "Map strengths, personality and aptitude from Class 6.",
    meta: "₹2,400 + GST",
  },
  "/career-counselling": {
    oneLiner: "Discuss your options with a mentor in a 45-minute video call.",
    meta: "₹3,100–₹5,500 + GST",
  },
  "/study-abroad": {
    oneLiner: "Shortlist countries, universities and application timelines.",
    meta: "1-on-1 guidance",
  },
  "/school-courses": {
    oneLiner: "Build a prototype and pitch your idea to mentors.",
    meta: "Classes 6–12",
  },
  "/university-finder": {
    oneLiner: "Compare Indian college fees, exams and placements.",
    meta: "Free tool",
  },
  "/internship": {
    oneLiner: "Work on a live project with a dedicated mentor.",
    meta: "Online · Hybrid · In-person",
  },
  "/college-courses": {
    oneLiner: "Live classes in AI, marketing, sales and communication.",
    meta: "Live classes",
  },
  "/professional-courses": {
    oneLiner: "Live courses in automation, AI and workplace skills.",
    meta: "Working pros",
  },
  "/resume-builder": {
    oneLiner: "Format your résumé cleanly and download a free PDF.",
    meta: "Free PDF",
  },
  "/courses/startup-launchpad": {
    oneLiner: "Test a business idea, build a prototype and pitch it.",
    meta: "Founder track",
  },
  "/holistic-progress-card": {
    oneLiner: "Share student progress with teachers, learners and families.",
    meta: "Classes 1–12",
  },
  "/schools": {
    oneLiner: "Progress cards, AI tools and TG Career SPACE together.",
    meta: "School bundle",
  },
  "/group-assessments": {
    oneLiner: "Help students compare study options using their strengths.",
    meta: "School cohorts",
  },
  "/group-counselling": {
    oneLiner: "Discuss assessment results with a career counsellor.",
    meta: "Class cohorts",
  },
  "/faculty-development": {
    oneLiner: "Explore teaching methods and practise using AI in class.",
    meta: "Mentor-led FDP",
  },
  "/vocational-basket": {
    oneLiner: "Hands-on digital literacy and AI sessions for students.",
    meta: "School sessions",
  },
  "/colleges": {
    oneLiner: "Skills training, live internships and placement prep.",
    meta: "Campus-wide",
  },
  "/universities": {
    oneLiner: "Applied AI tools, automation and communication tracks.",
    meta: "Student cohorts",
  },
  "/alumni-network": {
    oneLiner: "Explore profiles of learners who completed TalentGro.",
    meta: "Learner directory",
  },
  "/leadership-training": {
    oneLiner: "Manager coaching and team communication workshops.",
    meta: "1-on-1 or teams",
  },
  "/staff-upskilling": {
    oneLiner: "AI readiness and digital skills built for your team.",
    meta: "Team cohorts",
  },
  "/corporates": {
    oneLiner: "Plan training around your team’s goals and skill gaps.",
    meta: "Custom scope",
  },
  "/government-teachers": {
    oneLiner: "Plan workshops for teachers at public institutions.",
    meta: "Public sector",
  },
  "/government-skilling": {
    oneLiner: "Arrange skills training for students in your region.",
    meta: "Public sector",
  },
};

export function conciseCopyFor(
  href: string,
  person: Person,
  fallbackDetails: string,
): ConciseServiceCopy {
  const path = href.split("?")[0]!;
  if (path === "/assessments" && person.id !== "school") {
    return {
      ...byPath[path]!,
      oneLiner: "Explore careers that match your strengths and interests.",
    };
  }
  if (path === "/internship" && "planner" in person) {
    return {
      oneLiner: "Arrange a mentored internship for a group of students.",
      meta: "For groups",
    };
  }
  return (
    byPath[path] ?? {
      oneLiner: fallbackDetails,
      meta: "TalentGro",
    }
  );
}
