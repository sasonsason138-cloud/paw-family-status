// Checks which PAW family apps have a public Google Play page and writes status.json.
// Runs on GitHub Actions every 6 hours (free). Apps read the result from GitHub Pages,
// so an app that reaches production shows a "Get" link everywhere with no new app version.
import fs from "node:fs";

const APPS = [
  "com.sasonsason.pawsort",
  "com.sasonsason.pawse",
  "com.sasonsason.pawmahjong",
  "com.sasonsason.iamdog",
  "com.dobimath.app",
  "com.sasonsason.pawpixel",
];

async function isLive(id) {
  // Two tries; a page that answers 200 is public, 404 means still in testing.
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(`https://play.google.com/store/apps/details?id=${id}&hl=en`, {
        method: "HEAD",
        redirect: "follow",
        signal: AbortSignal.timeout(10000),
      });
      if (r.status === 200) return true;
      if (r.status === 404) return false;
    } catch {}
  }
  return null; // unknown: keep the previous value
}

const prev = fs.existsSync("status.json") ? JSON.parse(fs.readFileSync("status.json", "utf8")) : { live: {} };
const live = {};
for (const id of APPS) {
  const v = await isLive(id);
  live[id] = v === null ? !!prev.live?.[id] : v;
}
// Once public, an app stays public here (a flaky check must never hide a real link).
for (const id of APPS) if (prev.live?.[id]) live[id] = true;

const day = new Date().toISOString().slice(0, 10);
const out = { checked: day, live };
const changed = JSON.stringify(out) !== JSON.stringify({ checked: prev.checked, live: prev.live });
fs.writeFileSync("status.json", JSON.stringify(out, null, 2) + "\n");
console.log(changed ? "updated" : "no change", JSON.stringify(out));
