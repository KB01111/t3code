#!/usr/bin/env node
// @effect-diagnostics nodeBuiltinImport:off globalConsole:off - A one-shot CI check; synchronous Node APIs keep it small.
// Fails when user-visible upstream T3 branding appears in fork-owned shipping
// surfaces. Internal symbols (e.g. T3Wordmark) and factual plain-text credit
// lines are intentionally not flagged; see TRADEMARK.md.
import * as NodeFS from "node:fs";
import * as NodePath from "node:path";

const root = NodePath.resolve(import.meta.dirname, "..");

const SCAN_PATHS = [
  "apps/web/src",
  "apps/web/index.html",
  "apps/desktop/src",
  "apps/mobile/app.config.ts",
  "apps/mobile/src",
  "apps/server/src/cli",
  "packaging",
  "README.md",
  "assets",
];

const EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".mjs",
  ".json",
  ".html",
  ".md",
  ".xml",
  ".yml",
  ".yaml",
]);

// User-visible upstream marks. `T3Wordmark` is an internal symbol kept on
// purpose upstream and is deliberately absent from this list.
const PATTERNS = [
  { label: "T3 Code", needle: "T3 Code" },
  { label: "T3 Connect", needle: "T3 Connect" },
  { label: "t3.codes", needle: "t3.codes" },
  { label: "com.t3tools", needle: "com.t3tools" },
];

const PLAIN_TEXT_CREDIT = "An unofficial fork based on the T3 Code source code";

// Allowlist: path (relative to repo root, POSIX separators) -> reason.
// An entry with `contains` only exempts lines containing that exact text, so
// display strings in the same file are still checked.
const ALLOWLIST: { test: (rel: string) => boolean; contains?: string; reason: string }[] = [
  {
    test: (rel) => rel === "LICENSE" || rel === "TRADEMARK.md",
    reason: "license/trademark obligations",
  },
  {
    test: (rel) => rel.startsWith("docs/internals/") || rel.startsWith("docs/operations/"),
    reason: "internal maintainer docs",
  },
  {
    test: (rel) => rel.startsWith("packages/contracts/") || rel.startsWith("packages/shared/"),
    reason: "upstream wire/shared contracts",
  },
  {
    test: (rel) => /(^|\/)[^/]+\.test\.[^/]+$/.test(rel),
    reason: "tests may reference upstream fixtures",
  },
  { test: (rel) => rel.includes("/i18n/translations/"), reason: "generated translation catalogs" },
  {
    test: (rel) => rel.startsWith("apps/marketing/"),
    reason: "excluded upstream marketing site (v1)",
  },
  { test: (rel) => rel.startsWith("apps/mobile-nitro/"), reason: "excluded trial client (v1)" },
  {
    test: (rel) =>
      rel
        .split("/")
        .some(
          (part) =>
            part === ".repos" || part === "node_modules" || part === "dist" || part === ".git",
        ),
    reason: "vendored/build/VCS output",
  },
  {
    test: (rel) => rel === "apps/mobile/app.config.ts",
    contains: "clerk.t3.codes",
    reason:
      "Clerk relying-party domain must match the hosted Clerk frontend API (functional auth endpoint)",
  },
  {
    test: (rel) => rel === "apps/mobile/app.config.ts",
    contains: "app.t3.codes",
    reason:
      "hosted-app associated-domain/intent-filter host must match the app.t3.codes .well-known listing (functional deep-link endpoint)",
  },
  {
    test: (rel) => rel === "apps/desktop/src/snapShot/linuxCaptureSession.ts",
    contains: "com.t3tools.SnapShot",
    reason:
      "D-Bus interface name is a functional internal identifier matched by persisted niri capture bindings",
  },
];

const isAllowed = (rel: string, line?: string): boolean =>
  ALLOWLIST.some(
    (entry) =>
      entry.test(rel) &&
      (entry.contains === undefined || (line !== undefined && line.includes(entry.contains))),
  );

const hits: string[] = [];

const scanFile = (absPath: string): void => {
  const rel = NodePath.relative(root, absPath).split(NodePath.sep).join("/");
  if (isAllowed(rel)) return;

  // Filenames are user-visible in shipped asset listings.
  for (const pattern of PATTERNS) {
    if (NodePath.basename(rel).includes(pattern.needle)) {
      hits.push(`${rel}: filename contains "${pattern.label}"`);
    }
  }

  if (!EXTENSIONS.has(NodePath.extname(rel).toLowerCase())) return;

  let text: string;
  try {
    text = NodeFS.readFileSync(absPath, "utf8");
  } catch {
    return;
  }
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? "";
    if (line.includes(PLAIN_TEXT_CREDIT)) continue;
    if (isAllowed(rel, line)) continue;
    for (const pattern of PATTERNS) {
      if (line.includes(pattern.needle)) {
        hits.push(`${rel}:${i + 1}: ${pattern.label}: ${line.trim().slice(0, 200)}`);
      }
    }
  }
};

const walk = (absPath: string): void => {
  const rel = NodePath.relative(root, absPath).split(NodePath.sep).join("/");
  if (isAllowed(rel)) return;
  const stat = NodeFS.statSync(absPath, { throwIfNoEntry: false });
  if (!stat) return;
  if (stat.isFile()) {
    scanFile(absPath);
    return;
  }
  for (const entry of NodeFS.readdirSync(absPath, { withFileTypes: true })) {
    walk(NodePath.join(absPath, entry.name));
  }
};

for (const scanPath of SCAN_PATHS) {
  walk(NodePath.join(root, scanPath));
}

if (hits.length > 0) {
  console.error(`Brand compliance check failed: ${hits.length} hit(s)\n`);
  for (const hit of hits) console.error(hit);
  process.exitCode = 1;
} else {
  console.log(`Brand compliance check passed: no upstream T3 marks in ${SCAN_PATHS.join(", ")}.`);
}
