# AUTONOVA — Target architecture

## Logical components
1. Web workspace for discovery, backlog, architecture, agent runs, quality evidence and approvals.
2. API / backend-for-frontend for authenticated workspace APIs and policy enforcement.
3. OIDC identity, RBAC and tenant isolation.
4. Workflow orchestrator (LangGraph or equivalent) with typed state, checkpoints, interrupts, retries and timeouts.
5. Bounded specialist agent nodes for requirements, architecture, implementation, review, QA and security.
6. Policy-enforced tool gateway for GitHub, isolated workspaces, scanners, artifacts and CI/CD.
7. Ephemeral container or microVM runner per task/branch.
8. Evidence store for inputs, outputs, diffs, tool calls, test evidence and approvals.
9. OpenTelemetry-compatible observability for traces, logs, metrics and cost attribution.

## Discovery-to-delivery flow
Intake → Discovery → Requirements → Architecture review → Backlog and sprint plan → Implementation plan → Isolated code generation → Review / test / security → Pull request → Human review → Release candidate → Release approval → Deployment → Operations hand-over.

Failed checks return to bounded remediation. Material requirements or architecture changes invalidate stale downstream evidence.

## First implementation recommendation
Use React + TypeScript for the future web client; choose one primary API stack (FastAPI or TypeScript); use a durable workflow engine with human interrupts; persist state in PostgreSQL; store artifacts in object storage; use an isolated runner; integrate GitHub through repository-scoped credentials; run builds and tests in CI.

## Prototype boundary
The browser prototype demonstrates workflow screens, local state, release gates and local assertions. It does not implement the backend, distributed orchestration, a real agent runtime, GitHub integration or deployment automation.
