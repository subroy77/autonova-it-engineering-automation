# AUTONOVA

**IT Engineering Automation Platform**  
*From discovery to governed delivery.*

AUTONOVA is a lightweight, interactive prototype for an AI-assisted software engineering lifecycle. It combines Agile planning with enterprise SDLC checkpoints in one traceable workspace.

**Repository:** `subroy77/autonova-it-engineering-automation`  
**Primary demo scenario:** PeopleFlow Leave Hub

## What this prototype demonstrates

- **Discovery:** capture the business problem, target users, outcomes and constraints; generate a structured local discovery baseline.
- **Agile planning:** manage epics and user stories across Backlog, Ready, In progress, Review and Done; create stories and inspect acceptance criteria.
- **Architecture governance:** record an architecture decision, risks and proposed stack; require a human approval action.
- **Agent orchestration concept:** run a deterministic local workflow through analyst, architect, implementation, review, QA and security roles; view the execution trace and export an engineering packet.
- **Quality & security:** execute browser-side checks for leave-request validation, artifact presence, authentication contract and common credential patterns.
- **Release & delivery:** check release gates, record human approval, mark a demo hand-off complete and export a release manifest.
- **Persistence:** save workspace state in browser `localStorage` and export a full JSON backup.
- **Process modes:** switch between Agile + SDLC gates and Enterprise SDLC views.

The seeded demonstration scenario is **PeopleFlow Leave Hub**, an employee leave-management application. Use the Discovery page to change the idea and baseline. The prototype is usable without Node.js, Python, a database or API keys.

## Discovery document intake

The Discovery workspace can import up to 8 documents (10 MB each) in PDF, DOCX, TXT, Markdown, CSV and JSON formats. PDF and DOCX text extraction runs in the browser using pinned PDF.js and Mammoth parser libraries; the selected document contents are not uploaded to an AUTONOVA server or sent to a model provider. An internet connection is needed the first time the PDF/DOCX parser libraries are loaded.

After extraction, choose **Analyze documents** to identify candidate requirement statements, possible user groups, goals, constraints, decisions and follow-up actions. Review the results, then explicitly apply the draft signals to the Discovery brief or create draft backlog stories. The extraction is deterministic, rule-based and may miss context or misclassify transcript statements; it is not an AI-generated or stakeholder-approved requirements specification. Source text is retained in browser local storage on that device. Avoid using sensitive or regulated data in this demonstration prototype.

## Important capability boundary

This is a **front-end prototype**, not a production autonomous coding platform. Specifically:

- Agent roles are represented by deterministic browser-side workflow logic. No OpenAI, Anthropic or Gemini model is called.
- The generated engineering packet is an illustrative hand-off (TypeScript domain example, OpenAPI sketch, test outline, ADR and release notes). It is not a complete application implementation.
- The verification checks execute in the browser against the prototype's own local validation function and packet artifacts. They do not test a deployed application or production source repository.
- GitHub, GitHub Actions, MCP servers, shells, build runners, secrets stores, identity providers and Cloudflare are not connected to the interactive app. GitHub Actions workflows in this repository validate the prototype and provide an optional manual Cloudflare deployment path.
- “Mark demo delivery complete” records a local demo event only. It does not merge code, publish a release or deploy to production.
- Workspace information is stored in the current browser profile. There is no authentication, server-side persistence, tenant isolation or multi-user collaboration.

These boundaries are explicit by design. Real agent execution must be introduced behind a server-side orchestration service, secure tool permissions, isolated workspaces and human-controlled approvals.

## Run locally

No build step is required. Open `index.html` in a modern browser.

For a local static server, from this directory run:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Validate the source

Requires Node.js 20 or later; there are no npm dependencies.

```bash
node --check app.js
node tests/verify.mjs
```

The GitHub Actions validation workflow runs these same checks on pushes to `main` and pull requests targeting `main`.

## Deploy as Cloudflare Workers static assets

This repository includes `wrangler.jsonc` with the static asset directory set to the project root and the Worker name set to `autonova-it-engineering-automation`.

1. Connect `subroy77/autonova-it-engineering-automation` to a Cloudflare Worker.
2. Use a blank build command and `npx wrangler deploy` as the deploy command; keep the project root at the repository root.
3. For local CLI deployment, authenticate Wrangler and run:

   ```bash
   npx wrangler deploy --config wrangler.jsonc
   ```

The included `deploy-cloudflare.yml` is manual-only. To use it, add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as GitHub Actions environment secrets in a protected `production` environment. Do not put credentials in source files.

## Suggested target architecture for the next increment

```text
Web workspace
   |
API / BFF  ---- OIDC identity + RBAC
   |
Workflow orchestrator (LangGraph or equivalent)
   |-- shared, typed workflow state and checkpoints
   |-- specialist agent nodes with bounded tool permissions
   |-- human approval / interrupt gates
   |
Tool gateway
   |-- GitHub: branch, commit, PR, checks, review state
   |-- isolated code workspace / container runner
   |-- test, SAST, dependency and secret scanning
   |-- artifact store / release manifest
   |
CI/CD provider ---- protected environment ---- approved deployment
```

A real implementation should use a server-side workflow engine with durable state and checkpoints, and use CI/CD for actual builds and deployments. A model must never receive an unrestricted shell, production credential or protected-branch write permission. See `docs/architecture.md` and `docs/security-and-delivery.md`.

## Folder structure

```text
AUTONOVA/
├── index.html
├── styles.css
├── app.js
├── wrangler.jsonc
├── README.md
├── docs/
│   ├── architecture.md
│   ├── product-discovery.md
│   ├── roadmap.md
│   └── security-and-delivery.md
├── tests/
│   └── verify.mjs
└── .github/workflows/
    ├── validate.yml
    └── deploy-cloudflare.yml
```

## Product naming and repository visibility

AUTONOVA is the product identity selected for this prototype. This does not constitute trademark, company-name or domain clearance; complete formal clearance before commercial launch. Repository visibility is controlled separately in GitHub Settings. Confirm that the repository has the intended visibility before adding confidential code, customer data or secrets.