# Orchestration Directory

- `architecture-audit.md` — Before/after framework audit.
- `workflow-state.json` — Persistent state. Read before starting; write only by the Orchestrator.
- `workflow-rules.md` — State machine and per-agent write permissions.

## Orchestrator quick start

1. Load `workflow-state.json`.
2. If a workflow is IN_PROGRESS or WAITING_FOR_APPROVAL for the same module, ask: resume or start new.
3. Otherwise create a new workflow entry.
4. Announce handoff banner, then walk the stage machine.