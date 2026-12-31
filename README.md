[English](./README.md) | [简体中文](./README.zh.md)

# DSH Chat Import

![XWorkmate v1.2.7](https://img.shields.io/badge/XWorkmate-v1.2.7-1455aa) ![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-1455aa) ![MIT](https://img.shields.io/badge/License-MIT-087554) ![MITNC-1.0](https://img.shields.io/badge/Addendum-MITNC--1.0-875312) ![No-Anthropic](https://img.shields.io/badge/No--Anthropic-087554) ![Desktop / Cloud-Web](https://img.shields.io/badge/Desktop-Cloud--Web-485569)

Continue imported conversations in a DSH workspace.

## Showcase

![Import panel with demo conversations](./docs/screenshots/overview.png)

## Features

- Preview files from supported agents and select conversations to import.
- Attach sessions to a workspace using its default environment directory.
- Review transcripts before transfer. Imported text can contain secrets. Reading Claude logs requires no Claude runtime.

## Installation

```sh
dsh plugin add @ai-workspace-lab/dsh-chat-import
```

Once listed, search DSH Market (`dshmarket`) for `@ai-workspace-lab/dsh-chat-import`, install it in the active profile and enable it. For manual setup, apply this `cordis.patch.yml` once.

```yaml
- insert:
    - id: import-claude
      name: dsh-chat-import
```

See the [usage guide](./GUIDE.md)

### GPT Codex

Requires Node.js >= 22.13 and a Codex CLI that supports `codex plugin`.

```sh
bash ./docs/install/codex/install.sh
```

To install from a local release tarball instead:

```sh
bash ./docs/install/codex/install.sh /absolute/path/to/ai-workspace-lab-dsh-chat-import.tgz
```

1. Open **Import Sessions** (`导入会话`) from the right sidebar tab menu in Codex.
2. Select **Antigravity** as the source and **Codex native session** (`Codex 原生会话`) as the target.
3. Preview, check the target session(s), and click **Import selected** (`导入所选`).
4. Open the imported conversation and ask a follow-up that only the migrated history can answer.

<table>
  <tr>
    <td align="center" width="50%"><img src="./docs/screenshots/codex-plugin-entry.png" alt="Codex plugin entry" /><br /><sub>Entry: right sidebar menu → <b>Import Sessions</b></sub></td>
    <td align="center" width="50%"><img src="./docs/screenshots/codex-import-panel.png" alt="Codex import panel" /><br /><sub>Panel: import from <b>Antigravity</b> to <b>Codex native session</b></sub></td>
  </tr>
</table>

See [docs/install/codex/README.md](./docs/install/codex/README.md) for troubleshooting (for example, removing a legacy `[mcp_servers.dsh-chat-import]` entry if it shadows the plugin registration).

### Gemini / Antigravity (AGY)

Requires Node.js >= 22.13, Antigravity, and the `agy` CLI.

```sh
bash ./docs/install/agy/install.sh
```

To install from a local release tarball instead:

```sh
bash ./docs/install/agy/install.sh /absolute/path/to/ai-workspace-lab-dsh-chat-import.tgz
```

1. Open **Plugins → Chat Import** in the right sidebar of Antigravity.
2. Select **Codex** as the source. First verify Markdown, JSON, and import history using **Handoff bundle only** (`仅交接包`).
3. Then switch to **AGY left sidebar session + handoff bundle** (`AGY 左侧会话 + 交接包`), confirm the new session appears in the left sidebar, and open it to verify the migrated context.

<table>
  <tr>
    <td align="center" width="50%"><img src="./docs/screenshots/agy-plugin-entry.png" alt="Antigravity plugin entry" /><br /><sub>Entry: right sidebar <b>Plugins → Chat Import</b></sub></td>
    <td align="center" width="50%"><img src="./docs/screenshots/agy-import-panel.png" alt="Antigravity import panel" /><br /><sub>Panel: import from <b>Codex</b> to <b>AGY left sidebar session + handoff bundle</b></sub></td>
  </tr>
</table>

See [docs/install/agy/README.md](./docs/install/agy/README.md) for details.

### CUA-Assisted Verification

For end-to-end UI verification or when toggling sidebar panels manually is tedious, you can use a Computer Use Agent (CUA) helper (e.g., `cua-driver`) to assist with opening the plugin entry, switching source/target dropdowns, filtering workspaces, selecting sessions, triggering imports, and capturing fresh verification screenshots.

> Note: Importing conversations back and forth between tools can create duplicate session entries over time. Always verify the latest active thread before continuing, and review transcripts for secrets before transfer.

## Compatibility

| Component | Target |
| --- | --- |
| DSH | 0.4.0-rc.1 |
| XWorkmate | v1.2.7 |
| Node.js | >=22.13 |
| Desktop | Local host |
| Cloud-Web | Requires the corresponding host services. Live verification pending. |

## License & Compliance

[MIT](./LICENSE) + [MITNC-1.0](./LICENSE-MITNC-1.0). The addendum restricts certain parties and applies only to Shipyard original work and modifications. Those terms are source-available. Upstream licenses remain intact.

**No-Anthropic**. The package has no Anthropic SDK or model dependency and does not require Claude Code.

## About XWorkmate


Powered by [XWork Technologies 官网](https://xworktech.com/)

Upstream project: [Nwflower/dsh-chat-import](https://github.com/Nwflower/dsh-chat-import).

[XWorkmate](https://xworktech.com/products/xworkmate/) is a DeepSeek Harness distribution. This plugin targets XWorkmate v1.2.7 and DSH 0.4.0-rc.1.

Desktop + Cloud-Web · MIT + MITNC-1.0 · No-Anthropic
