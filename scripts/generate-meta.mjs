import fs from "fs";
import path from "path";
import { BLOG_META } from "../src/lib/blogMeta.js";
const DIST = path.resolve("dist");
const SITE = "https://medicalglobalacademy.com";
const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");

const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

function buildHead(meta, url) {
  const title = esc(meta.title);
  const desc = esc((meta.description || "").replace(/\s+/g, " ").trim());
  const img = meta.image
    ? esc(meta.image)
    : `${SITE}/wp-content/uploads/2026/08/logo_new.png`;

  return `
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${desc}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${img}" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${desc}" />
    <meta name="twitter:image" content="${img}" />`;
}

let count = 0;
for (const [slug, meta] of Object.entries(BLOG_META)) {
  const url = `${SITE}/blog/${slug}`;

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta\s+name="description"[^>]*>/, "")
    .replace(/<link\s+rel="canonical"[^>]*>/, "")
    .replace(/<meta\s+property="og:(title|description|url|image)"[^>]*>/g, "")
    .replace(/<meta\s+name="twitter:(title|description|image)"[^>]*>/g, "");

  html = html.replace("</head>", `${buildHead(meta, url)}\n  </head>`);

  const dir = path.join(DIST, "blog", slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  count++;
}

console.log(`Generated ${count} blog pages`);