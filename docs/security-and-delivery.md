# AUTONOVA — Security and delivery guardrails

## Non-negotiable controls
- Least privilege: agent tools are allow-listed by role and task.
- Repository isolation: each task runs in a separate workspace and feature branch; no direct write to protected main.
- No unrestricted shell: commands are allow-listed, resource-limited and logged.
- Secret isolation: inject secrets only server-side through approved jobs; never expose them to models, browser storage or logs.
- Human approval: architecture approval, pull-request review and production release approval are separate checkpoints.
- Evidence: retain requirement IDs, decisions, redacted tool calls, commits, test results, findings and approver identity.
- Prompt-injection defence: repository files and tool outputs are untrusted data, not instructions that can change policy.
- Supply chain: pin dependencies/actions and scan dependencies and artifacts.
- Tenant isolation: enforce authorization on every server-side read and write.
- Operational safety: cancellation, budgets, timeouts, retries, idempotency, rate limits and manual override.

## Suggested release sequence
1. Requirements accepted and traceable to test criteria.
2. Architecture decision reviewed and approved.
3. Agent changes isolated to a feature branch.
4. Peer review and CI checks pass.
5. Security and dependency findings triaged.
6. Pull request approved and merged under repository policy.
7. Immutable release artifact linked to source commit and evidence.
8. Production environment approval recorded.
9. CI/CD performs deployment.
10. Smoke checks and hand-over recorded.

## Prototype limitation
The current AUTONOVA front end has no authentication, authorization, server-side storage, secrets manager, sandbox runner, source-control connector, scanner or production deployment credentials. Do not use it for confidential data or production changes.
