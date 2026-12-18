import { ArrowUpRight } from "lucide-react";
import { press } from "./press";
import { SiteLink } from "./SiteLink";
import "./editionMedia.css";

const scenes = [
  ["School", "Career workshops"],
  ["College", "Campus sessions"],
  ["Internship", "Internship groups"],
] as const;

export function CampusGallery() {
  return (
    <section className="campusGallery" aria-label="Campus photos">
      <div className="campusHeading">
        <h2>TalentGro in action</h2>
        <SiteLink href="/gallery">
          View gallery <ArrowUpRight size={16} />
        </SiteLink>
      </div>
      <div className="campusScenes">
        {scenes.map(([category, label]) => {
          const [, src] = press.find(([type]) => type === category)!;
          return (
            <SiteLink
              key={category}
              href={"/gallery?category=" + category + "#content"}
            >
              <span>
                <img loading="lazy" decoding="async" src={src} alt="" />
              </span>
              {label}
              <ArrowUpRight size={17} />
            </SiteLink>
          );
        })}
      </div>
    </section>
  );
}
