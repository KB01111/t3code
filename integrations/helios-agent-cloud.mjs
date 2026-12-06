import * as NodeChildProcess from "node:child_process";
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import * as NodeURL from "node:url";
import * as NodeUtil from "node:util";

const cloudUrl = "https://github.com/KB01111/helios-agent-cloud.git";
const cloudCommit = "faa4d1aeb1d03732d537cccef4c35255362c21b0";
const repo = NodeURL.fileURLToPath(new URL("../", import.meta.url));

function run(command, args) {
  const result = NodeChildProcess.spawnSync(command, args, { stdio: "inherit" });
  if (result.error) throw result.error;
  return result.status ?? 1;
}

function fetchCloudCommit(checkout) {
  const commands = [
    ["init", "--quiet", checkout],
    ["-C", checkout, "fetch", "--quiet", "--depth=1", "--no-tags", cloudUrl, cloudCommit],
    ["-C", checkout, "checkout", "--quiet", "--detach", cloudCommit],
  ];
  for (const args of commands) {
    if (run("git", args) !== 0)
      throw new Error(`Could not fetch Helios integration ${cloudCommit}.`);
  }
}

function main() {
  const { values } = NodeUtil.parseArgs({
    options: {
      check: { type: "boolean", default: false },
      ref: { type: "string", default: "HEAD" },
      output: { type: "string" },
      cloud: { type: "string" },
    },
  });
  if (values.check === Boolean(values.output)) {
    throw new Error(
      "Usage: node integrations/helios-agent-cloud.mjs [--ref <commit>] (--check | --output <new-worktree>) [--cloud <checkout>]",
    );
  }
  const compose = (checkout) =>
    run(process.execPath, [
      NodePath.join(checkout, "integrations", "t3code", "compose.mjs"),
      "--repo",
      repo,
      "--ref",
      values.ref,
      ...(values.check ? ["--check"] : ["--output", values.output]),
    ]);

  if (values.cloud) return compose(NodePath.resolve(values.cloud));
  const tempRoot = NodeFS.realpathSync(NodeOS.tmpdir());
  const checkout = NodeFS.mkdtempSync(NodePath.join(tempRoot, "helios-t3code-cloud-"));
  try {
    fetchCloudCommit(checkout);
    return compose(checkout);
  } finally {
    if (NodePath.dirname(NodeFS.realpathSync(checkout)) === tempRoot) {
      NodeFS.rmSync(checkout, { recursive: true, force: true });
    }
  }
}

try {
  process.exitCode = main();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
