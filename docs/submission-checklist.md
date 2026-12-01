# Capstone submission evidence — 100-point rubric

Reviewed December 1, 2026. This is an evidence audit, not a predicted grade. Canvas submissions, attendance, and instructor assessment cannot be confirmed from the repository.

| Category | Points | Evidence | Completion status |
| --- | ---: | --- | --- |
| INDIA: proposal + setup | 10 | [Proposal](india.md), Issues and milestones | Repository artifacts present; earlier Canvas submission/credit must be confirmed |
| JULIETT: designed product demo | 10 | [Runbook](juliett.md), demonstration code, feedback Issue #12 | Artifacts present; actual classroom demo/Canvas credit not verified here |
| KILO: final delivery + handoff | 10 | [Delivery hub](kilo.md), [handoff](handoff.md) | Incomplete: verified GCP production URL and final release/tag missing |
| Project management capability | 10 | [Process evidence](project-management.md) | Planning/PR/review/test evidence present; actual final release decision and production step pending |
| Student-selected capability 01 | 10 | [Background monitoring](capabilities.md#1-background-monitoring-and-failure-detection) | Implementation and decision/evaluation evidence present; live production evaluation pending |
| Student-selected capability 02 | 10 | [Secure administration and community reports](capabilities.md#2-secure-administration-and-community-reports) | Implementation and test evidence present; live deployment configuration still requires verification |
| Student-selected capability 03 | 10 | [Reliability testing and release handoff](capabilities.md#3-reliability-testing-and-release-handoff) | Automated tests and CI evidence present; GCP workflow execution pending |
| Individual experience report | 20 | [Logan's report draft](reports/logan-tortorigi.md) | Incomplete: personal contribution, learning, challenge and AI evaluation need Logan's own details |
| Overall product / experience | 10 | [Source](https://github.com/ltortorigi/netguard), [tests/screenshots](verification.md) | Local product tested; full live user experience and instructor evaluation pending |

## Finish before calling the submission complete

1. Identify the actual GCP project/VM, deployment username, domain and MongoDB account. Configure secrets privately in the proper cloud/GitHub interfaces.
2. Deploy through the included GitHub Actions workflow and verify the public HTTPS app, database persistence, reporting, history and administrator controls.
3. Replace pending deployment entries in `docs/kilo.md` with the real URL and evidence; record ownership/lifecycle decisions.
4. Complete the individual report using Logan's actual experience. Do not claim that AI-written code or agent-run tests were independently written/performed by Logan.
5. Record the final release decision, then create `v1.0-capstone` after production verification.
6. Confirm the earlier INDIA/JULIETT submissions in Canvas. Submit the KILO document link according to the instructor's Canvas instructions.

Final submission hub: https://github.com/ltortorigi/netguard/blob/main/docs/kilo.md
