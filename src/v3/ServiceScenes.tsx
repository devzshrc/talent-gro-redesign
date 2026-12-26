import { useEffect, useRef } from "react";
import { Artwork, scenes } from "./StudioArt";
import "./serviceScenes.css";

export function ServiceScene({ href, org }: { href: string; org: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const path = href.split("?")[0] as keyof typeof scenes;
  useEffect(() => {
    const node = ref.current;
    if (
      !node ||
      !matchMedia("(hover:none) and (prefers-reduced-motion:no-preference)")
        .matches ||
      !("IntersectionObserver" in window)
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.intersectionRatio >= 0.6)) {
          node.classList.add("in-view");
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const scene =
    org && path === "/internship"
      ? scenes.groupProject
      : org && path === "/courses/startup-launchpad"
        ? scenes.groupLaunch
        : scenes[path];
  return (
    <div
      className="program-card-preview service-scene"
      ref={ref}
      aria-hidden="true"
    >
      <Artwork>{scene}</Artwork>
    </div>
  );
}
