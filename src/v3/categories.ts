import type { Person } from "../discovery";

export type CategoryId =
  | "discover"
  | "experience"
  | "courses"
  | "colleges"
  | "progress"
  | "faculty"
  | "campus"
  | "teams";

export type CategoryDef = {
  id: CategoryId;
  label: string;
  tagline: string;
  iconHref: string;
};

export const individualCategories: readonly CategoryDef[] = [
  {
    id: "discover",
    label: "Assess & Guide",
    tagline: "Understand your strengths and choose a direction",
    iconHref: "/assessments",
  },
  {
    id: "experience",
    label: "Internships & Career",
    tagline: "Live mentor projects and career-ready résumés",
    iconHref: "/internship",
  },
  {
    id: "courses",
    label: "Courses & Startups",
    tagline: "Practical skills, AI tools, and founder launchpads",
    iconHref: "/school-courses",
  },
  {
    id: "colleges",
    label: "Colleges & Abroad",
    tagline: "Shortlist Indian colleges and international degrees",
    iconHref: "/study-abroad",
  },
];

export const orgCategories: readonly CategoryDef[] = [
  {
    id: "progress",
    label: "Progress & Guidance",
    tagline: "Holistic Progress Cards, assessments, and counselling",
    iconHref: "/holistic-progress-card",
  },
  {
    id: "faculty",
    label: "Educator Workshops",
    tagline: "Mentor-led faculty development and digital teaching",
    iconHref: "/faculty-development",
  },
  {
    id: "campus",
    label: "Student Programs",
    tagline: "Cohort vocational skilling and group internships",
    iconHref: "/colleges",
  },
  {
    id: "teams",
    label: "Teams & Network",
    tagline: "Leadership coaching, staff upskilling, and alumni",
    iconHref: "/corporates",
  },
];

export function categoriesFor(organization: boolean) {
  return organization ? orgCategories : individualCategories;
}

export function categoryForService(
  href: string,
  person: Person,
): CategoryDef {
  const org = "planner" in person;
  const path = href.split("?")[0]!;
  if (!org) {
    if (path === "/assessments" || path === "/career-counselling")
      return individualCategories[0]!;
    if (path === "/internship" || path === "/resume-builder")
      return individualCategories[1]!;
    if (path === "/university-finder" || path === "/study-abroad")
      return individualCategories[3]!;
    return individualCategories[2]!;
  }
  if (
    path === "/holistic-progress-card" ||
    path === "/schools" ||
    path === "/group-assessments" ||
    path === "/group-counselling"
  ) {
    return orgCategories[0]!;
  }
  if (path === "/faculty-development" || path === "/government-teachers") {
    return orgCategories[1]!;
  }
  if (
    path === "/leadership-training" ||
    path === "/staff-upskilling" ||
    path === "/corporates" ||
    path === "/alumni-network"
  ) {
    return orgCategories[3]!;
  }
  return orgCategories[2]!;
}
