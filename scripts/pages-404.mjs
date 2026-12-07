import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const indexPath = join(dist, "index.html");

const base = process.env.VITE_BASE?.trim() || "/crost-krd.ru/";
const normalized = base.endsWith("/") ? base : `${base}/`;

const fallback = `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8" />
    <title>CROST</title>
    <script>
      sessionStorage.setItem("gh-pages-redirect", location.href);
      location.replace(${JSON.stringify(normalized)});
    </script>
  </head>
  <body></body>
</html>
`;

writeFileSync(join(dist, "404.html"), fallback);

function sectionSlugs(relativeFile, exportName) {
  const text = readFileSync(join(root, relativeFile), "utf8");
  const marker = `export const ${exportName}`;
  const start = text.indexOf(marker);
  if (start < 0) throw new Error(`Не найден ${marker} в ${relativeFile}`);
  const rest = text.slice(start + marker.length);
  const next = rest.search(/\nexport /);
  const block = next === -1 ? rest : rest.slice(0, next);
  return [...block.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
}

const products = sectionSlugs("src/data.ts", "products");
const effects = sectionSlugs("src/data.ts", "effects");
const projects = sectionSlugs("src/data.ts", "projects");
const articles = sectionSlugs("src/data.ts", "articles");
const rooms = sectionSlugs("src/content/structure.ts", "rooms");

const app = readFileSync(join(root, "src/App.tsx"), "utf8");
const declared = [...app.matchAll(/path="([^"]+)"/g)].map((match) => match[1]).filter((path) => path !== "*");

const routes = new Set();

function add(path) {
  const clean = path.replace(/^\/+|\/+$/g, "");
  if (clean) routes.add(clean);
}

for (const path of declared) {
  if (path === "lime/*") {
    for (const child of declared) {
      if (child.startsWith("knowledge/lime/")) add(child.replace("knowledge/lime/", "lime/"));
    }
    continue;
  }
  if (path === "clients/*") {
    for (const room of rooms) add(`clients/${room}`);
    continue;
  }
  if (path === "catalog/:slug") {
    for (const slug of products) add(`catalog/${slug}`);
    continue;
  }
  if (path === "effects/:slug") {
    for (const slug of effects) add(`effects/${slug}`);
    continue;
  }
  if (path === "private-buyers/:room") {
    for (const room of rooms) add(`private-buyers/${room}`);
    continue;
  }
  if (path === "knowledge/:slug") {
    for (const slug of articles) add(`knowledge/${slug}`);
    continue;
  }
  if (path === "projects/:slug") {
    for (const slug of projects) add(`projects/${slug}`);
    continue;
  }
  if (path.includes(":") || path.includes("*")) continue;
  add(path);
}

const studios = [
  "cw",
  "cw/finishes",
  "cw/finishes/veneziana",
  "cw/finishes/marmo",
  "cw/finishes/travertin",
  "cw/projects",
  "cw/projects/dom-na-holme",
  "cw/projects/zala-na-suzdalskoy",
  "cw/journal",
  "cw/journal/izvest",
  "cw/tech",
  "cw/for/private",
  "cw/for/designers",
  "cw/for/masters",
  "cw/for/developers",
  "cw/showroom",
  "cw/contacts",
  "mb",
  "mb/finishes",
  "mb/finishes/veneziana",
  "mb/finishes/marmo",
  "mb/finishes/travertin",
  "mb/projects",
  "mb/projects/dom-na-holme",
  "mb/projects/zala-na-suzdalskoy",
  "mb/journal",
  "mb/journal/izvest",
  "mb/tech",
  "mb/for/private",
  "mb/for/designers",
  "mb/for/masters",
  "mb/for/developers",
  "mb/showroom",
  "mb/contacts",
];
for (const route of studios) add(route);

for (const route of routes) {
  const file = join(dist, route, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  copyFileSync(indexPath, file);
}

if (!routes.has("concept-a")) {
  throw new Error("В списке маршрутов нет concept-a");
}

console.log(`Pages: ${routes.size} маршрутов со своим index.html, 404 оставлен для остальных.`);
