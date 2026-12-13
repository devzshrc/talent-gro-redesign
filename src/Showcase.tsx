import { MorphLabel } from "./MorphLabel";
import { PlaybackIcon } from "./PlaybackIcon";
import { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  LoaderCircle,
  MousePointer2,
  FileSpreadsheet,
  Presentation,
  ChartColumn,
  ClipboardCheck,
  Users,
  GraduationCap,
} from "lucide-react";
import { Friend } from "./Friend";
import "./showcase.css";

const project = {
  heading: "From internship to portfolio",
  description:
    "Follow a sample data analytics internship. See how a student turns a marketing brief into a project they can show employers.",
  title: "Marketing budget analysis",
  action: "Submit",
  done: "Submitted",
  tasks: [
    "Clean the campaign data",
    "Compare cost per lead",
    "Present the findings",
  ],
  captions: [
    [
      "Work on a real brief",
      "Use campaign data to find which channels bring in the most leads for the budget.",
    ],
    [
      "Find the right project",
      "Match your interests and skills with an internship you want to try.",
    ],
    [
      "Build practical skills",
      "Clean data in Excel, build a dashboard and explain what the numbers mean.",
    ],
    [
      "Get mentor feedback",
      "Ask a mentor to review your work before you share the final version.",
    ],
    [
      "Keep a record of your work",
      "Add the project, your findings and your certificate to your portfolio.",
    ],
  ],
  status: ["Matching skills", "Analytics match"],
  tags: ["Excel", "Power BI", "Presentation"],
  speaker: "Mentor",
  messages: [
    "Can you compare channels?",
    "I added cost per lead.",
    "Great. Include that chart.",
  ],
  log: [
    "Brief received",
    "Data cleaned",
    "Dashboard built",
    "Feedback added",
    "Project submitted",
    "Portfolio updated",
  ],
};
const hiring = {
  heading: "From campus to shortlist",
  description:
    "Follow a sample hiring drive. See how a placement team and an employer use skill assessments to choose candidates for interviews.",
  title: "Junior analyst hiring",
  action: "Share",
  done: "Shared",
  tasks: [
    "Confirm role requirements",
    "Review skill assessments",
    "Prepare the shortlist",
  ],
  captions: [
    [
      "Plan a campus drive",
      "Define the role, agree on the skills to assess and share the shortlist with the hiring team.",
    ],
    [
      "Match skills to the role",
      "Compare candidate strengths with the skills the employer needs.",
    ],
    [
      "Choose what to assess",
      "For an analyst role, test spreadsheet skills, data analysis and communication.",
    ],
    [
      "Coordinate with employers",
      "Clarify requirements with the hiring team before you invite students.",
    ],
    [
      "Follow each milestone",
      "See how a placement drive moves from the first brief to interview invitations.",
    ],
  ],
  status: ["Reviewing skills", "Shortlist ready"],
  tags: ["Spreadsheets", "Data analysis", "Communication"],
  speaker: "Hiring team",
  messages: [
    "Can we test Excel skills?",
    "I added a practical task.",
    "Ready to invite students.",
  ],
  log: [
    "Role confirmed",
    "Students invited",
    "Tests completed",
    "Results reviewed",
    "Shortlist shared",
    "Interviews booked",
  ],
};

export function Showcase({ organization }: { organization: boolean }) {
  const data = organization ? hiring : project;
  const root = useRef<HTMLElement>(null);
  const [visible, show] = useState(false);
  const [playing, play] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      show(!!entry?.isIntersecting),
    );
    observer.observe(root.current!);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      if (motion.matches) play(false);
    };
    motion.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stop);
    };
  }, []);
  useEffect(() => {
    if (!visible || !playing) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % 12), 950);
    return () => clearInterval(id);
  }, [visible, playing]);
  const step = Math.min(3, Math.floor(frame / 2));
  const complete = frame >= 8;
  const tag = Math.floor(frame / 2) % 3;
  const Tag = (
    organization
      ? [ClipboardCheck, Users, GraduationCap]
      : [FileSpreadsheet, ChartColumn, Presentation]
  )[tag]!;
  function caption(i: number) {
    return (
      <div className="storyCopy">
        <h3>{data.captions[i]![0]}</h3>
        <p>{data.captions[i]![1]}</p>
      </div>
    );
  }
  const ready = frame % 6 >= 3;
  return (
    <section
      id="walkthrough"
      ref={root}
      className="showcase"
      data-running={visible && playing}
    >
      <h2>{data.heading}</h2>
      <div className="storyLead">
        <p>{data.description}</p>
        <button
          onClick={() => play(!playing)}
          aria-label={playing ? "Pause example" : "Play example"}
        >
          <PlaybackIcon playing={playing} />
        </button>
      </div>
      <div className="storyGrid">
        <div className="storyMain">
          <div className="sampleWindow" aria-hidden="true">
            <div className="sampleTop">
              <i />
              <i />
              <i />
              <span />
            </div>
            <div className="sampleBody">
              <div className="sampleRail">
                {[75, 90, 52, 84, 68].map((n) => (
                  <i key={n} style={{ width: n + "%" }} />
                ))}
              </div>
              <div className="sampleSheet">
                <div className="sheetTitle">
                  {data.title}
                  <span data-done={complete}>
                    {complete ? data.done : data.action}
                  </span>
                </div>
                {data.tasks.map((task, i) => (
                  <div key={task} className="sampleTask">
                    <i data-done={step > i}>
                      {step > i && <Check size={12} />}
                    </i>
                    {task}
                    <em />
                  </div>
                ))}
                <div className="sampleFoot">
                  <i />
                  <i />
                </div>
                {(playing || frame > 0) && (
                  <div
                    className="guide"
                    style={{
                      transform:
                        step === 3
                          ? "translate(0,0)"
                          : "translate(-75%," + (step + 1) * 100 + "%)",
                      opacity: complete ? 0 : 1,
                    }}
                  >
                    <MousePointer2 size={18} fill="#9934ff" color="#9934ff" />
                    <Friend id={0} />
                  </div>
                )}
              </div>
            </div>
          </div>
          {caption(0)}
        </div>
        <div className="scene">
          {caption(1)}
          <div className="sceneArt" aria-hidden="true">
            <div className="lineup">
              {[0, 4, 2, 1, 3, 5].map((i) => (
                <span key={i} data-up={i === frame % 6}>
                  <Friend id={i} />
                </span>
              ))}
            </div>
            <div className="statusPill">
              {ready ? (
                <CheckCircle2 size={15} color="#00ad58" />
              ) : (
                <LoaderCircle className="spin" size={15} color="#9452ff" />
              )}
              <MorphLabel phrase>{data.status[+ready]!}</MorphLabel>
            </div>
          </div>
        </div>
        <div className="scene">
          {caption(2)}
          <div className="sceneArt" aria-hidden="true">
            <div className="skillPill">
              <Tag size={19} color={["#149957", "#e39c10", "#4169db"][tag]} />
              <MorphLabel phrase>{data.tags[tag]!}</MorphLabel>
            </div>
          </div>
        </div>
        <div className="scene">
          {caption(3)}
          <div className="sceneArt" aria-hidden="true">
            <div className="conversation" key={Math.floor(frame / 4)}>
              <span>
                <Friend id={frame >= 4 && frame < 8 ? 0 : 2} />
                {frame >= 4 && frame < 8
                  ? organization
                    ? "Placement team"
                    : "Student"
                  : data.speaker}
              </span>
              <div>{data.messages[Math.floor(frame / 4)]}</div>
            </div>
          </div>
        </div>
        <div className="scene">
          {caption(4)}
          <div className="sceneArt activityLog" aria-hidden="true">
            <div
              className="logTrack"
              style={{
                transform: "translateY(" + -Math.floor(frame / 2) * 36 + "px)",
              }}
            >
              {data.log.map((entry, i) => (
                <div key={entry} data-active={Math.floor(frame / 2) === i}>
                  <CheckCircle2 size={14} />
                  {entry}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
