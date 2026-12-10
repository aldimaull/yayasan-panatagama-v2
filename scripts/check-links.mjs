import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

const outputDir = resolve("dist");

if (!existsSync(outputDir)) {
  console.error("Folder dist tidak ditemukan. Jalankan npm run build lebih dulu.");
  process.exit(1);
}

const htmlFiles = walk(outputDir).filter((file) => file.endsWith(".html"));
const broken = [];

for (const sourceFile of htmlFiles) {
  const html = readFileSync(sourceFile, "utf8");
  const sourcePath = toPosix(relative(outputDir, sourceFile));
  const sourceUrl = new URL(sourcePath, "https://local.invalid/");

  for (const match of html.matchAll(/\bhref\s*=\s*["']([^"']+)["']/gi)) {
    const href = match[1].trim();
    if (!isLocalLink(href)) continue;

    const url = new URL(href, sourceUrl);
    const decodedPath = decodeURIComponent(url.pathname);
    if (!hasBuildTarget(decodedPath)) {
      broken.push({ source: sourcePath, href });
    }
  }
}

const uniqueBroken = [
  ...new Map(broken.map((item) => [`${item.source}\0${item.href}`, item])).values(),
];

if (uniqueBroken.length > 0) {
  console.error(`Ditemukan ${uniqueBroken.length} tautan internal yang rusak:`);
  for (const item of uniqueBroken) {
    console.error(`- ${item.source} -> ${item.href}`);
  }
  process.exit(1);
}

console.log(`Tautan internal valid pada ${htmlFiles.length} halaman HTML.`);

function isLocalLink(href) {
  return (
    href !== "" &&
    !href.startsWith("#") &&
    !href.startsWith("//") &&
    !/^[a-z][a-z\d+.-]*:/i.test(href)
  );
}

function hasBuildTarget(pathname) {
  const relativePath = pathname.replace(/^\/+/, "");
  const directPath = join(outputDir, relativePath);
  const candidates = pathname.endsWith("/")
    ? [join(directPath, "index.html")]
    : [directPath, join(directPath, "index.html"), `${directPath}.html`];

  return candidates.some((candidate) => existsSync(candidate));
}

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : path;
  });
}

function toPosix(path) {
  return path.split(sep).join("/");
}
