# KILO — NetGuard: UNA systems status

Logan Tortorigi · CIS 486 · December 1, 2026

NetGuard helps UNA students see whether campus service entry points respond, review recent problem reports, and find official help. It is an independent student project, not an official UNA status service.

**Production delivery:** NetGuard is live over HTTPS on Google Cloud Compute Engine with MongoDB Atlas. The running commit is [`23df472`](https://github.com/ltortorigi/netguard/commit/23df4728b3f353333439b1cbc0c0e892c78677e1). The public dashboard, Down Detector controls, administrator login/logout, and persistence of campus check history across a restart were verified on December 1.

| Deliverable | Evidence |
| --- | --- |
| Live app | [UNA systems dashboard](https://logan.barrycumbie.com/) · [administrator sign-in](https://logan.barrycumbie.com/admin) |
| Source and version | [Repository](https://github.com/ltortorigi/netguard) · [deployed source](https://github.com/ltortorigi/netguard/tree/23df4728b3f353333439b1cbc0c0e892c78677e1) · [capstone release](https://github.com/ltortorigi/netguard/releases/tag/v1.0-capstone) |
| Handoff | [Architecture, operations, data and ownership](handoff.md) |
| Project management and three capabilities | [Project-management evidence](project-management.md) · [capability decisions and tests](capabilities.md) |
| Earlier milestones | [INDIA proposal](india.md) · [JULIETT demo](juliett.md) · [professor feedback #12](https://github.com/ltortorigi/netguard/issues/12) |
| Verification | [Production and CI results](verification.md) · [live dashboard capture](evidence/production-dashboard.jpg) |
| Individual experience | [Logan Tortorigi](reports/logan-tortorigi.md) |
| Grading cross-reference | [100-point submission checklist](submission-checklist.md) |

## What changed after JULIETT

The original demonstration monitored approved TCP targets. Logan relayed the professor's direction to focus on UNA systems and include a down detector. The landing page now shows scheduled public HTTPS checks for UNA's website, Canvas and UNAPortal. Email and campus Wi-Fi are report-only because NetGuard cannot test an individual mailbox or connection. Students can open timestamped check history and see anonymous, categorized community-report totals over 24 hours. The original TCP tools remain behind the administrator sign-in.

Downdetector is an external reference link, not a feed or the source of the chart. NetGuard keeps provider status, observed endpoint responses and unverified reports separate.

## Release decision and limits

The reviewed app was deployed manually on the existing GCP VM using PM2 and Nginx. Production verification was completed without changing real UNA services or adding synthetic campus outage reports. Local and CI tests cover report submission and duplicates, administrator CRUD, and controlled outage/recovery. The published release is for the exact deployed source, not later documentation changes.

A public response or redirect does not prove that a student can sign in, access an assignment, send email or use campus Wi-Fi. A failed probe does not confirm a campus-wide outage. A shared network address can group distinct users under the same report limit. NetGuard runs as a single instance. Administrator sessions end when it restarts. Reports expire after seven days in MongoDB. Long-term retention for monitoring and audit records is a maintenance item.

## Handoff and next steps

- The public dashboard does not require an account. Do not use a UNA password or include an administrator password in Canvas.
- The [operations handoff](handoff.md#actual-gcp-deployment) records the runtime, verification, update and rollback procedures.
- After grading, confirm course-domain retention, VM and Atlas account ownership, backup schedule and cost before changing or retiring resources. No cloud resources were removed for this delivery.

[Instructor's KILO instructions](https://barrycumbie.com/assets/capstone/index.html#milestones/kilo.md)
