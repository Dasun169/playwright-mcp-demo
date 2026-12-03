# Workflow Rules

## State machine

Every workflow entry transitions through stages in order:

REQUIREMENT_ANALYSIS
  → FRAMEWORK_REVIEW
  → BROWSER_EXPLORATION
  → SPEC_DRAFT
  → SPEC_APPROVAL        [GATE]
  → TEST_DATA_IDENTIFICATION
  → TEST_DATA_APPROVAL   [GATE]
  → PAGE_OBJECT_REVIEW   [GATE if changes needed]
  → TEST_GENERATION
  → TEST_APPROVAL        [GATE]
  → EXECUTION
  → HEALING              [only if failures]
  → FINAL_REPORT
  → COMPLETED

[GATE] means `status = WAITING_FOR_APPROVAL` and the Orchestrator must stop.

## Stage transitions

- A stage may only advance from APPROVED or COMPLETED.
- REJECTED returns control to the user; the Orchestrator edits and re-requests.
- PAUSED can be resumed by any explicit instruction from the user.
- FAILED is terminal until the user explicitly restarts.

## Per-agent write permissions

| Agent | May write | Requires approval |
|---|---|---|
| Orchestrator | `orchestration/workflow-state.json` | all other files |
| Planner | `specs/<module>/*.md` (create; edit only with approval) | everything else |
| Test Data Manager | `tests/data/<module>/*.json` (with approval) | page objects, tests, specs |
| Generator | `tests/<module>/*.spec.ts`, `src/pages/<module>/<New>.ts` (with approval) | config, fixtures, BasePage |
| Healer | failing `tests/<module>/*.spec.ts` | page objects, fixtures, data, config |

## Resume procedure

1. Read `orchestration/workflow-state.json`.
2. Find entry with `status: PAUSED` or `WAITING_FOR_APPROVAL`.
3. Read referenced spec and approval history.
4. Re-announce handoff banner at the current stage.
5. Continue from pending stage — do not restart from REQUIREMENT_ANALYSIS.

## Concurrency

Multiple workflows may exist, but only one may be `activeWorkflowId` at a time.
Switching requires explicit user instruction.