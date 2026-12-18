import { Building2, UserRound } from "lucide-react";
import { current, homeFor, type Person } from "./discovery";
import { SiteLink, siteBase } from "./SiteLink";
import "./audienceSwitch.css";

export function AudienceSwitch({
  organization,
  onSwitch,
}: {
  organization: boolean;
  onSwitch?: (next: Person) => void;
}) {
  return (
    <div className="audienceBar">
      <div
        role="navigation"
        aria-label="Audience"
        className="audienceSwitch"
        data-org={organization}
      >
        {(["Individuals", "Organizations"] as const).map((label, index) => {
          const org = index === 1;
          const Icon = org ? Building2 : UserRound;
          const href = homeFor(current(org));
          return (
            <SiteLink
              key={label}
              href={href}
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
                if (organization === org) return;
                const next = current(org);
                history.pushState(null, "", siteBase() + homeFor(next));
                onSwitch(next);
              }}
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </SiteLink>
          );
        })}
      </div>
    </div>
  );
}
