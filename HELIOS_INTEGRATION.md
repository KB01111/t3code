# Build KBCode

The fork tracks T3 Code source. [Helios Agent Cloud](https://github.com/KB01111/helios-agent-cloud) owns KBCode's custom modules, host integration, branded settings and translations. The shim assembles the pinned customization in a new Git worktree. It requires Node 22+, Git and read access to that private repository.

```sh
node integrations/helios-agent-cloud.mjs --output ../kbcode-build
cd ../kbcode-build
vp i --frozen-lockfile
```

Use the usual T3 Code development or build commands from that worktree. See its `FORK_SETUP.md` for Cloud Sandboxes, Prime Agent, webhook notifications and relay configuration.

## Sync upstream

```sh
git fetch upstream main
node integrations/helios-agent-cloud.mjs --ref upstream/main --check
```

The check assembles the candidate in a temporary Git index and reports any conflicts before you merge upstream. For a passing candidate, assemble with `--ref upstream/main --output ../kbcode-candidate` and test the affected surfaces before promoting it. If the check reports conflicts, update the integration in Helios Agent Cloud and advance the shim's pin after testing the new combination. Pass `--cloud ../helios-agent-cloud` to test a local integration checkout before publishing the pin.

Land upstream sync pull requests with a merge commit so the fork retains upstream ancestry for the next sync.
