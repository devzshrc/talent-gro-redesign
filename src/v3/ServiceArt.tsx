import { City, type Building } from "./City";

const programs: Record<string, Building> = {
  "/holistic-progress-card": "resume",
  "/schools": "campus",
  "/group-assessments": "lab",
  "/group-counselling": "guidance",
  "/faculty-development": "courses",
  "/vocational-basket": "internship",
  "/colleges": "campus",
  "/universities": "courses",
  "/internship": "internship",
  "/courses/startup-launchpad": "launch",
  "/alumni-network": "network",
  "/leadership-training": "guidance",
  "/staff-upskilling": "courses",
  "/corporates": "office",
  "/government-teachers": "courses",
  "/government-skilling": "campus",
};

export function ServiceArt({href}: {href: string}) {
  return <div className="service-sketch" aria-hidden="true">
    <City name={programs[href] ?? "campus"}/>
  </div>;
}
