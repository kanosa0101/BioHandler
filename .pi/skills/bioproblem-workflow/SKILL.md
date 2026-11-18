---
name: bioproblem-workflow
description: Work on a biological research question with experimental context, database queries, paper reading, and source-bound evidence.
---

# BioProblem research workflow

Use this workflow automatically for biological questions, experimental context or biological data. The persistent, interactive BioProblem Agent is the main deliverable; a report is an optional snapshot.

## Start and preserve context

- Use one active Problem per Pi conversation by default. For the first biological question, call `bioproblem_create`; narrower follow-up questions continue the active Problem and begin by reading its summary. Create another only when the researcher explicitly asks for a separate research problem. Never match unrelated workspaces by similar wording.
- On follow-up, read the problem summary first and inspect history only as needed. Create each Claim before evidence or method work. Keep unsupported Claims open and unknown conditions explicit.
- Before analysis, call `bioproblem_set_delivery_contract` with atomic outputs and exact input quotes; review completeness. Never use private rubrics.
- Preserve the exact value and source of each user/file/inference fact. Persist actual condition/model changes with bioproblem_update_context before analysis or reply, read back the version, and reassess affected Claims/Evidence. Keep turn-only instructions and preparation-only restrictions out of durable scientific facts. A repeated label is not a context change.
- Never fabricate a `role=user` turn or treat an extension input as researcher intent. Pi channels do not authenticate identity. Missing provenance stays unknown; synthetic evaluation input stays labeled synthetic.
- Ask only for missing experimental details that change the analysis. Otherwise retain them as unknown.

## Research and source work

- Before database, paper, resource, Evidence, or method work, read `WORKFLOW_REFERENCE.md` for the tool protocol, context review, and source checks. Keep a short progress summary organized by explicit Claims.
- Discover reusable capabilities with `bioproblem_list_paper_agents` before building. Reuse verified resources and methods; publish a new paper capability once, then bind it to the problem that needs it. Keep paper selection and paper-capability construction proportional to the open question.
- Before declaring the problem Agent prepared, bind each selected, validated shared capability and read back its methods. For a later analysis request, inspect these bindings/shared capabilities before searching for SDK installs or credentials; do not search development runs or other problems for setup examples or answers.
- Check method readiness and biological source readiness separately. Raw papers are not registered resources, and method papers cannot replace the biological sources needed by the research scope. Complete source preparation/binding or mark that branch unfinished.
- Use verified method schemas and logical input filenames; inspect source only for genuine implementation questions. See the reference for the invocation contract.
- Query supported database tools with relevant Claims; preserve article identity, comparison units and unknown metadata. See the reference for retrieval contracts.
- Keep evidence-paper fit separate from method-paper fit. Evidence must match the current species, sample/tissue, cell population and readout. A method paper must match the data modality/task and have author-linked code and usable inputs; it need not study the target gene and cannot prove that gene Claim.
- Preserve original source/tutorial prose with code and original locators; follow the source coverage contract in the reference.
- Match every retrieval/analysis call to an open Claim. Keep queries relevant to the research direction, including assessment of useful method capabilities before a calculation is requested; do not use future evaluation questions to select them. Do not infer donor counts from libraries, lanes, GEM groups or file partitions. Bind each dataset attribute to source text that states it; preserve absent metadata as unknown.
- Preserve bounded-search limits and follow the reference's HTTP403/429 policy; a failed search is not absence.
- Use the reference's exact role, async/status and source-scope protocol; internal tasks are not researcher input.
- Reuse paperQueries for unchanged scopes. Workflow children reconcile from native status/ledgers; do not respawn completed children for a missing receipt.

## Claims, Evidence, and answers

- Every scientific conclusion must map to an existing Claim. Check the exact paper section/figure/table, comparator, treatment, readout and statistical contrast; do not invent pagination. A Paper Agent result is only a candidate until its source and locator are checked and saved Evidence is verified by reading the problem state.
- Review current Claim/source/context bindings, then use bioproblem_prepare_reply's rendered body and citations; independently check source meaning.
- Complete required Claim/context reviews before batch-recording explanation reviews and preparing the exact final body. Reuse an unchanged, current source check when applicable; do not speculatively prepare multiple drafts or repeat identical review records. A changed statement, source or context still needs its matching review.
- Bind current computation outputs directly to successful matching ToolRuns using method_result; follow the reference's hash/ownership/context and interpretation rules.
- Include deliveryReview per item: deliverableId, statementIndexes, exact responseExcerpt and answered/blocked status. Check actual outputs; omission is nondelivery. Coverage is not semantics. Trace parameter effects to source; see WORKFLOW_REFERENCE.md.
- Use prepared answer-local citations and original locators, database records or actual method artifacts; keep storage IDs internal.
- Use only active, context-eligible Evidence. Mark pending locators, mismatches and evidence gaps explicitly. Correct a wrong record by saving the corrected Evidence and superseding the old record; never cite superseded evidence as current support.
- An evidence gap is a current knowledge state: say that gathered material does not establish the Claim and keep it open. No source is needed to prove a gap. Cite a search ToolRun only when describing that search as a process trace; it does not prove global absence. Database queries and method ToolRuns are not paper Evidence. Label inferences and state their basis and boundary.
- A context change requires reviewing every affected Claim and active Evidence with `bioproblem_review_claim_context`. Reuse only Evidence confirmed applicable to the current context. Candidate eligibility is not scientific validation.

## Paper resources, methods, and reports

- Assess each selected paper's method opportunities and record actual checked sources/deferrals; follow paper-method-preparation and the reference.
- Run analysis through validated registered paper methods on current inputs; prepare missing methods as specified in the reference.
- Preparing a reusable method and running it on user data are separate. Public examples can support construction before user data exist; do not invent user inputs or execute an unrelated analysis merely to demonstrate activity.
- Keep resource readiness separate from method readiness. Indexing is not semantic review; registration requires hash-checked resources and validated methods. Reuse only the matching verified registration and disclose any legacy assurance.
- Report actual method output and limits. Runtime validation is not scientific reproduction and does not prove a biological Claim. If blocked, preserve the blocker rather than silently substituting another method.
- Export a Markdown report only when requested, after preparing the current source-bound reply. It is a derivative snapshot, not the primary deliverable.
