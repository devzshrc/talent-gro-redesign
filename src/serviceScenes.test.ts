import { test, expect } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { featuredServices, people, searchable } from "./discovery";
import directory from "./directory.json";
import { sceneFor } from "./SolutionScenes";
import { ServicePortrait } from "./ServicePortrait";
import { diagrams } from "./v2/ServiceDiagrams";

test("each service and course has distinct artwork in each edition", () => {
  const paths = new Set([
    ...people.flatMap((person) =>
      searchable(person).map((s) => s.href.split("?")[0]!),
    ),
    ...directory
      .filter((p) => p.path.startsWith("/courses/"))
      .map((p) => p.path),
  ]);
  const rendered = new Map<string, string>();
  for (const path of paths) {
    const scenes = [sceneFor(path), diagrams[path as keyof typeof diagrams]];
    for (const Scene of scenes) {
      if (!Scene) throw new Error("Missing artwork for " + path);
      const svg = renderToStaticMarkup(
        createElement("svg", null, createElement(Scene)),
      );
      expect(svg).not.toContain("NaN");
      if (rendered.has(svg))
        throw new Error(path + " duplicates " + rendered.get(svg));
      rendered.set(svg, path);
    }
  }
  expect(rendered.size).toBe(paths.size * 2);
});

test("each audience has a distinct menu illustration", () => {
  const icons = people.map(({ icon }) =>
    renderToStaticMarkup(createElement(ServicePortrait, { art: icon })),
  );
  expect(new Set(icons).size).toBe(people.length);
});

test("services in both lists have an independently animated SVG detail", () => {
  const paths = new Set(
    people.flatMap((person) =>
      featuredServices(person).map((service) => service.href.split("?")[0]!),
    ),
  );
  for (const path of paths) {
    for (const Drawing of [
      sceneFor(path),
      diagrams[path as keyof typeof diagrams],
    ]) {
      if (!Drawing) throw new Error("Missing drawing for " + path);
      const markup = renderToStaticMarkup(
        createElement("svg", null, createElement(Drawing)),
      );
      expect(markup, path).toMatch(/class="art[A-Z]/);
    }
  }
});
