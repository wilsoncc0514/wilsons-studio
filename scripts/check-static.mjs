import { existsSync, globSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";

const pages = globSync("out/**/index.html");
let checked = 0;
for (const lang of ["zh", "en"]) {
  for (const route of ["", "portfolio/", "lab/", "about/", "contact/"]) {
    assert.ok(pages.includes(`out/${lang}/${route}index.html`), lang + "/" + route);
  }
}
for (const path of pages) {
  const markup = readFileSync(path, "utf8");
  for (const [, link] of markup.matchAll(/(?:href|src)="(\/[^"]*|#[^"]+)"/g)) {
    const url = new URL(link, "https://localhost/" + path.slice(4));
    const target = "out" + url.pathname + (url.pathname.endsWith("/") ? "index.html" : "");
    assert.ok(existsSync(target), `${path}: missing ${link}`);
    if (url.hash) {
      const content = readFileSync(target, "utf8");
      assert.ok(content.includes(`id="${url.hash.slice(1)}"`), `${path}: missing ${link}`);
    }
    checked++;
  }
}
console.log(`${pages.length} pages, ${checked} internal references verified.`);
