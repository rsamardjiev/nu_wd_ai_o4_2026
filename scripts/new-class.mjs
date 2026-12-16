// Creates today's workshop folder and copies the student files from the starter kit.
// Usage: node scripts/new-class.mjs 3              (3 = workshop number)
//        node scripts/new-class.mjs 3 --s          also copies solution/ and MENTOR-ONLY/
//                                                  (folder already there: adds only those, overwrites nothing)
// .gitignore keeps solution/ and MENTOR-ONLY/ out of commits either way. Git is up to you.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const repo = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const course = JSON.parse(fs.readFileSync(path.join(repo, "scripts/course.json")));
const stop = (msg) => { console.error(msg); process.exit(1); };

// The group comes from the repo name: nu_wd_ai_o4_2026 -> o4
const group = /_(o\d+|c\d+)_/i.exec(path.basename(repo) + "_")?.[1]?.toLowerCase();
if (!group) stop(`Can't tell the group from the folder name "${path.basename(repo)}".`);

const usage = `Usage: node scripts/new-class.mjs <workshop 1-${course.workshops.length}> [--s]`;
let args, positionals;
try {
  ({ values: args, positionals } = parseArgs({
    options: { s: { type: "boolean", short: "s" }, solutions: { type: "boolean" } },
    allowPositionals: true,
  }));
} catch (error) {
  stop(`${error.message}\n${usage}`);
}
const withSolutions = Boolean(args.s || args.solutions);
const number = Number(positionals[0]);
const workshop = course.workshops.find((w) => w.number === number);
if (!workshop) stop(usage);

// Folder name: "2026.12.01 - W3 - Functions & Template Literals"
const pad = (n) => String(n).padStart(2, "0");
const d = new Date();
const today = `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`;
const moduleDir = path.join(repo, `module${course.module}`);
const name = `${today} - W${number} - ${workshop.title}`;
const target = path.join(moduleDir, name);

// Kit folder: W3_functions_O4 for O4 if it exists, otherwise W3_functions.
const kit = path.resolve(repo, course.materialsDir);
if (!fs.existsSync(kit)) stop(`Starter kit not found: ${kit}`);
const candidates = fs.readdirSync(kit).filter((f) => f.startsWith(`W${number}_`));
const source =
  candidates.find((f) => f.toLowerCase().endsWith(`_${group}`)) ??
  candidates.find((f) => !/_(o|c)\d+$/i.test(f));
if (!source) stop(`No W${number}_ folder in ${kit}`);

const existing = fs.existsSync(moduleDir)
  ? fs.readdirSync(moduleDir).filter((f) => f.includes(` - W${number} - `))
  : [];
if (existing.length && !withSolutions) {
  stop(`Workshop ${number} already has a folder: module${course.module}/${existing[0]}\nNothing was copied. Add --s to copy only its solutions into it.`);
}
if (existing.length) {
  // Folder already made without --s: add solution/ and MENTOR-ONLY/ only, never overwrite a file.
  const extras = new Set(["solution", "MENTOR-ONLY"]);
  const from = path.join(kit, source);
  const into = path.join(moduleDir, existing[0]);
  const dirs = fs.readdirSync(from, { recursive: true })
    .filter((f) => extras.has(path.basename(f)) && fs.statSync(path.join(from, f)).isDirectory())
    .filter((f) => !f.split(path.sep).slice(0, -1).some((part) => extras.has(part)));
  if (!dirs.length) stop(`${source} has no solution/ or MENTOR-ONLY/ folders. Nothing was copied.`);
  const added = [];
  for (const dir of dirs) {
    fs.cpSync(path.join(from, dir), path.join(into, dir), {
      recursive: true,
      force: false,
      filter: (src) => {
        if (path.basename(src) === ".DS_Store") return false;
        const rel = path.relative(from, src);
        if (fs.statSync(src).isFile() && !fs.existsSync(path.join(into, rel))) added.push(rel);
        return true;
      },
    });
  }
  console.log(`${group.toUpperCase()}: module${course.module}/${existing[0]} already exists`);
  console.log(`Added ${added.length} solution files from ${source} (not committed by .gitignore):`);
  for (const f of added.sort()) console.log(`  ${f}`);
  process.exit(0);
}

const skip = new Set([".DS_Store", "node_modules", ...(withSolutions ? [] : ["solution", "MENTOR-ONLY"])]);
fs.cpSync(path.join(kit, source), target, {
  recursive: true,
  filter: (src) => !skip.has(path.basename(src)),
});

const files = fs.readdirSync(target, { recursive: true })
  .filter((f) => fs.statSync(path.join(target, f)).isFile()).sort();
console.log(`${group.toUpperCase()}: created module${course.module}/${name}`);
console.log(`Copied ${files.length} files from ${source} (${withSolutions ? "with solutions, not committed by .gitignore" : "solutions left out"}):`);
for (const f of files) console.log(`  ${f}`);
