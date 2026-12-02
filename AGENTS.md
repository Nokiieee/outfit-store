<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project rules

### Keep LEARNING.md up to date

`LEARNING.md` is the build log for this app. Whenever you finish building a feature, add its step to `LEARNING.md` in the same piece of work — the feature isn't done until its step is written.

- Number steps in order, continuing from the last one: `## Step 1: Authentication`, `## Step 2: …`.
- Every step has these five sections, in this order: **What was built**, **What was installed**, **Setup outside the code**, **How to test it**, **Key concepts**. Write "Nothing." for a section that doesn't apply instead of leaving it out.
- Use simple words. Explain how *our* code works. Don't explain general Next.js or web concepts unless they're needed to understand our code.
- End every Key concepts bullet with the file it lives in, as a path from the project root in parentheses, e.g. `(/app/page.tsx)`. If a concept spans files, list each: `(/app/login/page.tsx, /lib/auth.ts)`.
- **What was installed**: list each package, why we need it, and the exact install command.
- **Setup outside the code**: third-party accounts, dashboard settings, and env variable names. Never write secret values.
- Bug fixes and small tweaks don't get a new step. If one changes how an earlier step's code works, update that step so it stays accurate.
