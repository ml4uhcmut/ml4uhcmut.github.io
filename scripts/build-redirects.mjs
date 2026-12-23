import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const output = process.argv[2];
if (!output) throw new Error("Usage: node scripts/build-redirects.mjs <output-directory>");

const site = "https://aitechlab-ml4u.site/";
const sections = ["", "researches", "projects", "team", "contact", "recruit"];

for (const section of sections) {
  const target = section ? `${site}${section}/` : site;
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>AITech Lab has moved</title>
  <link rel="canonical" href="${target}">
  <script>
    const target = new URL("${target}");
    target.search = location.search;
    target.hash = location.hash;
    if (target.pathname === "/recruit/" && target.hash === "#open-roles") {
      target.hash = "#roles";
    }
    location.replace(target.href);
  </script>
  <noscript><meta http-equiv="refresh" content="0;url=${target}"></noscript>
</head>
<body>
  <p>AITech Lab has moved to <a href="${target}">${target}</a>.</p>
</body>
</html>
`;

  // Pages serves /team from team.html and /team/ from team/index.html.
  const directory = join(output, section);
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "index.html"), html);
  // Pages serves 404.html for every other address, so older links lead to the new homepage.
  writeFileSync(join(output, `${section || "404"}.html`), html);
}
