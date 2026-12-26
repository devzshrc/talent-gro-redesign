import { UserRound, Building2 } from "lucide-react";
import { current, homeFor, type Person } from "../discovery";
import { SiteLink, siteBase } from "../SiteLink";
import logo from "../logo.svg";

export function BrandMark() {
  return (
    <span
      aria-hidden="true"
      className="tg-brand-mark"
      style={{
        maskImage: `url("${logo}")`,
        WebkitMaskImage: `url("${logo}")`,
      }}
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
        <span>TalentGro</span>
      </SiteLink>
      <div
        role="group"
        className="wl-audience-tabs"
        aria-label="Switch audience"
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
                if (org === organization) {
                  window.scrollTo({ top: 0, behavior: "auto" });
                  document.getElementById("main-content")?.focus({ preventScroll: true });
                  return;
                }
                history.pushState(null, "", siteBase() + homeFor(next));
                onSwitch(next);
              }}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{org ? "Organizations" : "Individuals"}</span>
            </SiteLink>
          );
        })}
      </div>
    </>
  );
}
