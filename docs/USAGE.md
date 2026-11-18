# Using BioHandler

## Research workflow

1. Open the web interface or CLI from the project directory.
2. Describe your question, known experimental conditions, observations and available materials.
3. The Agent establishes a persistent problem, investigates sources and prepares appropriate analysis capabilities.
4. Discuss the results, inspect the cited evidence and decide the next research action.
5. Continue the same conversation when providing new information. The Agent updates the problem's conditions and reviews earlier judgments.

Provide the species, tissue or cell type, intervention, comparison, time points and measurement type when known. Missing information can be clarified during the conversation. Supply only the files needed for the current study.

## Saved state

`.bioproblem/workspaces/` stores problem-specific state and analysis artifacts. `.bioproblem/paper-agents/` holds registered paper capabilities; `.bioproblem/paper-agent-builds/` holds their preparation records. Pi also stores conversation history according to its own user configuration.

Retain the whole project state when backing up an ongoing study, including the source resources and build artifacts referenced by a capability. A report is a snapshot of the study, not a replacement for its persistent state.

Use the same conversation for ordinary follow-ups. When beginning a new conversation, explicitly provide the problem identifier you intend to resume. A separate installation or project directory provides a separate research workspace.

## Method preparation

Paper reading and executable analysis are separate capabilities. Reading can proceed from accessible sources. Executable methods also require suitable code, data and a working environment. Docker is used for validated containerized methods; model credentials remain on the host.

The researcher normally requests an analysis in conversation. `npm run build-paper-agent -- --help` exposes a maintenance command for developers who already have a specific preparation request.

## Configuration

The project loads `.pi/settings.json`, the BioProblem extension, three workflow skills and the paper-agent roles. The model is selected through Pi. Follow your provider's requirements for authentication and custom endpoints; no key is shipped here.

Run `npm run setup` once. The launcher automatically selects the project-local preparation interpreter on each start. You can override it with `BIOPROBLEM_PYTHON` if needed. On Windows:

```powershell
npm start
```

The web interface listens locally on port 8787. `BIOHANDLER_PORT` can select a different local port. Save project trust with `/trust` and the default model with `Ctrl+S` in `/model` before switching between CLI and Web. See the [complete Chinese guide](GETTING_STARTED.zh-CN.md) for credentials, attachments, continuation and troubleshooting.
