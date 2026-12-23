const displayNames: Record<string, string> = {
  "/faculty-development": "Faculty development",
  "/government-teachers": "Teacher training",
  "/government-skilling": "Student training",
  "/courses/startup-launchpad": "Startup launchpad",
  "/group-counselling": "Career counselling",
  "/career-counselling": "Career counselling",
  "/group-assessments": "Student assessments",
  "/resume-builder": "Resume builder",
  "/study-abroad": "Study abroad",
  "/university-finder": "College finder",
  "/school-courses": "Future Founders",
  "/holistic-progress-card": "Holistic progress card",
  "/alumni-network": "Alumni network",
};

export function serviceName(service: {href: string; name: string}) {
  return displayNames[service.href.split("?")[0]!] ?? service.name;
}
