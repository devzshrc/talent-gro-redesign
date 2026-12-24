import { ServiceArt } from "./ServiceArt";

const programTopics: Record<string, readonly string[]> = {
  "/holistic-progress-card": ["Teacher view", "Student view", "Parent view"],
  "/schools": ["Progress cards", "AI tools", "Career SPACE"],
  "/group-assessments": ["Career assessment", "Visual report"],
  "/group-counselling": ["Assessment review", "Study choices"],
  "/faculty-development": ["Teaching methods", "Digital literacy", "AI tools"],
  "/vocational-basket": ["Digital literacy", "AI tools"],
  "/colleges": ["Skills training", "Live projects", "Placement preparation"],
  "/universities": ["AI tools", "Office automation", "Communication"],
  "/internship": ["Project work", "Mentor reviews"],
  "/courses/startup-launchpad": ["Research", "Prototype", "Pitch"],
  "/alumni-network": ["Internship alumni", "Course alumni"],
  "/leadership-training": ["Individual coaching", "Team workshops"],
  "/staff-upskilling": ["AI readiness", "Digital skills"],
  "/corporates": ["Team needs", "Training plan"],
  "/government-teachers": ["Faculty workshops", "Availability by enquiry"],
  "/government-skilling": ["Student training", "Availability by enquiry"],
};

export function OrganizationProgramPreview({ href }: { href: string }) {
  const topics = programTopics[href];
  return (
    <div className="program-card-preview org-program-preview">
      <ServiceArt href={href} />
      {topics && (
        <ul className="org-program-topics" role="list">
          {topics.map((topic) => <li key={topic}>{topic}</li>)}
        </ul>
      )}
    </div>
  );
}
