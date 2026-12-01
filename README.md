# NetGuard

NetGuard helps UNA students check campus service entry points, see community problem reports, and find official status/help resources. It is an independent student project, not an official UNA status service.

The public dashboard includes a **Down Detector** section for reports submitted to NetGuard and a link to the external Downdetector website. No Downdetector data is imported. The original authenticated TCP monitoring tools remain at `/admin`.

Project owner: Logan Tortorigi

**Live capstone:** [logan.barrycumbie.com](https://logan.barrycumbie.com/) · [KILO handoff](docs/kilo.md) · [v1.0-capstone release](https://github.com/ltortorigi/netguard/releases/tag/v1.0-capstone)

## Project links

- [KILO final delivery and handoff](docs/kilo.md)
- [100-point rubric and submission links](docs/submission-checklist.md)
- [Project-management capability](docs/project-management.md)
- [Setup, architecture, deployment and ownership](docs/handoff.md)
- [Capabilities and decisions](docs/capabilities.md)
- [Verification evidence](docs/verification.md)
- [INDIA proposal](docs/india.md)
- [JULIETT demo runbook](docs/juliett.md)
- [Presentation guide — what it does, how to run it, and what to say](PRESENTATION_GUIDE.txt)
- [Backlog](https://github.com/ltortorigi/netguard/issues)
- [Milestones](https://github.com/ltortorigi/netguard/milestones)
- [DEV branch](https://github.com/ltortorigi/netguard/tree/dev)

## Run the classroom demo on Windows 10 (Node.js 22+)

Open PowerShell **inside the netguard folder containing `package.json`**, not inside `C:\Windows\system32`. PowerShell may block `npm.ps1`, so use **`npm.cmd`**:

```powershell
npm.cmd install
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

If `.env` already exists, **do not overwrite it**. Just open it with `notepad .env` and keep your password.

Edit `.env` and **replace `ADMIN_PASSWORD` with your own unique password of at least 12 characters**. Leave `ALLOWED_TARGETS=127.0.0.1:43080` for the local demonstration. The password and saved records stay out of Git.

Start the dashboard:

```powershell
npm.cmd start
```

Open **http://127.0.0.1:3000/** for UNA system status. For the original TCP demo, open **http://127.0.0.1:3000/admin** and sign in with that password.

In a **second PowerShell window** in the same repository folder, run the **guided demonstration**:

```powershell
npm.cmd run demo:walkthrough
```

The walkthrough creates or reuses an approved demo service, starts a disposable local TCP listener, and prompts you to press **Enter** to simulate its outage and recovery. In Chrome click **Refresh** after each prompt to show **Reachable → Unreachable → Reachable**; open **History** to review the saved results. Do not separately run `demo:target` at the same time; both use port `43080`.

For the UNA walkthrough, Windows commands, and original TCP demo instructions, open [PRESENTATION_GUIDE.txt](PRESENTATION_GUIDE.txt). The formal JULIETTE demo runbook is [docs/juliett.md](docs/juliett.md).

**Manual backup:** Instead of the walkthrough, run `npm.cmd run demo:target` in the second window and add `127.0.0.1:43080` through the dashboard. Click **Check now**. Press **Ctrl+C** to stop the test service, check again, restart it, and check once more. Do **not** run this manual test target alongside the guided walkthrough.

The UNA dashboard checks three fixed public HTTPS entry points every **five minutes**. Email and campus Wi-Fi use reports only. The admin tool also automatically checks enabled TCP services about every **60 seconds**. TCP connection attempts have a maximum **five-second** deadline. Stop or restart **only the disposable service**, never a real cloud service for the classroom demonstration.

## Storage and security

- Without a database URI, NetGuard stores services, audit events, and check history in `data/netguard.json` for an offline classroom demo. **This mode is not MongoDB.**
- To use MongoDB Atlas, set `MONGODB_URI` and `MONGODB_DB=netguard` in your local `.env`; the app switches to MongoDB. Do not commit the URI or credentials.
- All API routes for service management and checking require an administrator login. Monitoring targets must exactly match `ALLOWED_TARGETS`; adding arbitrary hosts or ports is not supported.
- For the production GCP setup, the Node listener is bound to `127.0.0.1` behind Nginx over HTTPS. See the [operations handoff](docs/handoff.md#actual-gcp-deployment) before adjusting the network settings or adding approved targets.
- This is **TCP availability** monitoring, not a vulnerability scanner or a test of full application health.

## Development checks

```powershell
npm.cmd test
```

The automated tests cover TCP reachability, report behavior, authorization, file persistence and an isolated MongoDB adapter. See [verification](docs/verification.md) for the distinction between test coverage and the live browser and database checks.

## Current status

The production release runs on Google Cloud with PM2, Nginx and MongoDB Atlas. The live app is based on the reviewed and tested commit `23df472`. See [KILO](docs/kilo.md) for the version, delivery links, evidence and limitations. The old Windows JSON-based flow remains available as a separate local demonstration.