import { courseScenes } from "./CourseScenes";
import { learnerScenes } from "./LearnerScenes";
import { institutionScenes } from "./InstitutionScenes";
import "./serviceScenes.css";

const scenes = { ...learnerScenes, ...courseScenes, ...institutionScenes };
export type ScenePath = keyof typeof scenes;
export function sceneFor(href: string) {
  const path = href.split("?")[0]!;
  return Object.hasOwn(scenes, path) ? scenes[path as ScenePath] : undefined;
}

export function ServiceIllustration({ href }: { href: string }) {
  const Art = sceneFor(href);
  if (!Art) return null;
  return (
    <svg
      className="serviceIllustration"
      data-service={href.split("?")[0]}
      viewBox="0 0 240 160"
      aria-hidden="true"
      fill="none"
      stroke="var(--scene-ink)"
      strokeWidth={2}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <Art />
    </svg>
  );
}
export function SolutionScene({ href }: { href: string }) {
  return (
    <div className="solutionArt" aria-hidden="true">
      <ServiceIllustration href={href} />
    </div>
  );
}
