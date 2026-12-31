[English](./README.md) | [简体中文](./README.zh.md)

# DSH Chat Import

![XWorkmate v1.2.7](https://img.shields.io/badge/XWorkmate-v1.2.7-1455aa) ![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-1455aa) ![MIT](https://img.shields.io/badge/License-MIT-087554) ![MITNC-1.0](https://img.shields.io/badge/Addendum-MITNC--1.0-875312) ![No-Anthropic](https://img.shields.io/badge/No--Anthropic-087554) ![Desktop / Cloud-Web](https://img.shields.io/badge/Desktop-Cloud--Web-485569)

在 DSH 工作区内继续导入的会话。

## 插件展示截图

![演示会话导入面板](./docs/screenshots/overview.png)

## 插件特性

- 预览支持的代理记录，选择要导入的对话。
- 使用默认环境目录将会话归入工作区。
- 转移前检查会话原文，其中可能含敏感信息。读取 Claude 日志无需 Claude 运行时。

## 安装与启用

```sh
dsh plugin add @ai-workspace-lab/dsh-chat-import
```

上架后在插件市场（`dshmarket`）搜索 `@ai-workspace-lab/dsh-chat-import`，安装到当前配置并启用。手动注册时仅应用一次以下 `cordis.patch.yml`。

```yaml
- insert:
    - id: import-claude
      name: dsh-chat-import
```

参见[使用说明](./GUIDE.zh-CN.md)

### GPT Codex 插件安装与实测

需要 Node.js >= 22.13，以及支持 `codex plugin` 的 Codex CLI。

```sh
bash ./docs/install/codex/install.sh
```

若使用本地发布包安装：

```sh
bash ./docs/install/codex/install.sh /绝对路径/ai-workspace-lab-dsh-chat-import.tgz
```

1. 在 Codex 右侧新增标签页菜单中打开「**导入会话**」。
2. 来源选 **Antigravity**，目标选「**Codex 原生会话**」。
3. 预览并勾选目标会话，点击「**导入所选**」。
4. 打开导入后的会话，追问一个只有历史消息能回答的问题以确认上下文完整。

<table>
  <tr>
    <td align="center" width="50%"><img src="./docs/screenshots/codex-plugin-entry.png" alt="Codex 插件入口 —— 在右侧新增标签页菜单打开导入会话" /><br /><sub>入口：右侧新增标签页菜单 → <b>导入会话</b></sub></td>
    <td align="center" width="50%"><img src="./docs/screenshots/codex-import-panel.png" alt="Codex 导入面板 —— 从 Antigravity 导入到 Codex 原生会话" /><br /><sub>面板：从 <b>Antigravity</b> 导入为 <b>Codex 原生会话</b></sub></td>
  </tr>
</table>

更多排障说明（如旧版 `[mcp_servers.dsh-chat-import]` 配置遮蔽插件注册的处理方法）见 [docs/install/codex/README.md](./docs/install/codex/README.md)。

### Gemini / Antigravity（AGY）插件安装与实测

需要 Node.js >= 22.13，以及 Antigravity 和 `agy` CLI。

```sh
bash ./docs/install/agy/install.sh
```

若使用本地发布包安装：

```sh
bash ./docs/install/agy/install.sh /绝对路径/ai-workspace-lab-dsh-chat-import.tgz
```

1. 在 Antigravity 右侧打开 **Plugins → Chat Import**。
2. 来源选 **Codex**，先用「**仅交接包**」验证生成的 Markdown、JSON 和导入历史。
3. 再切换到「**AGY 左侧会话 + 交接包**」，核对左栏新会话并打开验证历史内容。

<table>
  <tr>
    <td align="center" width="50%"><img src="./docs/screenshots/agy-plugin-entry.png" alt="Antigravity 插件入口 —— Plugins → Chat Import" /><br /><sub>入口：右侧 <b>Plugins → Chat Import</b></sub></td>
    <td align="center" width="50%"><img src="./docs/screenshots/agy-import-panel.png" alt="Antigravity 导入面板 —— 从 Codex 导入到 AGY 左侧会话 + 交接包" /><br /><sub>面板：从 <b>Codex</b> 导入到 <b>AGY 左侧会话 + 交接包</b></sub></td>
  </tr>
</table>

更多说明见 [docs/install/agy/README.md](./docs/install/agy/README.md)。

### CUA 辅助操作与实测说明

在桌面端做端到端回归或需要批量勾选验证时，可以借助 **CUA（Computer Use / 原生 GUI 自动化，如 `cua-driver`）** 辅助完成以下操作：

- 读取桌面端无障碍树状态，定位并打开 Codex「导入会话」或 AGY **Plugins → Chat Import** 入口。
- 切换来源/目标下拉框、输入工作区或标题关键字搜索、勾选待导入会话并点击导入。
- 导入后自动打开目标会话并截取最新界面状态，核对上下文摘要与历史内容是否完整。

> 提示：在多个 Agent 之间反复导来导去会产生重复的任务会话，建议定期清理或先确认最新主线会话；转移前请检查原文是否包含敏感信息。

## 兼容性矩阵

| 组件 | 目标环境 |
| --- | --- |
| DSH | 0.4.0-rc.1 |
| XWorkmate | v1.2.7 |
| Node.js | >=22.13 |
| Desktop | 本地主机 |
| Cloud-Web | 依赖配套主机服务，待实机验证。 |

## 协议与合规声明

[MIT](./LICENSE) + [MITNC-1.0](./LICENSE-MITNC-1.0). 附加条款仅适用于 Shipyard 原创部分及修改，限制特定主体使用。组合条款属于源码可用许可，保留上游原许可。

**No-Anthropic**。本包不依赖 Anthropic SDK 或模型，无需 Claude Code。

## 关于 XWorkmate


Powered by [XWork Technologies 官网](https://xworktech.com/)

上游项目: [Nwflower/dsh-chat-import](https://github.com/Nwflower/dsh-chat-import).

[XWorkmate](https://xworktech.com/products/xworkmate/) 是 DeepSeek Harness 发行版。本插件面向 XWorkmate v1.2.7 和 DSH 0.4.0-rc.1。

Desktop + Cloud-Web · MIT + MITNC-1.0 · No-Anthropic
