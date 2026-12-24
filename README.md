# AUTONOVA

**IT Engineering Automation Platform**  
*From discovery to governed delivery.*

AUTONOVA is a lightweight, interactive prototype for an AI-assisted software engineering lifecycle. It combines Agile planning with enterprise SDLC checkpoints in one traceable workspace.

**Repository:** `subroy77/autonova-it-engineering-automation`  
**Primary demo scenario:** PeopleFlow Leave Hub

See the complete product documentation and setup instructions in this README and the `docs/` directory. Open `index.html` in a modern browser to run the prototype locally. No build step or external API key is required.

## Prototype scope

- Discovery baseline and editable business problem.
- Agile backlog and sprint lifecycle.
- Architecture decision and human approval gate.
- Deterministic local specialist workflow (not live LLM agents).
- Browser-side quality/security checks.
- Release checklist, human approval and local demo hand-off record.
- Local browser persistence and JSON exports.

## Capability boundary

This is a front-end prototype, not a production autonomous coding platform. No model APIs, source-control connector, code runner, production CI runner, authentication service, multi-tenant backend or production deployment is connected to the interactive application. See `docs/security-and-delivery.md` before using it with real project or customer information.

## Run locally

Open `index.html` in a modern browser, or run `python3 -m http.server 8080` from the repository root and browse to `http://localhost:8080`.

## Validate

Requires Node.js 20 or later; no npm dependencies are needed:

```bash
node --check app.js
node tests/verify.mjs
```

## Deployment

The repository includes a Wrangler configuration for Cloudflare Workers static assets and a manual-only GitHub Actions deployment workflow. Configure `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as protected GitHub environment secrets before using the deployment workflow. Never store credentials in source files.

## Product naming

AUTONOVA is the selected product identity for this prototype. Formal trademark, company-name and domain clearance remain separate pre-launch tasks.
