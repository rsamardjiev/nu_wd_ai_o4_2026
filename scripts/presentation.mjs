// Opens the presentation PDF of today's workshop in Google Chrome.
// Usage: node scripts/presentation.mjs      today's workshop (from today's folder in module3/)
//        node scripts/presentation.mjs 3    workshop 3
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repo = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const course = JSON.parse(fs.readFileSync(path.join(repo, "scripts/course.json")));
const stop = (msg) => { console.error(msg); process.exit(1); };

let number = Number(process.argv[2]);
if (!process.argv[2]) {
  // Today's folder, e.g. "2026.12.01 - W3 - Functions & Template Literals"
  const pad = (n) => String(n).padStart(2, "0");
  const d = new Date();
  const today = `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`;
  const moduleDir = path.join(repo, `module${course.module}`);
  const folder = fs.existsSync(moduleDir)
    ? fs.readdirSync(moduleDir).find((f) => f.startsWith(`${today} - W`))
    : undefined;
  if (!folder)
    stop(`No workshop folder for today (${today}).\nRun node scripts/new-class.mjs <number> first, or: node scripts/presentation.mjs <number>`);
  number = Number(/ - W(\d+) - /.exec(folder)[1]);
}

const workshop = course.workshops.find((w) => w.number === number);
if (!workshop) stop(`Usage: node scripts/presentation.mjs [workshop 1-${course.workshops.length}]`);
const file = path.resolve(repo, course.presentationsDir, workshop.presentationFile);
if (!fs.existsSync(file)) stop(`Presentation not found: ${file}`);

execFile("open", ["-a", "Google Chrome", file], (error) => {
  if (error) stop(`Could not open Chrome: ${error.message}`);
  console.log(`Opened W${number} - ${workshop.title}: ${workshop.presentationFile}`);
});
