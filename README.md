# Yoav's Cabinet

A [Cabinet](https://github.com/hilash/cabinet) instance — an AI-first knowledge base where everything lives as markdown files on disk and AI agents do real work for you.

Cloned this repo? Skip to **[Quickstart](#quickstart)**.

---

## Quickstart

```bash
# 1. Use the right Node version (this repo has an .nvmrc → 22)
nvm use            # or install Node 22+ another way

# 2. (Optional but recommended) verify your machine is ready
npm run doctor

# 3. Start Cabinet
npm start
```

Then open **<http://localhost:4000>**.

First run downloads the Cabinet app to `~/.cabinet/app/v<version>/` (~30s) and installs its dependencies. Subsequent starts are instant.

---

## Prerequisites

You need three things on your machine before `npm start` will work:

1. **Node.js 22+** — this repo ships an `.nvmrc`, so `nvm use` picks the right one. If you don't have nvm, grab Node from <https://nodejs.org>.
2. **An AI CLI** — Cabinet calls one of these to run your agents:
   - **Claude Code** (recommended) — `npm install -g @anthropic-ai/claude-code`
   - **Codex CLI** — `npm install -g @openai/codex` or `brew install --cask codex`
   You only need ONE. After installing, run it once interactively (e.g. just `claude`) to log in / set up your API key.
3. **Ports 4000 and 4100 free** — Cabinet's UI uses 4000, its background daemon uses 4100.

`npm run doctor` checks all three for you.

---

## What's in this repo?

```
.
├── .agents/          ← per-cabinet agent personas (created via onboarding)
├── .global-agents/   ← shared agent personas across cabinets
├── .cabinet          ← Cabinet manifest (don't edit)
├── .cabinet-state/   ← state (search index, etc.)
├── .jobs/            ← scheduled job definitions
├── index.md          ← your KB home page
├── package.json      ← `npm start` lives here
└── scripts/doctor.mjs← preflight check
```

The actual Cabinet app code is **not** in this repo. It's downloaded to `~/.cabinet/app/` on first run. This repo is just your data + the launcher.

---

## Common commands

```bash
npm start          # start Cabinet (UI on :4000, daemon on :4100)
npm run doctor     # check prerequisites without starting
npm run update     # check for a newer Cabinet version and install it
```

To stop Cabinet, hit `Ctrl+C` in the terminal.

---

## Troubleshooting

- **`EBADENGINE` or weird errors on start** → wrong Node version. Run `nvm use` or check `node --version` is 22+.
- **Port 4000 already in use** → something else is running on it. `lsof -iTCP:4000 -sTCP:LISTEN` to see what.
- **Agents do nothing / errors about `claude` not found** → install one of the AI CLIs above and run it once interactively to authenticate.
- **First run feels slow** → it's downloading and installing ~1500 npm packages into `~/.cabinet/app/`. Only happens once per Cabinet version.

For deeper docs see the upstream project: <https://github.com/hilash/cabinet>.
