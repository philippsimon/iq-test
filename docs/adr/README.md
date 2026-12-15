# Architecture Decision Records

We record significant decisions as ADRs using the format from
[Michael Nygard](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions).

| ADR | Title | Status |
| --- | --- | --- |
| [0001](0001-record-architecture-decisions.md) | Record architecture decisions | Accepted |
| [0002](0002-ui-framework.md) | UI framework (Vue 3) | Accepted |
| [0003](0003-style-framework.md) | Style framework (Tailwind CSS v4) | Accepted |
| [0004](0004-wisc-v-content-and-copyright.md) | WISC-V content and copyright (A + C) | Accepted, "no IQ" part superseded by 0012 |
| [0005](0005-hosting-and-routing.md) | Hosting on GitHub Pages with hash routing | Accepted |
| [0006](0006-internationalization.md) | Internationalization and language detection | Accepted |
| [0007](0007-branching-and-worktrees.md) | Feature branches, worktrees and automatic merges | Accepted, merge step superseded by 0010 |
| [0008](0008-pluggable-test-architecture.md) | Pluggable, framework-free test engine | Accepted |
| [0009](0009-icar-battery-items.md) | Item source for the ICAR-style battery | Accepted |
| [0010](0010-scrum-workflow-github-projects.md) | Scrum workflow on GitHub Projects with parallel agents and PR gates | Accepted |
| [0011](0011-versioning-and-releases.md) | Versioning and releases (SemVer, release-please) | Accepted |
| [0012](0012-rough-ability-estimate.md) | Rough ability estimate for the children's battery | Accepted |
| [0013](0013-portuguese-variants.md) | Portuguese in two variants (pt-BR and pt-PT) | Accepted |

## Process

1. Copy `template.md` to `NNNN-short-title.md` with the next free number.
2. Set status `Proposed` and list the options with consequences.
3. Decisions that change the product goal or tech stack are **asked of the
   project owner** before they become `Accepted`. Work may continue on the
   recommended option while waiting, as long as it is easy to undo.
4. Never edit an accepted ADR's decision; supersede it with a new ADR.
