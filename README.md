<p align="center">
  <a href="https://github.com/KB01111/helios-code" title="Helios Code">
    <img src="./brand/assets/icon.png" width="80" height="80" alt="Helios Code logo" title="Helios Code" />
  </a>
</p>

<h1 align="center">Helios Code</h1>

<p align="center">The open-source control plane for coding agents.</p>

> **Unofficial fork notice.** Helios Code is an unofficial, independent fork based on the T3 Code source code. It is not affiliated with, endorsed by, or maintained by T3 Tools, Inc. An unofficial fork based on the T3 Code source code.

<p align="center">
  <a href="https://github.com/KB01111/helios-code"><strong>Repository</strong></a> ·
  <a href="./docs/README.md">Docs</a>
</p>

<p align="center">
  <img src="./.github/readme/hero.webp" width="100%" alt="Helios Code on desktop with a finished Claude thread, next to the phone app asking to approve a command from Codex" />
</p>

Helios Code runs the coding agents on your machine and gives it one fast interface. Start a thread at your desk, then approve the next step from your phone.

It works with Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, and any [ACP](./docs/user/providers-acp.md) agent. If an agent is set up on your computer, Helios Code can control it.

## What you get

- **Your subscriptions.** Helios Code does not resell tokens. It drives the agents you are already signed in to.
- **Every agent in one place.** Change models in the middle of a thread. Let Claude hand a task to Codex.
- **Desktop, web, and phone.** One server, and every client shows the same threads.
- **Remote ready.** Run agents on any machine. Connect over your local network, Tailscale, or Helios Connect.
- **Git built in.** Each thread can work in its own worktree. Review the diff, then commit, push, and open a pull request with one button.
- **Fast.** Performance is a feature here. We measure it, and we treat a dropped frame as a bug.
- **Open.** Source code is MIT licensed. If you don't like something, fork it under your own branding (see [Trademarks and forks](#trademarks-and-forks)).

## Install

There are no official binary distributions of Helios Code yet. Build from source — see the [development runbook](./docs/operations/00_development.md#first-checkout) and [install guide](./docs/user/install.md) — then run the local server and open the web app. Releases, when published, will be listed in this fork's [releases](https://github.com/KB01111/helios-code/releases), not in any upstream channel.

### Sign in to an agent

Helios Code needs one agent that is installed and signed in. For example, install [Claude Code](https://claude.com/product/claude-code) and run `claude auth login`, or install [Codex CLI](https://developers.openai.com/codex/cli) and run `codex login`.

[Provider setup](./docs/user/install.md#providers) has the steps for each agent.

## "Wait, what are you selling me?"

Nothing. This fork exists to give agents a performant, remote-ready, and truly open interface. If we ever go the wrong direction, you have everything you need to fork the source code and build the tool that you want, under your own name and branding.

## Documentation

- [Install and first run](./docs/user/install.md)
- [Remote access from a phone or another machine](./docs/user/remote-access.md)
- [Permission modes](./docs/user/permission-modes.md)
- [Source control](./docs/user/source-control.md)
- [Connect outside agents over MCP](./docs/user/outside-agents.md)
- [FAQ](./docs/user/faq.md)

[All docs](./docs/README.md) has the full list.

## Contributing

Small, focused fixes are the most likely to be merged. Features need an approved discussion first.

- Read [CONTRIBUTING.md](./CONTRIBUTING.md) before you report a bug or open a pull request.
- Put feature requests in [Ideas](https://github.com/KB01111/helios-code/discussions/categories/ideas).
- Build from source with the [development runbook](./docs/operations/00_development.md#first-checkout). The [architecture overview](./docs/internals/01_architecture.md) explains how it works.

## License

The source code in this repository is licensed under the [MIT License](./LICENSE).

## Trademarks and forks

The MIT license applies **only to the source code**. It does not grant any rights to the upstream project's trademarks, branding, or trade dress, including its name, wordmark, logos, and application icons — and this fork claims none of them. Helios Code ships under its own name and branding (`@t3tools/brand` in this repository).

If you fork, redistribute, or build on this source code:

- **Use your own branding.** Replace the upstream name, wordmarks, logos, and application icons in any public fork, redistributed build, website, package, or app store listing.
- **Be explicitly clear that your project is unofficial.** Do not use the upstream name, wordmark, logo, or branding in your own projects without making it unmistakably clear that your project is unofficial and not affiliated with or endorsed by the upstream maintainers.
- **Keep references strictly factual.** A truthful plain-text attribution to the upstream source is fine; do not adopt the upstream name or branding as your project's own, and do not imply official status.

See [TRADEMARK.md](./TRADEMARK.md) for the full upstream trademark and branding policy, which this fork follows. Upstream syncs follow [docs/FORK_SYNC.md](./docs/FORK_SYNC.md).
