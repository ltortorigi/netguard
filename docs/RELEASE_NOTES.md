# NetGuard UNA systems — KILO

## Live delivery

- [Live UNA systems dashboard](https://logan.barrycumbie.com/) on Google Cloud Compute Engine with Nginx, PM2 and MongoDB Atlas.
- Released application source: [`23df472`](https://github.com/ltortorigi/netguard/commit/23df4728b3f353333439b1cbc0c0e892c78677e1). Current production handoff and report: [KILO delivery hub](https://github.com/ltortorigi/netguard/blob/main/docs/kilo.md).
- Public HTTPS, five campus cards, Down Detector controls, administrator sign-in/sign-out, and saved campus history across a process restart were verified. [Verification evidence](https://github.com/ltortorigi/netguard/blob/main/docs/verification.md).

## What is included

- Scheduled checks for the public UNA website, Canvas and UNAPortal entry points. UNA email and campus Wi-Fi use report-only cards.
- NetGuard's community reporting, hourly report counts, 24-hour charts, duplicate protection and links to official status sources. Downdetector is an external link, not a data feed.
- Retained authenticated TCP monitoring at `/admin`, limited to explicitly approved targets.
- Automated Node.js and isolated MongoDB tests, a documented manual deployment, and an optional systemd/SSH deployment template.

This is an independent student project. An entry-point response is not a full service health check, and community reports are not confirmation of a UNA outage.
