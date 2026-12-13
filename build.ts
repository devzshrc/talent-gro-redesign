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
  sourcemap: "linked",
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
});

for (const output of result.outputs) {
  console.log(
    ` ${path.relative(process.cwd(), output.path)}  ${(output.size / 1024).toFixed(1)} KB`,
  );
}

// Serve direct visits to the organization page on static hosts.
const html = await Bun.file(path.join(outdir, "index.html")).text();
await Bun.write(
  path.join(outdir, "organizations/index.html"),
  html
    .replaceAll('href="./', 'href="../')
    .replaceAll('src="./', 'src="../')
    .replace(
      /<title>.*?<\/title>/,
      "<title>TalentGro Global | Organization Programs</title>",
    ),
);

// Keep article URLs available on static hosts, including direct section links.
for (const page of [
  ...pages,
  { path: "/docs", title: "TalentGro Docs" },
  { path: "/blog", title: "TalentGro Blog" },
]) {
  const base = "../".repeat(page.path.split("/").length - 1);
  await Bun.write(
    path.join(outdir, page.path.slice(1), "index.html"),
    html
      .replaceAll('href="./', 'href="' + base)
      .replaceAll('src="./', 'src="' + base)
      .replace(
        /<title>.*?<\/title>/,
        "<title>" + page.title + " | TalentGro</title>",
      ),
  );
}
