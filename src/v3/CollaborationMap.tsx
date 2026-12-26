import { useId, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { MorphLabel } from "../MorphLabel";
import { SiteLink } from "../SiteLink";
import { press } from "../press";
import regionalMap from "../media/collaboration-map.webp";
import "./collaborationMap.css";

const locations = ([
  {
    city: "Phagwara",
    state: "Punjab",
    institution: "Lovely Professional University",
    event: "MoU exchange ceremony",
    photo: "TalentGro MoU exchange ceremony with Lovely Professional University",
    point: [75.70, 31.25],
  },
  {
    city: "Mohali",
    state: "Punjab",
    institution: "IISER Mohali",
    event: "MoU signing ceremony",
    photo: "TalentGro MoU signing ceremony with IISER Mohali",
    point: [76.73, 30.67],
  },
  {
    city: "Ambala",
    state: "Haryana",
    institution: "S.D. College Ambala Cantt",
    event: "MoU signing ceremony",
    photo: "TalentGro MoU signing ceremony with S.D. College Ambala Cantt",
    point: [76.84, 30.34],
  },
  {
    city: "Panipat",
    state: "Haryana",
    institution: "Geeta University",
    event: "MoU signing ceremony",
    photo: "TalentGro MoU signing ceremony with Geeta University Panipat",
    point: [76.88, 29.38],
  },
] as const).map(location => ({
  ...location,
  image: press.find(([, , caption]) => caption === location.photo)?.[1],
}));

// Bounds match the regional crop of Natural Earth's Admin 1 data.
function pinPosition([longitude, latitude]: readonly [number, number]): CSSProperties {
  return {
    left: `${(longitude - 74.8) / 3.3 * 100}%`,
    top: `${(31.7 - latitude) / 2.8 * 100}%`,
  };
}

export function CollaborationMap() {
  const groupId = useId();
  const [selection, select] = useState(1);
  const current = locations[selection]!;

  return (
    <section className="collaboration-map" aria-labelledby={groupId}>
      <div className="collaboration-map-heading">
        <h3 id={groupId}>Campus partnerships in Punjab and Haryana</h3>
        <p>Select a city to see the partner institution and ceremony photo.</p>
      </div>
      <div className="collaboration-map-layout">
        <div className="collaboration-map-stage" role="radiogroup" aria-labelledby={groupId}>
          <img className="collaboration-map-base" src={regionalMap} alt="" loading="lazy" />
          {locations.map(({ city, state, point }, index) => (
            <label
              key={city}
              className="collaboration-pin"
              data-city={city}
              style={pinPosition(point)}
            >
              <input
                type="radio"
                name={groupId}
                aria-label={city + ", " + state}
                checked={index === selection}
                aria-controls={groupId + "-detail"}
                onChange={() => select(index)}
              />
              <span className="collaboration-pin-dot" aria-hidden="true" />
              <span className="collaboration-pin-label">{city}</span>
            </label>
          ))}
        </div>
        <article id={groupId + "-detail"} className="collaboration-map-detail">
          <div className="collaboration-map-photos">
            {locations.map((location, index) => location.image && (
              <img
                key={location.city}
                src={location.image}
                alt={index === selection ? location.photo : ""}
                aria-hidden={index !== selection}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
          <div className="collaboration-map-copy">
            <p aria-hidden="true"><MorphLabel phrase>{current.city + ", " + current.state}</MorphLabel></p>
            <h4>
              {locations.map(({ city, institution }, index) => (
                <span key={city} aria-hidden={index !== selection}>{institution}</span>
              ))}
            </h4>
            <p aria-hidden="true">{current.event}</p>
            <p className="sr-only" role="status" aria-atomic="true">
              {current.city + ", " + current.state + ". " + current.institution + ". " + current.event + "."}
            </p>
            <SiteLink className="wl-text-link" href="/gallery?category=MoUs%20%26%20Alliances#content">
              View partnership gallery <ArrowUpRight size={15} aria-hidden="true" />
            </SiteLink>
          </div>
        </article>
      </div>
    </section>
  );
}
