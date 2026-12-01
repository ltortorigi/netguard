# Project management capability

Logan Tortorigi · Solo project · Evidence reviewed December 1, 2026

## Planning and responsibilities

Logan owns NetGuard and chose the networking/cybersecurity direction. ChatGPT/Codex assisted with implementation, tests, documentation and repository operations. AI assistance is disclosed in the [individual report](reports/logan-tortorigi.md); GitHub authorship alone does not establish which work Logan completed independently.

The [INDIA proposal](india.md) defines the original user story, success criteria and three capability directions. Four [project milestones](https://github.com/ltortorigi/netguard/milestones) organize foundation, monitoring, dashboard/security, and release work. The initial Issues were assigned to `ltortorigi`, labeled by area and priority, and linked to milestones. [All Issues](https://github.com/ltortorigi/netguard/issues?q=is%3Aissue).

## Requirement-to-release thread

| Requirement | Work and integration evidence | Result |
| --- | --- | --- |
| Approved TCP service monitor | [Issues #3–#8](https://github.com/ltortorigi/netguard/issues?q=is%3Aissue), [feature → DEV PR #10](https://github.com/ltortorigi/netguard/pull/10), [DEV → MAIN PR #11](https://github.com/ltortorigi/netguard/pull/11) | Local demonstration, authenticated administration, saved checks and automated tests |
| Professor feedback: focus on UNA systems and include down detector | [Issue #12](https://github.com/ltortorigi/netguard/issues/12), [feature → DEV PR #13](https://github.com/ltortorigi/netguard/pull/13), [DEV → MAIN PR #14](https://github.com/ltortorigi/netguard/pull/14) | Public campus dashboard, fixed HTTPS checks, community reports, and external status links |
| Final production delivery | [Issue #9](https://github.com/ltortorigi/netguard/issues/9), [production workflow](../.github/workflows/production.yml), [KILO handoff](kilo.md) | Manually deployed to GCP and verified on December 1 |

## Self-review, feedback and revisions

As a solo project, deliberate self-review is recorded rather than claiming another teammate approved the work. PR #13 records the AI-assisted review of fixed targets, redirect handling, request deadlines, report privacy, duplicate protection, authentication and production persistence requirements.

Concrete revisions include:

- [e815248](https://github.com/ltortorigi/netguard/commit/e8152485f6851e177e77d59996ff963cccb9ecd1): changed the public summary to say it is waiting for current checks instead of presenting unchecked services as failures; recorded browser evidence; strengthened production testing.
- [4a30cba](https://github.com/ltortorigi/netguard/commit/4a30cbadb4ff5bce404b9394f19604411842376d): updated the walkthrough to distinguish the UNA public page from the retained TCP administrator demo.
- Professor feedback changed the product's audience and functionality, not just its wording. The [KILO feedback section](kilo.md#what-changed-after-juliett) describes the result.

## Test and integration evidence

[GitHub Actions run 45694632202](https://github.com/ltortorigi/netguard/actions/runs/45694632202) passed on Node 22 and 24, including the isolated MongoDB integration test. [Verification evidence](verification.md) records local/API/browser tests and screenshots, with production verification clearly separated.

Feature work was integrated into DEV before MAIN. November 25 MAIN integration prepared source and handoff materials; it was not a verified production release. No completed weekly meeting schedule or independent reviewer approval is claimed.

## Release decision — December 1, 2026

Use the existing GCP VM and the tested MAIN application commit [`23df472`](https://github.com/ltortorigi/netguard/commit/23df4728b3f353333439b1cbc0c0e892c78677e1). The VM already had Nginx and PM2, so Logan deployed a separate PM2 process on loopback port 3001, tested it, then switched the existing HTTPS upstream from port 3000. This avoided replacing the known working proxy, TLS or startup configuration. The old process remained available as a cutover rollback.

Logan verified the deployed commit and MongoDB health, configured proxy trust and confirmed that a saved campus check survived a NetGuard restart. The browser check independently observed the public user flow and the administrator sign-in/sign-out. [Production evidence](verification.md#production-verification--december-1-2026) distinguishes observed features from isolated test coverage. Final release verification is against the live endpoints and exact deployed source. It makes no SSH or VM changes.

## Collaboration, access and handoff

The public repository makes source and evidence available to the instructor. The [handoff](handoff.md) documents setup, architecture, dependencies, environment-variable names, data, deployment, integrations and resource lifecycle. No private keys or passwords belong in Git. The handoff records the actual runtime and restricted database access. Post-course cost, retention, backup and credential retirement decisions remain with Logan. The [individual report](reports/logan-tortorigi.md) records the work Logan performed and the AI assistance he used.

[Project-management requirements](https://barrycumbie.com/assets/capstone/index.html#pm/project-management.md)
