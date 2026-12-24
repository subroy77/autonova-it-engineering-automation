# AUTONOVA — Product discovery baseline

## Product vision
Give software teams one governed workspace to move from a business idea to a reviewed, tested and approved software release, using specialist AI agents as bounded contributors rather than unrestricted autonomous operators.

## Primary users
- Product owners and business analysts: turn business needs into testable requirements.
- Solution architects: record design choices, assumptions and approvals.
- Engineering leads: coordinate work, dependencies and agent assignments.
- Developers: receive implementation context and reviewable changes.
- QA and AppSec: verify functional and security requirements.
- Release managers: control readiness, approvals and deployment.

## Problem statement
AI coding tools can accelerate individual tasks, but enterprise delivery also requires coordinated requirements, architecture, implementation, testing, security, traceability and release approval.

## MVP capabilities
1. Capture a discovery brief and stakeholder outcomes.
2. Derive epics, stories and acceptance criteria.
3. Track Agile work while retaining SDLC gates.
4. Record architecture decisions and approvals.
5. Orchestrate bounded roles with shared checkpointed state.
6. Generate changes in an isolated workspace and feature branch.
7. Run functional, static, dependency and secret checks.
8. Present diffs and evidence for human review.
9. Create a pull request; never push directly to protected main.
10. Prepare a release manifest and require authorised approval.
11. Retain an audit history of decisions, tool calls, commits and checks.

## Non-functional requirements
Tenant isolation, RBAC, server-side secret management, least-privilege tools, durable workflow state, retries, timeouts, idempotency, provenance, auditability, cancellation and observability.

## Exclusions
Unrestricted shell/network access for agents, autonomous merging to protected branches and production deployment without explicit approval.
