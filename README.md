# IQ Test

A static, multilingual (English, German, Brazilian and European Portuguese) web app with cognitive test batteries
modeled on the structure of professional intelligence tests. The first battery
follows the structure of the WISC-V with **original items** – it is not the
WISC-V and gives only a rough, unvalidated ability range (see [ADR-0004](docs/adr/0004-wisc-v-content-and-copyright.md)).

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

## Screenshots

| English | Deutsch |
| --- | --- |
| ![Home EN](docs/screenshots/en-home.png) | ![Home DE](docs/screenshots/de-home.png) |
| ![Matrix EN](docs/screenshots/en-wisc-v-matrix-reasoning-practice.png) | ![3D DE](docs/screenshots/de-icar-three-d-rotation-practice.png) |

| ![Report EN](docs/screenshots/en-share-card.png) | ![Bericht DE](docs/screenshots/de-share-card.png) |

All screenshots: [docs/screenshots/](docs/screenshots). Example PDF report
(fictional child): [en-example-report.pdf](docs/screenshots/en-example-report.pdf).

The children's battery shows a rough, clearly labelled ability range based on
provisional age expectations (ADR-0012), plus a language-neutral nonverbal
range and a strengths/weaknesses profile. Everything is computed in the
browser.

## License

[MIT](LICENSE). All test items are original to this project, so the whole
repository, items included, is MIT licensed. No WISC-V or ICAR material is
included (ADR-0004, ADR-0009); if official ICAR items are ever added they must
stay out of this repository under their own terms.

## Disclaimer

For education and self-exploration only. Not a clinical or diagnostic
assessment. WISC and Wechsler are trademarks of Pearson; this project is not
affiliated with or endorsed by Pearson.
