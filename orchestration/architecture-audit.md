# Architecture Audit — Playwright MCP Framework

**Date:** 2026-04-07
**Baseline tag:** pre-orchestrator-baseline

## 1. Current Architecture

### Agents
| Agent | File | Role | Writes To |
|---|---|---|---|
| Planner | `.github/agents/playwright-test-planner.agent.md` | Explore app, write Markdown plans | `specs/*.md` |
| Generator | `.github/agents/playwright-test-generator.agent.md` | Turn plans into specs | `tests/**/*.spec.ts` |
| Healer | `.github/agents/playwright-test-healer.agent.md` | Fix failing tests | failing `.spec.ts` only |

### Runtime
- VS Code + GitHub Copilot Chat
- Playwright MCP server: `npx playwright run-test-mcp-server` (stdio)
- Playwright 1.56+ / Node 20+ / TypeScript

## 2. Gaps vs. target design

| Target | Current | Gap |
|---|---|---|
| Orchestrator agent | Missing | Create |
| Test Data Manager agent | Missing | Create |
| Persistent workflow state | Missing | Create `orchestration/workflow-state.json` |
| Module-based folders | Flat | Restructure |
| Approval gates | Informal | Formalize |
| Visible handoff banner | None | Add to agents |

## 3. GitHub Copilot capability reality-check

- Native multi-agent delegation is NOT available. Copilot agents do not invoke other agents.
- The Orchestrator is a conductor, not an executor: it announces handoffs, guides the user to invoke the right specialist (or performs the specialist work inline under a clear `[ACTING AS PLANNER]` label), and enforces gates.
- Approval uses chat numbered options. No fake UI buttons.
- Model quota is finite. Reuse context (specs, tests, POs) aggressively.

## 4. Proposed target structure

See root README. Key moves:

- Flatten pages → `src/pages/<module>/`
- Flatten tests → `tests/<module>/`
- Flatten data → `tests/data/<module>/`
- Flatten specs → `specs/<module>/`
- New: `orchestration/` (state, rules, README, this file)
- New agents: `orchestrator`, `test-data-manager`

## 5. Risks

1. Import-path churn when moving pages/tests. Fix all importers in one commit.
2. `BasePage.ts` stays at `src/pages/BasePage.ts`; subpages import `../BasePage`.
3. Verify `run-test-mcp-server` subcommand for installed Playwright version.
4. Approval cannot be enforced at runtime — enforced by agent instructions; test by deliberately skipping.
5. Pre-existing failures must not be conflated with migration defects.

## 6. Rollback

```bash
git reset --hard pre-orchestrator-baseline
```

## 7. Migration phases

1. Snapshot ✅
2. Audit (this file) ← you are here
3. Shared rules (AGENTS.md, copilot-instructions.md)
4. Module folder restructure + import fixes
5. Orchestration layer (state + rules + README)
6. Five agent definitions
7. SauceDemo end-to-end validation

**CHECKPOINT 1** =— Present audit. Wait for `1) APPROVE & CONTINUE`.