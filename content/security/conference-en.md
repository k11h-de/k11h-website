Title: SLAC 2026: workshop "Web App Security & Bug Bounty Lessons Learned"
Date: 2026-05-19 20:15
Tags: workshop, konferenz, bug-bounty
slug: slac-2026
lang: en
Summary: A look back at my workshop at SLAC 2026 in Berlin, with slides to download.

On 13 May 2026 I gave a workshop on web application security and bug bounty at [SLAC](https://www.heinlein-support.de/slac){:target="_blank"}, the Heinlein Support conference in Berlin. It was aimed at admins, DevOps engineers and security managers.

### What it covered

- **Real vulnerabilities, not theory:** SQL injection, XSS, path traversal and remote code execution, each based on real bug bounty reports.
- **The outside view:** how external researchers work and what internal teams easily overlook, such as predictable URLs or exposed API endpoints.
- **Defence in depth:** prepared statements in the code, server hardening, Content Security Policy and the same-origin policy in the browser.
- **Running a bug bounty programme:** assessing reports, communicating with researchers, separating real findings from false positives.
- **Live demos** with OWASP Juice Shop, BeEF, ffuf, nuclei and BBOT.

### Three takeaways

1. Most critical findings are not exotic attacks but well-known classes of bugs in places nobody was watching any more.
2. A bug bounty or disclosure programme is only as good as the triage behind it: fast, reliable answers matter more than high rewards.
3. Anyone who has attacked an application once writes different code afterwards. Hands-on exercises work better than any policy.

### Slides

The slides (in German) are available as a PDF from Heinlein Support: [Web App Security und Bug Bounty – Lessons Learned](https://www.heinlein-support.de/sites/default/files/media/documents/2026-05/SLAC2026_Web_App_Security_und_Bug_Bounty_Lessons_Learned_Karsten_Brusch%20.pdf){:target="_blank"}.

I also offer the workshop as in-house training for your team, tailored to your applications: [services](/business-en.html).
