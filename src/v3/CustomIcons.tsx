/**
 * Bespoke multi-tone animated micro-SVG icons for TalentGro V3.
 * Every icon exposes semantic sub-element classes (.ic-*) so hovering or
 * selecting a card, goal, category pill, or tab triggers a crisp,
 * GPU-composited micro-animation for subtle tactile delight.
 */

type IconProps = { size?: number; className?: string };

export function HpcCardIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-hpc ${className ?? ""}`}
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="2.5"
        width="15"
        height="19"
        rx="3"
        fill="var(--ic-tint, #e0ecff)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        className="ic-lines"
        d="M7.5 8h7M7.5 12h4.5M7.5 16h3.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <g className="ic-badge">
        <circle
          cx="17.5"
          cy="16.5"
          r="4"
          fill="var(--ic-accent, #2563eb)"
          stroke="#fff"
          strokeWidth="1.5"
        />
        <path
          d="M15.8 16.5l1.1 1.1 2.3-2.3"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function WhiteboardFdpIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-board ${className ?? ""}`}
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="3.5"
        width="19"
        height="13"
        rx="2.5"
        fill="var(--ic-tint, #e0ecff)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        className="ic-chart"
        pathLength="1"
        d="M7 12.5l3-3 2.5 2 4.5-4.5"
        stroke="var(--ic-accent, #2563eb)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 16.5v4M8 20.5h8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CareerCompassIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-compass ${className ?? ""}`}
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9.2"
        fill="var(--ic-tint, #fff2ec)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <g className="ic-needle">
        <path
          d="M15.6 8.4l-2 5.2-5.2 2 2-5.2 5.2-2z"
          fill="var(--ic-accent, #ff5c35)"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="1.2" fill="#fff" />
      </g>
    </svg>
  );
}

export function CounsellingChatIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-chat ${className ?? ""}`}
      aria-hidden="true"
    >
      <path
        d="M4 6.5A3 3 0 017 3.5h10a3 3 0 013 3v7a3 3 0 01-3 3h-5.2L7 20.5v-4H7a3 3 0 01-3-3v-7z"
        fill="var(--ic-tint, #fff2ec)"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle
        className="ic-dot ic-dot-1"
        cx="9.2"
        cy="10"
        r="1.3"
        fill="var(--ic-accent, #ff5c35)"
      />
      <circle
        className="ic-dot ic-dot-2"
        cx="12"
        cy="10"
        r="1.3"
        fill="var(--ic-accent, #ff5c35)"
      />
      <circle
        className="ic-dot ic-dot-3"
        cx="14.8"
        cy="10"
        r="1.3"
        fill="var(--ic-accent, #ff5c35)"
      />
    </svg>
  );
}

export function InternshipBriefcaseIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-case ${className ?? ""}`}
      aria-hidden="true"
    >
      <path
        className="ic-handle"
        d="M8.5 6.5V5a2 2 0 012-2h3a2 2 0 012 2v1.5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <rect
        x="2.5"
        y="6.5"
        width="19"
        height="14"
        rx="3"
        fill="var(--ic-tint, #fff2ec)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path d="M2.5 12h19" stroke="currentColor" strokeWidth="1.5" />
      <rect
        className="ic-clasp"
        x="9.8"
        y="10.2"
        width="4.4"
        height="3.6"
        rx="1"
        fill="var(--ic-accent, #ff5c35)"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function CoursesBookIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-book ${className ?? ""}`}
      aria-hidden="true"
    >
      <path
        d="M3 5.5A2.5 2.5 0 015.5 3H12v17H5.5A2.5 2.5 0 013 17.5v-12z"
        fill="var(--ic-tint, #fff2ec)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M21 5.5A2.5 2.5 0 0018.5 3H12v17h6.5a2.5 2.5 0 002.5-2.5v-12z"
        fill="#fff"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        className="ic-spark"
        d="M15.2 8.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"
        fill="var(--ic-accent, #ff5c35)"
      />
    </svg>
  );
}

export function StudyAbroadGlobeIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-globe ${className ?? ""}`}
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="8.8"
        fill="var(--ic-tint, #fff2ec)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="4"
        ry="8.8"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M3.6 12h16.8" stroke="currentColor" strokeWidth="1.4" />
      <path
        className="ic-plane"
        d="M16.5 4.2l3.8 1.2-2.6 3"
        stroke="var(--ic-accent, #ff5c35)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CollegeFinderIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-college ${className ?? ""}`}
      aria-hidden="true"
    >
      <path
        className="ic-roof"
        d="M3 9.5L12 4l9 5.5H3z"
        fill="var(--ic-accent, #ff5c35)"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 9.5V18M10 9.5V18M14 9.5V18M18.5 9.5V18M3 18.5h18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ResumeDocIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-doc ${className ?? ""}`}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="2.5"
        width="16"
        height="19"
        rx="2.8"
        fill="var(--ic-tint, #fff2ec)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle
        className="ic-badge"
        cx="9.2"
        cy="8.2"
        r="2.1"
        fill="var(--ic-accent, #ff5c35)"
      />
      <path
        className="ic-lines"
        d="M13.2 8.2h3.5M7.5 13.5h9M7.5 16.8h6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StartupRocketIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-rocket ${className ?? ""}`}
      aria-hidden="true"
    >
      <g className="ic-ship">
        <path
          d="M14.5 9.5L19.5 4.5c-4.5-.6-8.4 1-11 4.2L5 12.2l6.8 6.8 3.5-3.5c3.2-2.6 4.8-6.5 4.2-11z"
          fill="var(--ic-tint, #fff2ec)"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <circle cx="13.5" cy="10.5" r="1.8" fill="var(--ic-accent, #ff5c35)" />
      </g>
      <path
        className="ic-flame"
        d="M5.5 18.5L3 21M8.2 19.5l-1.7 1.7"
        stroke="var(--ic-accent, #ff5c35)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CorporateOfficeIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-office ${className ?? ""}`}
      aria-hidden="true"
    >
      <rect
        x="3"
        y="4"
        width="10.5"
        height="17"
        rx="1.8"
        fill="var(--ic-tint, #e0ecff)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <rect
        className="ic-tower"
        x="13.5"
        y="9"
        width="7.5"
        height="12"
        rx="1.5"
        fill="var(--ic-accent, #2563eb)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M6.5 8h3.5M6.5 11.5h3.5M6.5 15h3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GovHallIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-gov ${className ?? ""}`}
      aria-hidden="true"
    >
      <path
        className="ic-roof"
        d="M7 10a5 5 0 0110 0H7z"
        fill="var(--ic-accent, #2563eb)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M12 3v2M4 10h16v2.2H4V10zM6 12.2V19M10 12.2V19M14 12.2V19M18 12.2V19M3 19.5h18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AlumniNetworkIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-network ${className ?? ""}`}
      aria-hidden="true"
    >
      <circle
        className="ic-badge"
        cx="12"
        cy="7"
        r="3"
        fill="var(--ic-accent, #2563eb)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle
        cx="5.5"
        cy="17"
        r="2.6"
        fill="var(--ic-tint, #e0ecff)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle
        cx="18.5"
        cy="17"
        r="2.6"
        fill="var(--ic-tint, #e0ecff)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M10.4 9.5L7 14.8M13.6 9.5l3.4 5.3M8.2 17h7.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SchoolCampusIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`ic-svg ic-school ${className ?? ""}`}
      aria-hidden="true"
    >
      <path
        d="M3 11l9-6.5L21 11v9H3v-9z"
        fill="var(--ic-tint, #e0ecff)"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <rect
        className="ic-badge"
        x="9.5"
        y="13.5"
        width="5"
        height="6.5"
        rx="1"
        fill="var(--ic-accent, #2563eb)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="9.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function ServiceSvgIcon({
  href,
  size = 20,
  className,
}: {
  href: string;
  size?: number;
  className?: string;
}) {
  if (href.includes("progress-card"))
    return <HpcCardIcon size={size} className={className} />;
  if (href.includes("faculty") || href.includes("teachers"))
    return <WhiteboardFdpIcon size={size} className={className} />;
  if (href.includes("counselling"))
    return <CounsellingChatIcon size={size} className={className} />;
  if (
    href.includes("assessment") ||
    href.includes("strength") ||
    href.includes("personality") ||
    href.includes("career-audit")
  )
    return <CareerCompassIcon size={size} className={className} />;
  if (href.includes("internship"))
    return <InternshipBriefcaseIcon size={size} className={className} />;
  if (href.includes("study-abroad"))
    return <StudyAbroadGlobeIcon size={size} className={className} />;
  if (href.includes("university-finder") || href.includes("colleges"))
    return <CollegeFinderIcon size={size} className={className} />;
  if (href.includes("resume"))
    return <ResumeDocIcon size={size} className={className} />;
  if (
    href.includes("launchpad") ||
    href.includes("founder") ||
    href.includes("school-courses")
  )
    return <StartupRocketIcon size={size} className={className} />;
  if (
    href.includes("corporate") ||
    href.includes("leadership") ||
    href.includes("staff")
  )
    return <CorporateOfficeIcon size={size} className={className} />;
  if (href.includes("government"))
    return <GovHallIcon size={size} className={className} />;
  if (href.includes("alumni"))
    return <AlumniNetworkIcon size={size} className={className} />;
  if (href.includes("schools"))
    return <SchoolCampusIcon size={size} className={className} />;
  return <CoursesBookIcon size={size} className={className} />;
}
