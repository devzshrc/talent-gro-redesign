import { useEffect, useRef } from "react";
import { ChoiceTable } from "./LandingChoices";
import { ArrowUpRight } from "lucide-react";
import type { Person } from "../discovery";
import { walks } from "../walks";
import { LandingHeading } from "./LandingHeading";
import { GuideDrawing, type Drawing } from "./GuideDrawing";
import "./programExamples.css";

type Scene = [Drawing, string, string];

const scenes: Record<Person["id"], Scene[]> = {
  school: [
    [
      "scope",
      "Find your interests",
      "List subjects you enjoy outside exam season.",
    ],
    [
      "degree",
      "Plan for Class 11",
      "Check which subjects your chosen degree requires.",
    ],
    [
      "compare",
      "Shortlist colleges",
      "Compare fees, entrance exams and placements.",
    ],
    [
      "passport",
      "Check entry rules",
      "See which Class 12 results universities abroad accept.",
    ],
  ],
  college: [
    [
      "desk",
      "Pick a project",
      "Build a website, analyse data or create digital content.",
    ],
    ["format", "Choose a format", "Choose online, hybrid or in-person work."],
    [
      "review",
      "Refine your draft",
      "Use your mentor’s feedback to improve your first draft.",
    ],
    [
      "award",
      "Show your work",
      "Keep your project and a certificate of your hours.",
    ],
  ],
  professional: [
    ["skills", "Choose a skill", "Pick a work task you want to do better."],
    [
      "report",
      "Bring an example",
      "Use a real brief, presentation or weekly report.",
    ],
    [
      "mic",
      "Practise out loud",
      "Explain your approach as you would to a client.",
    ],
    [
      "feedback",
      "Try it at work",
      "Use the skill and ask a colleague for feedback.",
    ],
  ],
  schools: [
    [
      "classroom",
      "Choose a focus",
      "Ask teachers which classroom task takes the most time.",
    ],
    ["schedule", "Plan the workshop", "Agree on group size, date and format."],
    [
      "lesson",
      "Test a new method",
      "Ask teachers to try it with a topic they already teach.",
    ],
    [
      "observations",
      "Review the lesson",
      "Compare how students responded to the new method.",
    ],
  ],
  campus: [
    [
      "gaps",
      "Identify skill gaps",
      "List skills students need to practise for placement interviews.",
    ],
    [
      "desk",
      "Design a project",
      "Choose a brief that uses one of those skills.",
    ],
    [
      "review",
      "Schedule feedback",
      "Give students time to review drafts with mentors.",
    ],
    [
      "pitch",
      "Practise your pitch",
      "Have students present their project and explain their decisions.",
    ],
  ],
  employer: [
    [
      "delivery",
      "Choose a format",
      "Match team members to coaching or a group workshop.",
    ],
    [
      "conflict",
      "Set a goal",
      "Pick a decision or conversation your team finds difficult.",
    ],
    [
      "practice",
      "Practise together",
      "Practise resolving conflicts and making decisions together.",
    ],
    ["followup", "Follow up", "Review what changed at your next team meeting."],
  ],
  government: [
    [
      "invite",
      "Identify participants",
      "List the institutions and teaching teams involved.",
    ],
    [
      "teacherGoal",
      "Set a teaching goal",
      "Choose one classroom skill for teachers to practise.",
    ],
    [
      "schedule",
      "Plan each session",
      "Agree on dates and locations for each group.",
    ],
    [
      "response",
      "Gather feedback",
      "Ask teachers what they tried and where they need help.",
    ],
  ],
};

const timelineTitles: Partial<Record<Person["id"], string>> = {
  schools: "From teacher workshop to classroom",
  professional: "Put a new skill to work",
  campus: "From project brief to placement interview",
  government: "Plan a teacher training program",
};

export function ProgramExamples({ person }: { person: Person }) {
  const guide = walks[person.id];
  const sequence = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = sequence.current;
    if (
      !list ||
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    // A row shares a short stagger. Steps entering separately start immediately.
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting, intersectionRatio } of entries) {
          if (!isIntersecting || intersectionRatio < 0.1) continue;
          const step = target as HTMLElement;
          step.style.setProperty("--delay", order++ * 80 + "ms");
          step.classList.add("in-view");
          observer.unobserve(step);
        }
      },
      { threshold: 0.1 },
    );
    for (const tile of list.querySelectorAll(".scene-art"))
      observer.observe(tile);
    return () => observer.disconnect();
  }, [person.id]);
  return (
    <section
      key={person.id}
      className="wl-section wl-container program-examples"
      aria-labelledby="program-examples-heading"
    >
      <LandingHeading
        id="program-examples-heading"
        title={timelineTitles[person.id] ?? guide.heading}
        description={
          person.id === "college"
            ? "Check your college’s internship credit rules first."
            : undefined
        }
      >
        {!("planner" in person) && (
          <a className="wl-text-link" href={guide.source}>
            {person.id === "college"
              ? "View internship details"
              : person.exampleLink}{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </LandingHeading>
      <ol ref={sequence} className="guide-scenes" role="list">
        {scenes[person.id].map(([drawing, title, caption], index) => (
          <li key={drawing}>
            <div className="scene-art" aria-hidden="true">
              <span>0{index + 1}</span>
              <GuideDrawing name={drawing} />
            </div>
            <div className="scene-copy">
              <h3>{title}</h3>
              <p>{caption}</p>
            </div>
          </li>
        ))}
      </ol>
      <ChoiceTable person={person} />
    </section>
  );
}
