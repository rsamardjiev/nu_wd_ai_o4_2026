# NU Fall 26 – O4 – class code

The code we write in class, one folder per workshop.

## For the mentor: new workshop folder

Run this from the repo folder before class. It creates today's workshop folder and copies the student files for that workshop from the starter kit.

```bash
node scripts/new-class.mjs 3
```

- `3` is the workshop number (1–8).
- The folder is named with today's date and the workshop title, for example `module3/2026.12.01 - W3 - Functions & Template Literals`.
- The group (O4 or C4) comes from the repo name. If the kit has a version for this group, such as `W3_functions_O4`, that one is used.
- Solutions (`solution/` and `MENTOR-ONLY/`) are left out.
- If the workshop already has a folder, nothing is copied, so class code is never overwritten.

To also copy the solutions:

```bash
node scripts/new-class.mjs 3 --s
```

The solutions are only for you. `.gitignore` keeps them out of commits, so they are never pushed.

The script doesn't use git, so you commit and push yourself. Workshop titles and the starter kit location are in `scripts/course.json`.

## For the mentor: open today's presentation

```bash
node scripts/presentation.mjs
```

Opens the presentation PDF for today's workshop in Google Chrome. It finds the workshop from today's folder in `module3/`, so run `new-class.mjs` first.

To open a specific workshop's presentation, add its number:

```bash
node scripts/presentation.mjs 3
```

The PDFs are read from `Presentations/pdf` next to the repos. They aren't copied into the repo.
