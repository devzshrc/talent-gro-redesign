import { menu, links } from "./src/content.json";
import org from "./src/organization.json";
import directory from "./src/directory.json";
import { pages } from "./src/articles";
import tailwind from "bun-plugin-tailwind";
import { rm } from "node:fs/promises";
import path from "node:path";

const outdir = path.join(process.cwd(), "dist");
await rm(outdir, { recursive: true, force: true });

const entrypoints = ["src/index.html", "src/alternate.html"];

const result = await Bun.build({
  entrypoints,
  outdir,
  plugins: [tailwind],
  minify: true,
  target: "browser",
  publicPath: "/",
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
});

for (const output of result.outputs) {
  console.log(
    ` ${path.relative(process.cwd(), output.path)}  ${(output.size / 1024).toFixed(1)} KB`,
  );
}

// Use the same root-relative assets for direct links and the custom error page.
const html = await Bun.file(path.join(outdir, "index.html")).text();
const routes = [
  {
    file: "organizations/index.html",
    title: "TalentGro Global | Organization Programs",
  },
  { file: "docs/index.html", title: "TalentGro Docs" },
  { file: "blog/index.html", title: "TalentGro Blog" },
  { file: "404.html", title: "Page not found | TalentGro" },
  ...[
    ...pages,
    ...directory.filter((p) => !p.path.includes("?")),
  ].map((page) => ({
    file: page.path.slice(1) + "/index.html",
    title: page.title + " | TalentGro",
  })),
];
// Prevent broken local links or a return to the staging website.
const documents = new Set(["index.html", ...routes.map((r) => r.file)]);
const destinations = [
  ...links.map((x) => x[1]),
  ...menu.map((x) => x[2]),
  ...org.footer.map((x) => x[1]),
  ...org.programs.map((x) => x[3]),
  ...directory.flatMap((p) => Object.values(p.links)),
];
for (const href of destinations) {
  if (!href) continue;
  const url = new URL(href, "https://local.invalid");
  if (url.hostname === "test.talentg.io") throw Error("Staging link: " + href);
  if (
    url.hostname === "local.invalid" &&
    !documents.has(path.join(url.pathname.slice(1), "index.html"))
  )
    throw Error("Missing page: " + href);
}
for (const { file, title } of routes) {
  await Bun.write(
    path.join(outdir, file),
    html.replace(
      /<title>.*?<\/title>/,
      "<title>" +
        title.replaceAll("&", "&amp;").replaceAll("<", "&lt;") +
        "</title>",
    ),
  );
}

// Preserve existing v3 links while serving the same site at the root.
await Bun.write(path.join(outdir, "v3/index.html"), html);
for (const { file, title } of routes) {
  const page = html.replace(/<title>.*?<\/title>/, () =>
    "<title>" + title.replaceAll("&", "&amp;").replaceAll("<", "&lt;") + "</title>"
  );
  await Bun.write(path.join(outdir, "v3", file), page);
}

const alternate = await Bun.file(path.join(outdir, "alternate.html")).text();
await Bun.write(path.join(outdir, "v2/index.html"), alternate);
await Bun.write(path.join(outdir, "v2/organizations/index.html"),
  alternate.replace(/<title>.*?<\/title>/, "<title>Organization programs | TalentGro</title>"));
