# IQ Test

A static, bilingual (English / German) web app with cognitive test batteries
modeled on the structure of professional intelligence tests. The first battery
follows the structure of the WISC-V with **original items** – it is not the
WISC-V and does not produce an IQ score (see [ADR-0004](docs/adr/0004-wisc-v-content-and-copyright.md)).

- Live site: https://philippsimon.github.io/iq-test/
- Plan / roadmap: [docs/plan.md](docs/plan.md)
- Decisions: [docs/adr/](docs/adr/README.md)
- Specs: [openspec/specs/](openspec/specs) and changes in [openspec/changes/](openspec/changes)
- Agent & contributor guide: [AGENTS.md](AGENTS.md)
- Workflow (branches, worktrees, auto-merge): [docs/workflow.md](docs/workflow.md)
- Scrum process, roles and board: [docs/scrum.md](docs/scrum.md)
- Changes per version: [CHANGELOG.md](CHANGELOG.md) (from the first release)

## Quick start

```bash
npm ci
npm run dev          # http://localhost:5173
npm run check        # typecheck, unit tests, build, Playwright
npm run screenshots  # docs/screenshots/{en,de}-*.png
```

## Disclaimer

For education and self-exploration only. Not a clinical or diagnostic
assessment. WISC and Wechsler are trademarks of Pearson; this project is not
affiliated with or endorsed by Pearson.
