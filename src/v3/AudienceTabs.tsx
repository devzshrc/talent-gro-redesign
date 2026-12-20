import { UserRound, Building2 } from "lucide-react";
import { current, homeFor, type Person } from "../discovery";
import { SiteLink, siteBase } from "../SiteLink";
import logo from "../logo.svg";

export function BrandMark() {
  return (
    <span
      aria-hidden="true"
      className="tg-brand-mark"
      style={{ maskImage: `url("${logo}")` }}
    />
  );
}

export function AudienceTabs({
  organization,
  onSwitch,
}: {
  organization: boolean;
  onSwitch?: (next: Person) => void;
}) {
  return (
    <>
      <SiteLink
        className="tg-brand-home"
        href={organization ? "/organizations" : "/"}
        aria-label="TalentGro home"
      >
        <BrandMark />
        TalentGro
      </SiteLink>
      <div
        role="navigation"
        className="wl-audience-tabs"
        aria-label="Audience"
        data-org={organization}
      >
        {[false, true].map((org) => {
          const next = current(org);
          const Icon = org ? Building2 : UserRound;
          return (
            <SiteLink
              key={String(org)}
              className="t-tab"
              href={homeFor(next)}
              aria-current={organization === org ? "true" : undefined}
              onClick={(event) => {
                if (
                  !onSwitch ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey ||
                  event.button !== 0
                )
                  return;
                event.preventDefault();
                if (org === organization) return;
                history.pushState(null, "", siteBase() + homeFor(next));
                onSwitch(next);
              }}
            >
              <Icon size={15} aria-hidden="true" />
              {org ? "Organizations" : "Individuals"}
            </SiteLink>
          );
        })}
      </div>
    </>
  );
}
