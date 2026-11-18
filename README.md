# BioHandler

完整中文指南：[从安装到持续研究](docs/GETTING_STARTED.zh-CN.md)。首次使用依次执行 `npm ci`、`npm run setup`、`npm run pi`，保存项目信任和模型配置后，用 `npm start` 打开网页界面。

BioHandler packages the BioProblem research system as a standalone, local application built on Pi. Start with a research question, its experimental background and your available materials. The system prepares relevant sources and analysis capabilities, then keeps working with you as the question develops.

The repository name is BioHandler. The research workflow and internal components retain the BioProblem name.

## What you can do

- Develop a research question through continuous conversation.
- Query biological databases and investigate relevant papers.
- Prepare paper resources with traceable source locations.
- Build and reuse suitable paper methods through MCP tools.
- Connect interpretations to evidence, current conditions and computation outputs.
- Add observations or change conditions while retaining the problem's research history.

## Install

Requirements: Node.js 22.19 or later, Python 3.11 or later, Git, and a tool-calling model provider configured in Pi. Windows users need Git Bash from Git for Windows for shell tools. Install and start Docker with Linux containers to build or execute containerized paper methods. Individual methods may require additional data, software or hardware.

From PowerShell:

```powershell
git clone https://github.com/kanosa0101/BioHandler.git
cd BioHandler
npm ci
npm run setup
```

The setup command creates a project-local Python environment and installs the pinned preparation dependencies. Both launch commands select this interpreter automatically, including after opening a new terminal. To choose the Python used to create the environment, run `npm run setup -- /path/to/python`. An explicit `BIOPROBLEM_PYTHON` interpreter path overrides the launcher default.

## Configure your model and start

```powershell
npm run pi
```

At first launch, review and trust this project when Pi asks. Use `/trust` to save that decision for this directory, so subsequent CLI and Web sessions load the BioProblem extension and skills. Use `/login` for a supported account and `/model` to select a model. Press `Ctrl+S` in the model picker to save the default for new sessions. For an OpenAI-compatible custom provider, configure Pi's user-level `models.json` as shown in the [Chinese guide](docs/GETTING_STARTED.zh-CN.md). Credentials belong in the host environment or Pi's local credential store. No provider or model is forced by the project configuration.

Exit the CLI after setup, then start the web interface:

```powershell
npm start
```

Open **http://127.0.0.1:8787**. Alternatively, continue using the CLI through `npm run pi`. Launch either command from this repository so Pi loads its BioProblem extension, skills and agent roles.

Resume the latest CLI conversation with `npm run pi -- --continue`, or select one with `npm run pi -- --resume`. In the Web interface, reopen the existing conversation and use the normal execution mode rather than planning-only mode.

## Start a research problem

Describe the research object, current observation, experimental conditions, available data and what you do not yet understand. Attach or identify the files you want analyzed.

For example:

> I have single-cell measurements from stimulated fibroblasts. Responses differ across cells, and I am unsure which differences reflect biology or measurement. Help me clarify what the current data can support and decide which analysis or observation would be most useful next. I will provide the dataset and experimental details.

The workflow creates a problem record and prepares sources and methods as needed. Continue in the same conversation to ask about evidence, request analyses or supply new observations. To resume in a new conversation, identify the saved problem explicitly. You do not need to manually construct each paper agent.

Results and persistent state are stored locally under `.bioproblem/`. A fresh checkout starts with an empty research state and no prebuilt scientific capabilities. See [Usage](docs/USAGE.md) for the workspace lifecycle.

## Checks and development

```powershell
npm run check
npm test
```

`check` validates the local runtime and source-preparation dependencies without calling a model. Tests use synthetic fixtures and mocks; scientific benchmark datasets and historical experiment workspaces are not part of this distribution.

See [Architecture](docs/ARCHITECTURE.md), [Development](docs/DEVELOPMENT.md) and [Third-party notices](THIRD_PARTY_NOTICES.md).
