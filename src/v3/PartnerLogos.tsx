import { ArrowUpRight } from "lucide-react";
import { SiteLink } from "../SiteLink";
import { photos } from "../photos";

const featuredPartners = photos.slice(0, 6);

export function PartnerLogos() {
  return (
    <section className="wl-trusted" aria-labelledby="partner-heading">
      <div className="partner-cloud">
        <div className="partner-heading">
          <h2 id="partner-heading">Institutional collaborations</h2>
          <SiteLink className="wl-text-link" href="/collaborations">
            View all collaborations <ArrowUpRight size={15} aria-hidden="true" />
          </SiteLink>
        </div>
        <ul className="partner-grid" role="list">
          {featuredPartners.map(({ src, alt }) => (
            <li key={src}>
              <img src={src} alt={alt} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
