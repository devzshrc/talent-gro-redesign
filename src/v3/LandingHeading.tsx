import type { ReactNode } from "react";

export function LandingHeading({
  title, id, description, children,
}: {
  title: string;
  id?: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="landing-heading">
      <div>
        <h2 id={id}>{title}</h2>
        {description && <p id={id && id + "-description"}>{description}</p>}
      </div>
      {children}
    </div>
  );
}
