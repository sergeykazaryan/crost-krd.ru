import { writeFileSync } from "node:fs";

const base = process.env.VITE_BASE?.trim() || "/crost-krd.ru/";
const normalized = base.endsWith("/") ? base : `${base}/`;

const html = `<!doctype html>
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

writeFileSync(new URL("../dist/404.html", import.meta.url), html);
