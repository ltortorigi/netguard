# Individual experience report — Logan Tortorigi

CIS 486 Capstone · NetGuard · December 1, 2026

## My role

I chose a networking project and built the capstone around a practical question for UNA students: is a service down, or is the problem just on my end? The first version monitored approved TCP ports. After getting feedback to focus on UNA systems and include a down detector, I used that feedback to steer the final project toward a public campus dashboard. I kept the original network monitoring tools in a separate admin area.

I worked on the live deployment in Google Cloud. I used SSH, started and restarted NetGuard with PM2, edited its configuration and updated Nginx to route my HTTPS domain to the new app. I also checked the exact Git commit running on the VM, checked that production reported MongoDB storage, and confirmed that an older campus check was still in the history after restarting NetGuard. [Deployment evidence](../verification.md#production-verification--december-1-2026)

## What I learned about networking

I learned more about what happens between opening a URL and actually reaching an application. My domain reaches Nginx over HTTPS, and Nginx forwards that request to NetGuard on port 3001 inside the VM. MongoDB is a separate connection. The fact that PM2 listed the process as online did not mean the app had started listening. Checking the local port first helped me tell the difference between an app startup problem and a problem with the public proxy.

I also learned how much the type of check matters. An open TCP port tells me a connection can be made. An HTTP response tells me something about a public page. A redirect to the Canvas login page does not tell me whether a student can log in or submit work. That is why NetGuard shows automated check results, community reports and official status links separately. Campus Wi-Fi and email are report-only because a cloud VM cannot test a student's actual connection or mailbox. [Capability decisions](../capabilities.md)

## Challenge and response

The hardest part was getting the production version up. The first problem was a missing or invalid admin configuration. After I fixed that, the startup output showed that production needed MongoDB. A malformed MongoDB connection string then stopped startup until it was corrected. I ran NetGuard directly to see the current error, fixed the connection string, and tested port 3001 before changing Nginx. That let me keep the old app running while getting the new one ready.

Next time I would make a short preflight list for required settings and test the app port, database and public URL separately. It would have made the deployment easier to troubleshoot.

## How I used and evaluated AI assistance

I used ChatGPT/Codex to help with implementation, tests, GitHub organization, documentation and troubleshooting. The instructions for MongoDB were initially based on the local demo, where the database was optional. The actual production error showed that the advice did not apply to the live setup. I checked the suggestion against what the terminal showed, corrected the production configuration, and used the HTTP response and saved history as evidence it worked. The AI-assisted tests are separate from the commands and verification I performed myself. [Project management](../project-management.md) · [Individual and handoff evidence](../kilo.md)
