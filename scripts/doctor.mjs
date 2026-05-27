#!/usr/bin/env node
// Preflight check: makes sure the machine has what Cabinet needs.
// Run with: npm run doctor

import { execSync } from "node:child_process";

const checks = [];
let hardFail = false;

function check(name, fn) {
  try {
    const result = fn();
    checks.push({ name, ok: true, info: result });
  } catch (err) {
    checks.push({ name, ok: false, info: err.message });
  }
}

function which(cmd) {
  try {
    return execSync(`command -v ${cmd}`, { encoding: "utf8" }).trim();
  } catch {
    return null;
  }
}

check("Node.js version >= 22", () => {
  const major = parseInt(process.versions.node.split(".")[0], 10);
  if (major < 22) {
    throw new Error(
      `you have v${process.versions.node}. Cabinet needs >= 22. ` +
        `Run \`nvm use\` (this repo has an .nvmrc) or install Node 22+ from nodejs.org.`,
    );
  }
  return `v${process.versions.node}`;
});

check("AI CLI provider (claude or codex)", () => {
  const claude = which("claude");
  const codex = which("codex");
  if (!claude && !codex) {
    throw new Error(
      `neither \`claude\` nor \`codex\` found in PATH. Install at least one:\n` +
        `   • Claude Code:  npm install -g @anthropic-ai/claude-code\n` +
        `   • Codex CLI:    npm install -g @openai/codex   (or: brew install --cask codex)`,
    );
  }
  const found = [];
  if (claude) found.push(`claude (${claude})`);
  if (codex) found.push(`codex (${codex})`);
  return found.join(", ");
});

check("Ports 4000 and 4100 free", () => {
  try {
    const out = execSync(`lsof -nP -iTCP:4000,4100 -sTCP:LISTEN 2>/dev/null || true`, {
      encoding: "utf8",
    });
    if (out.trim()) {
      throw new Error(
        `something is already listening on 4000 or 4100:\n${out.trim()}\n   ` +
          `Stop it before running \`npm start\`.`,
      );
    }
    return "free";
  } catch (err) {
    if (err.message.startsWith("something")) throw err;
    return "skipped (lsof not available)";
  }
});

console.log("\n📦 Cabinet preflight\n");

for (const c of checks) {
  const icon = c.ok ? "✅" : "❌";
  console.log(`${icon} ${c.name}`);
  console.log(`   ${c.info}\n`);
  if (!c.ok) hardFail = true;
}

if (hardFail) {
  console.log("Fix the items above, then run `npm start`.\n");
  process.exit(1);
} else {
  console.log("All good. Run `npm start` to launch Cabinet.\n");
}
