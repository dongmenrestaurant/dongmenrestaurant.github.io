/**
 * GitHub Pages for this repo serves the master branch root (dongmen.com.tw),
 * not the build/ folder and not the stale gh-pages branch.
 * Copy the CRA production build onto the repository root, matching the
 * "update website" publish that put index.html, static/, and public assets
 * next to the source. CNAME, src/, and public/ are left in place.
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const buildDir = path.join(root, "build");

if (!fs.existsSync(path.join(buildDir, "index.html"))) {
  console.error("build/index.html is missing. Run npm run build first.");
  process.exit(1);
}

require("child_process").spawnSync(process.execPath, [path.join(__dirname, "write-lang-pages.js"), buildDir], { stdio: "inherit" });

fs.rmSync(path.join(root, "static"), { recursive: true, force: true });

function copyRecursive(from, to) {
  const stat = fs.statSync(from);
  if (stat.isDirectory()) {
    fs.mkdirSync(to, { recursive: true });
    for (const name of fs.readdirSync(from)) {
      copyRecursive(path.join(from, name), path.join(to, name));
    }
    return;
  }
  fs.copyFileSync(from, to);
}

for (const name of fs.readdirSync(buildDir)) {
  copyRecursive(path.join(buildDir, name), path.join(root, name));
}

if (!fs.existsSync(path.join(root, "CNAME"))) {
  console.error("CNAME is missing after publish.");
  process.exit(1);
}

console.log("Published build/ to the repository root. CNAME preserved.");
