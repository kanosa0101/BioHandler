# BioHandler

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

Requirements: Node.js 22.19 or later, Python 3.11 or later, and a model provider configured in Pi. Install Docker when you want to build or execute containerized paper methods. Individual methods may require additional data, software or hardware.

From PowerShell:

```powershell
git clone https://github.com/kanosa0101/BioHandler.git
cd BioHandler
npm ci
python -m venv .bioproblem/paper-prep-env
& ./.bioproblem/paper-prep-env/Scripts/python.exe -m pip install -r requirements.txt -r requirements-paper-prep.txt
$env:BIOPROBLEM_PYTHON = (Resolve-Path ./.bioproblem/paper-prep-env/Scripts/python.exe).Path
npm run check
```

Keep `BIOPROBLEM_PYTHON` set in the shell used to launch the application. On Linux or macOS the virtual-environment interpreter is `.bioproblem/paper-prep-env/bin/python`.

## Configure your model and start

```powershell
npm run pi
```

At first launch, review and trust this project when Pi asks, so its BioProblem extension and skills can load. Use Pi's provider login and model selection to configure your own account. For an OpenAI-compatible custom provider, use Pi's user-level model configuration. Provider credentials belong in the host environment or Pi's local credential store, not this repository. No provider or model is forced by the project configuration.

Exit the CLI after setup, then start the web interface:

```powershell
npm start
```

Open **http://127.0.0.1:8787**. Alternatively, continue using the CLI through `npm run pi`. Launch either command from this repository so Pi loads its BioProblem extension, skills and agent roles.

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
