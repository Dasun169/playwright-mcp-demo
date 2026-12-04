# Workflow Rules

## State machine (7-stage)

REQUIREMENT_REVIEW          [GATE]
  → EXPLORE_AND_SPEC        [GATE]
  → TEST_DATA               [GATE]
  → PAGE_OBJECT_REVIEW      [GATE if changes] (skip if no changes)
  → TEST_GENERATION         [GATE]
  → HEALING                 [GATE if failures] (skip if all pass)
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

## Workflow Completion and Archiving

When a workflow reaches the `COMPLETED` stage:
1. The Orchestrator saves the full workflow object to `orchestration/logs/<workflowId>.json`.
2. The Orchestrator removes the workflow from `orchestration/workflow-state.json`.
3. The `activeWorkflowId` is set to `null`.
4. This ensures `workflow-state.json` only ever contains the active workflow(s), while the history is preserved in `orchestration/logs/` for future audits.