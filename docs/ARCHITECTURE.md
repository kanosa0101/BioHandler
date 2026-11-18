# Architecture

BioHandler distributes the BioProblem system. Pi supplies the model session, tool execution, extensions and subagent runtime. The web interface is provided by `pi-web-ui`.

BioProblem adds a persistent research model and workflow:

- **Problem state** stores experimental context, claims, evidence, open questions and method runs independently of the model transcript.
- **Paper resources** retain identifiable source content and locations for queries and evidence review.
- **Method capabilities** package suitable author implementations with validation artifacts and registered MCP tools.
- **Problem Agent** coordinates source queries and analysis, maintains context, and prepares sourced answers.
- **Continuous interaction** incorporates new conditions and observations, reviews affected claims and records the next research actions.

## Files

| Path | Role |
|---|---|
| `src/bioproblem/` | Extension, state changes, delivery checks and research coordination |
| `src/bioproblem/paper_agents/` | Capability records, publication, source reading and method runtime |
| `scripts/` | Database adapter, source indexing and method preparation helpers |
| `.pi/skills/` | Research, paper-resource and paper-method workflows |
| `.pi/agents/` | Paper builder, paper query and method-review roles |
| `vendor/` | Required upstream database and paper-preparation components |
| `tests/` | Local software regression tests |
| `.bioproblem/` | Generated local research state, ignored by Git |

Paper capabilities can be reused between explicitly managed problems in the same installation. Each problem retains its own context, claims and method inputs. Reusing a method does not reuse another problem's scientific conclusion.
