/**
 * Write per-language index.html (and 404.html) so GitHub Pages can open
 * /en/ /ja/ /ko/ directly. Asset URLs stay absolute, so the copies share
 * the built JS and CSS.
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const zh = require("../src/i18n/zh.json");
const en = require("../src/i18n/en.json");
const ja = require("../src/i18n/ja.json");
const ko = require("../src/i18n/ko.json");

const PAGES = {
  zh: { htmlLang: "zh-Hant-TW", hreflang: "zh-Hant", locale: "zh_TW", dir: "", meta: zh.meta },
  en: { htmlLang: "en", hreflang: "en", locale: "en_US", dir: "en", meta: en.meta },
  ja: { htmlLang: "ja", hreflang: "ja", locale: "ja_JP", dir: "ja", meta: ja.meta },
  ko: { htmlLang: "ko", hreflang: "ko", locale: "ko_KR", dir: "ko", meta: ko.meta },
};

function buildDir() {
  return process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, "build");
}

function prefixOf(html) {
  const match = html.match(/(?:src|href)="(\/preview(?:-[a-z0-9]+)?)\/(?:static|styles|manifest)/);
  return match ? match[1] : "";
}

function hrefFor(prefix, code) {
  const origin = "https://dongmen.com.tw";
  if (code === "zh") return origin + prefix + "/";
  return origin + prefix + "/" + code + "/";
}

function apply(html, code, prefix) {
  const page = PAGES[code];
  let next = html.replace(/<html lang="[^"]*">/, `<html lang="${page.htmlLang}">`);
  next = next.replace(/<title>[^<]*<\/title>/, `<title>${page.meta.title}</title>`);
  next = next.replace(/(<meta name="description" content=")[^"]*(")/, `$1${page.meta.description}$2`);
  next = next.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${page.meta.title}$2`);
  next = next.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${page.meta.description}$2`);
  next = next.replace(/(<meta property="og:locale" content=")[^"]*(")/, `$1${page.locale}$2`);
  next = next.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${hrefFor(prefix, code)}$2`);
  next = next.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\n/g, "\n");
  const links = Object.keys(PAGES)
    .map((lang) => `    <link rel="alternate" hreflang="${PAGES[lang].hreflang}" href="${hrefFor(prefix, lang)}" />`)
    .concat(`    <link rel="alternate" hreflang="x-default" href="${hrefFor(prefix, "zh")}" />`)
    .join("\n");
  next = next.replace("</head>", `${links}\n  </head>`);
  return next;
}

function main() {
  const dir = buildDir();
  const indexPath = path.join(dir, "index.html");
  const html = fs.readFileSync(indexPath, "utf8");
  const prefix = prefixOf(html);
  for (const code of Object.keys(PAGES)) {
    const page = apply(html, code, prefix);
    const outDir = PAGES[code].dir ? path.join(dir, PAGES[code].dir) : dir;
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), page);
  }
  fs.writeFileSync(path.join(dir, "404.html"), apply(html, "zh", prefix));
  console.log("lang pages written in " + dir + " (prefix " + (prefix || "/") + ")");
}

main();
