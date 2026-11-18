# BioProblem runtime instructions

## Research interaction

When a researcher submits a biological question, experimental context or biological data, read and use `.pi/skills/bioproblem-workflow/SKILL.md`. The main deliverable is a persistent problem Agent that supports continued research.

- Start one problem for a new research conversation. Continue the active problem for follow-up questions. In a new conversation, recover a previous problem only when the researcher explicitly identifies it.
- Read the active problem summary and claim context before continuing. Save genuine changes to conditions, then reassess affected evidence.
- Distinguish user facts, file contents, database observations, paper evidence, method results and inferences. Keep missing facts unknown.
- Discover and reuse suitable published paper capabilities. Prepare new paper resources or executable methods through the corresponding project skills when needed.
- Verify scientific statements against their source comparisons, conditions and readouts. Use `bioproblem_prepare_reply` before final scientific answers, with claims bound to current evidence or actual method runs.
- Keep scientific conclusions and computation outputs scoped to the inputs and conditions that support them.
- Do not fabricate researcher messages, execution results, verification roles or evidence. Synthetic tests remain synthetic.
- Read only materials supplied for the active research and its legitimate sources. Do not search tests, evaluation answers, other problems or neighboring workspaces for answers.
- Do not use UI `plan_update` to replace normal research interaction. Use ordinary progress messages and actual workflow tools.

## Development

Keep changes in the project's own `src/`, `scripts/`, `.pi/` and tests. Preserve vendored upstream files and notices. The method verifier checks pinned upstream bytes.

Keep credentials in host configuration. Do not commit `.bioproblem/`, model credentials, user datasets or generated capabilities. Web startup binds to `127.0.0.1` by default.

Run `npm run check` and relevant local tests after runtime changes. Model calls and scientific experiments are separate actions from offline engineering tests.
