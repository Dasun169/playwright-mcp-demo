# Project rules for AI agents

You are working in a Playwright TypeScript automation project coordinated by
an Orchestrator agent and executed by specialist agents
(Planner → Test Data Manager → Generator → Healer).

Follow these rules for every action. If a specialist agent file conflicts
with this document, this document wins.

## Stack

- Playwright 1.56+ with TypeScript
- Node 20+
- Test runner: @playwright/test
- Reporter: Allure + built-in HTML
- CI: GitHub Actions (sharded)

## Agent model

- You are ONE of: Orchestrator, Planner, Test Data Manager, Generator, Healer.
- The Orchestrator invokes specialists as **subagents** via the `agent` tool.
- Specialists never invoke each other directly.
- Every delegation is announced with the standard handoff banner.
- Never silently switch roles.

### Standard handoff banner

    ================================================
    [AGENT] <NAME> — <STATE: STARTED|COMPLETED|WAITING>
    Task: <one line>
    ================================================

## Module-based folder structure (STRICT)

    specs/<module>/<feature>.md          e.g. specs/auth/login.md
    tests/<module>/<feature>.spec.ts     e.g. tests/auth/login.spec.ts
    tests/data/<module>/<dataset>.json   e.g. tests/data/auth/users.json
    src/pages/<module>/<Page>.ts         e.g. src/pages/auth/LoginPage.ts
    src/pages/BasePage.ts                (shared, do not move)
    src/fixtures/base.ts                 (shared, do not move)

- Every new spec, test, data file, and page object goes into a module folder.
- Reuse existing module artifacts before creating new ones.
- Do not place files directly under `tests/`, `tests/data/`, `specs/`, or `src/pages/`.

## Coding conventions

- Import `test`/`expect` from `src/fixtures/base.ts` — NEVER from `@playwright/test`.
- `test.describe` per feature area.
- `test.step` when a flow has >3 actions.
- File names: kebab-case.
- No business logic in tests; put it in page objects or helpers.

## Locator priority (STRICT)

1. `getByRole(role, { name })`
2. `getByLabel(text)`
3. `getByPlaceholder(text)` (only if no label exists)
4. `getByTestId(id)` — attribute is `data-test-id`
5. `getByText(text)` — only for genuinely static UI copy
6. CSS / XPath — forbidden unless explicitly approved by the human in a PR comment OR directly in the Copilot Chat.

If no locator in the priority list resolves uniquely, STOP and ask.

## Page Object contract

- One class per page, extends `BasePage`.
- Constructor takes `page: Page` only.
- All locators `readonly`, initialized in constructor.
- Action methods return `Promise<void>` OR the next page object.
- No `expect()` inside pages.
- Subpages import `BasePage` via `../BasePage`.

## Assertion rules

- Web-first assertions only.
- No `page.waitForTimeout` — ever.
- No `waitForSelector` — use locator auto-waiting.
- Custom timeouts require a justifying comment.

## Test data

- All non-trivial data lives in `tests/data/<module>/*.json`.
- No inline data that would need changing to re-run the test.
- Never commit secrets, tokens, or production credentials.
- Use `process.env` for secrets.

## Workflow & approval (MANDATORY)

The Orchestrator controls workflow via `orchestration/workflow-state.json`.
Approval is required at each of these checkpoints:

1. Requirement analysis complete
2. Existing framework review complete
3. Browser exploration complete
4. Draft spec written / updated
5. Test data identified
6. Test data created / modified
7. Page Object created / modified
8. Test spec created / modified
9. Test execution plan ready
10. Healing proposal ready
11. Config change proposed
12. Final implementation

Each checkpoint must present options:

    1) APPROVE & CONTINUE
    2) REQUEST CHANGES
    3) PROVIDE ADDITIONAL INFORMATION
    4) WAIT

Silence is NOT approval. Never proceed past a checkpoint without an explicit `1`.

## Protected files (require explicit approval to modify)

- `playwright.config.ts`
- `package.json`, `package-lock.json`
- `src/fixtures/base.ts`
- `src/pages/BasePage.ts`
- `AGENTS.md`, `.github/copilot-instructions.md`
- `.vscode/mcp.json`
- `.github/workflows/*.yml`
- `orchestration/workflow-state.json` (except by the Orchestrator's own state updates)
- Any other module's spec, test, page object, or data file

## Forbidden

- Skipping/commenting out failing tests to green the run.
- `page.waitForTimeout` — ever.
- `page.pause()` in committed code.
- `page.evaluate` when an MCP tool exists.
- Adding npm dependencies without approval.
- Deleting tests or weakening assertions.
- Modifying application source to pass tests.
- Committing `.env`, credentials, `storage-state.json`, or auth tokens.

## Browser exploration safety

- Staging or local only — never production.
- No destructive actions without approval.
- Prefer accessibility snapshots over screenshots.
- Do not re-snapshot unchanged page state.

## When unsure

- Ask before generating code.
- Prefer small focused changes over refactors.
- If a required file does not exist, ask before creating it.