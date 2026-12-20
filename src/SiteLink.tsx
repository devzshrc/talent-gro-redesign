import type { ComponentProps } from "react";

export function siteBase() {
  return typeof location === "undefined"
    ? ""
    : location.pathname.match(/^\/v[2345](?=\/|$)/)?.[0] ?? "";
}

export function SiteLink({ href, ...props }: ComponentProps<"a">) {
  const local = href && /^\/(?!\/)/.test(href);
  return <a {...props} href={local ? siteBase() + href : href} />;
}
