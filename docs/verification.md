# Verification evidence

## Automated local tests — November 25, 2026

`npm test` runs Node's built-in test runner. The initial 10 non-MongoDB tests passed under Node 24.22.3:

- Real local TCP listener accepts a connection and is unreachable after stopping.
- TCP targets outside the explicit allowlist are rejected.
- Service/check/event persistence survives reloading local storage.
- HTTP classification distinguishes response, restriction and failure; absent/old checks are unknown/stale.
- A redirect returns a response classification without following another URL.
- HTTP fixture outage/recovery and a hung request's wall-clock timeout behave as expected.
- Report aggregation excludes expired/future records and groups valid categories/hours.
- Duplicate identity is stable per network/system/window.
- Real Express subprocess: public catalog and pages, unauthorized admin rejection, input/origin checks, concurrent duplicate rejection, private report identity, admin login, disallowed targets, and report persistence across process restart.

An additional MongoDB integration test is included and requires `TEST_MONGODB_URI`. It must not be described as passed when skipped. GitHub CI provisions a disposable MongoDB service to test the adapter without production credentials.

The [TCP admin lifecycle test](../test/tcp-admin-lifecycle.test.js) adds an isolated local TCP listener and a disposable JSON store. It covers authenticated add/edit/pause/delete, rejected inputs, real outage and recovery, status transitions, history across restart and recorded admin actions. It does not contact UNA or write to production.

## Browser verification

Passed using Chromium Headless Shell on an isolated local instance: all five system cards rendered; submitting a problem updated the chart/count; a repeated report showed the duplicate warning; the history dialog opened and closed; no JavaScript page errors occurred; a 390px mobile viewport had no horizontal overflow. Desktop and mobile screenshots were visually inspected. The single report shown is disposable test data, not a report from a UNA student and not production evidence.

- [Desktop screenshot](evidence/desktop.png)
- [Mobile screenshot](evidence/mobile.png)

## GitHub CI

[Run 45694135359](https://github.com/ltortorigi/netguard/actions/runs/45694135359) passed on Node 22 and 24, including the MongoDB integration test against an isolated MongoDB 7 service. This verifies the adapter, not a live Atlas deployment. [Implementation PR #13](https://github.com/ltortorigi/netguard/pull/13).

## Production verification — December 1, 2026

Live app: [`https://logan.barrycumbie.com/`](https://logan.barrycumbie.com/). Logan confirmed the checkout on the GCP VM was [`23df472`](https://github.com/ltortorigi/netguard/commit/23df4728b3f353333439b1cbc0c0e892c78677e1). [CI run 46594854021](https://github.com/ltortorigi/netguard/actions/runs/46594854021) passed for that exact commit, including Node 22/24 and the isolated MongoDB adapter check.

| Check | Result |
| --- | --- |
| Runtime and public HTTPS | Logan got HTTP 200 from the loopback app on GCP, then cut Nginx over to that app. The public dashboard loaded over HTTPS with five cards and the Down Detector chart. |
| Storage health | Logan and the browser check both read `{"status":"ok","storage":"MongoDB"}` from [`/api/health`](https://logan.barrycumbie.com/api/health). |
| Campus history | The browser history dialog showed multiple saved UNA website checks. Logan compared the timestamps before and after restarting NetGuard and confirmed that the prior record persisted. |
| Down Detector | The browser showed the 24-hour chart and the report form with four categories. No fake outage was posted to production. Report writes, duplicate handling and privacy checks were exercised in isolated automated tests. |
| Admin | The live administrator sign-in opened the monitoring controls. Sign-out restored the sign-in form. No production TCP target was created for testing. CRUD and outage/recovery were exercised in the isolated TCP admin lifecycle test. |
| Proxy and startup | Logan checked the Nginx forwarding headers, set the app to loopback and enabled trusted local proxy mode. PM2's startup unit was enabled and the process list saved. The app returned to MongoDB health after the change. A whole-VM reboot was not performed. |

[Production dashboard evidence](evidence/production-dashboard.jpg). The image shows the live public page, not an assertion that any UNA service works end to end.
