import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SOURCES = {
  meta: "src/lib/courseMeta.js",
  seo: "src/lib/courseSeo.js",
  overview: "src/lib/courseOverviews.js",
};

const OUT_ROOT = "src/data/course-data";

for (const [name, file] of Object.entries(SOURCES)) {
  const mod = await import(pathToFileURL(path.resolve(file)).href);
  const outDir = path.join(OUT_ROOT, name);
  fs.mkdirSync(outDir, { recursive: true });

  for (const [exportName, value] of Object.entries(mod)) {
    const isSlugMap =
      value && typeof value === "object" && !Array.isArray(value);
    if (!isSlugMap) {
      console.log(`[${name}] skip export: ${exportName} (${typeof value})`);
      continue;
    }

    let count = 0;
    for (const [slug, data] of Object.entries(value)) {
      const text = JSON.stringify(data, null, 2)
        .replaceAll("â€”", "—")
        .replaceAll("â€“", "–")
        .replaceAll("â€™", "’")
        .replace(/â€\u009d/g, "”")
        .replace(/â€\u009c/g, "“");

      fs.writeFileSync(path.join(outDir, `${slug}.json`), text);
      count++;
    }
    console.log(`[${name}] export ${exportName}: ${count} files`);
  }
}