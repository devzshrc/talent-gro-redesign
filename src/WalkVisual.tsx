import { ArrowRight } from "lucide-react";
import type { Visual } from "./walks";
import "./walkVisual.css";

function GuideVisual({ visual }: { visual: Visual }) {
  switch (visual[0]) {
    case "finding":
      return (
        <div className="sampleFinding">
          <strong>{visual[2]}</strong>
          {visual[3]}
        </div>
      );
    case "flow": {
      return (
        <div
          className="sampleFlow"
          role="img"
          aria-label={visual.slice(2).join(", then ")}
        >
          <span>{visual[2]}</span>
          <ArrowRight aria-hidden="true" size={16} />
          <span>{visual[3]}</span>
          <ArrowRight aria-hidden="true" size={16} />
          <strong>{visual[4]}</strong>
        </div>
      );
    }
    case "rows": {
      const [kind, , ...lines] = visual;
      return (
        <div className="sampleLines" data-kind={kind}>
          {lines.map(([label, note], i) => (
            <div key={i}>
              <strong>{label}</strong>
              <span>{note}</span>
            </div>
          ))}
        </div>
      );
    }
  }
}

export function WalkVisual({ visual }: { visual: Visual }) {
  return (
    <figure className="walkSample" key={visual[1]}>
      <figcaption>
        <span>TalentGro Global</span>
        {visual[1]}
      </figcaption>
      <GuideVisual visual={visual} />
    </figure>
  );
}
