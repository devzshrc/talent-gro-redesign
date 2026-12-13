import { pages } from "./src/articles";
import tailwind from "bun-plugin-tailwind";
import { rm } from "node:fs/promises";
import path from "node:path";

const outdir = path.join(process.cwd(), "dist");
await rm(outdir, { recursive: true, force: true });

const entrypoints = [...new Bun.Glob("src/**/*.html").scanSync()];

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
  ...pages.map((page) => ({
    file: page.path.slice(1) + "/index.html",
    title: page.title + " | TalentGro",
  })),
];
for (const { file, title } of routes) {
  await Bun.write(
    path.join(outdir, file),
    html.replace(/<title>.*?<\/title>/, "<title>" + title + "</title>"),
  );
}
