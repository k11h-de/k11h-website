Title: Does NIS2 require a VDP? What German law demands
Date: 2026-12-27 15:00
Tags: nis-2, vdp, disclosure, compliance
slug: nis2-vdp
lang: en
Seo_title: NIS2 in Germany: is a VDP mandatory? | k11h SecOps
Summary: NIS2 requires vulnerability handling and disclosure. Whether a VDP is mandatory in Germany, who is affected and what to do now.

**The short answer:** The law does not mention a Vulnerability Disclosure Program (VDP). It does, however, require "important" and "essential" entities to take measures for the "management and disclosure of vulnerabilities" (my translation). Germany's Federal Office for Information Security (BSI) recommends publicly stating where security researchers can report their findings. That is exactly what a VDP is for.

The German NIS2 implementation act has been in force [since 6 December 2025](https://www.bsi.bund.de/DE/Themen/Regulierte-Wirtschaft/NIS-2-regulierte-Unternehmen/NIS-2-FAQ/NIS-2-FAQ-allgemein/FAQ-zu-NIS-2.html){:target="_blank"}. The duties for companies are set out in the revised BSI Act (BSIG), under which the BSI supervises [around 29,500 entities](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2025/251205_NIS-2-Umsetzungsgesetz_in_Kraft.html){:target="_blank"}. This article covers Germany; other EU countries have their own implementing laws. Most of the linked sources are in German.

### Who is affected

Sector and size decide ([Section 28 BSIG](https://www.gesetze-im-internet.de/bsig_2025/__28.html){:target="_blank"}). The sectors are listed in Annexes 1 and 2 of the act and include energy, transport, health, digital infrastructure, chemicals, food and parts of manufacturing.

- **Important entity:** a sector from Annex 1 or 2 and at least 50 employees. Alternatively, turnover and balance sheet total each above €10 million.
- **Essential entity** ("besonders wichtige Einrichtung"): a sector from Annex 1 and at least 250 employees. Alternatively, turnover above €50 million and a balance sheet total above €43 million.

Different thresholds apply to some operators, such as critical facilities, DNS services and telecommunications. Banks and insurers mostly fall under their own rules (DORA), as do parts of the energy and telecommunications sectors.

You have to check for yourself whether you are affected. The BSI offers a [self-assessment](https://www.bsi.bund.de/DE/Themen/Regulierte-Wirtschaft/NIS-2-regulierte-Unternehmen/BSI-Portal/NIS-2-Betroffenheitspruefung/nis-2-betroffenheitspruefung_node.html){:target="_blank"} as a starting point.

### What affected companies have to do

| Duty | What it means | BSIG |
|---|---|---|
| Register | With the BSI, no later than three months after you first fall under the act | [§ 33](https://www.gesetze-im-internet.de/bsig_2025/__33.html){:target="_blank"} |
| Manage risks | Implement and document suitable, proportionate and effective measures in ten areas | [§ 30](https://www.gesetze-im-internet.de/bsig_2025/__30.html){:target="_blank"} |
| Report incidents | Significant incidents: early warning within 24 hours, notification within 72 hours, final report no later than one month after that | [§ 32](https://www.gesetze-im-internet.de/bsig_2025/__32.html){:target="_blank"} |
| Involve management | Management implements and oversees the measures and regularly attends training | [§ 38](https://www.gesetze-im-internet.de/bsig_2025/__38.html){:target="_blank"} |

The ten areas from Section 30 in brief:

1. Risk analysis and security policies
2. Incident handling
3. Backups, recovery and crisis management
4. Supply chain security
5. **Security in acquisition, development and maintenance, including vulnerability management and disclosure**
6. Assessing whether the measures work
7. Basic training and awareness
8. Cryptography
9. Personnel security, access control and management of IT systems
10. Multi-factor authentication and secured communication

Missing measures, documentation or reports can lead to fines: up to €7 million for important and up to €10 million for essential entities, and possibly more for companies with a total turnover above €500 million ([Section 65](https://www.gesetze-im-internet.de/bsig_2025/__65.html){:target="_blank"}).

### What "disclosure of vulnerabilities" means

The act does not explain the term further. The BSI is more specific in its [information package on item 5](https://www.bsi.bund.de/dok/nis-2-sicherheitsmassnahmen){:target="_blank"} and recommends, among other things:

- a reporting process so that vulnerabilities quickly reach the responsible team
- a publicly named contact for security researchers, for example via `security.txt`
- assessment and prioritisation by risk, with documentation
- timely information to affected partners or the public where third parties need protection

These are recommendations, not the wording of the law. Taken together, though, they describe quite precisely what a VDP covers: where to report, what testing is allowed, who assesses the report and when it is talked about. It does not require rewards; those belong to a bug bounty program.

### Where it becomes more binding

**Digital services:** Cloud and data centre providers, managed service providers, online marketplaces and some other services are also subject to [Implementing Regulation (EU) 2024/2690](https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj){:target="_blank"}. Point 6.10 of its annex explicitly requires a procedure for disclosing vulnerabilities.

**Manufacturers:** Anyone placing software or connected devices on the EU market generally falls under the [Cyber Resilience Act](https://eur-lex.europa.eu/eli/reg/2024/2847/oj){:target="_blank"}. From 11 December 2027 it requires a policy on coordinated vulnerability disclosure and a contact address for reports. Manufacturers have already had to report actively exploited vulnerabilities since 11 September 2026.

**Suppliers:** Affected companies must also secure their supply chain. You may therefore be asked how you handle vulnerabilities even if NIS2 does not apply to you directly.

### Where to start

1. Check whether you are affected, with legal advice if in doubt, and register with the BSI.
2. Set up a role mailbox for security reports and publish a [security.txt]({filename}/security/security-txt-en.md).
3. Decide internally who receives, assesses and fixes reports, and by when.
4. Publish a policy: what may be tested, what may not, and what can reporters expect?
5. Test your own applications before others do, and document the results.

### How I can help

NIS2 is far more than a pentest or a VDP, and nobody should promise you compliance in three days. For the part that deals with vulnerabilities, I offer three building blocks:

- **[VDP concept]({filename}/pages/business-en.md#bug-bounty):** scope, rules, `security.txt`, reporting channel and triage process. This addresses item 5. I know both sides: as a reporter and from the perspective of the organisation receiving reports.
- **[Penetration test]({filename}/pages/business-en.md#pentest):** a test of your web application with reproducible findings, CVSS ratings and recommendations. The report helps you with items 5 and 6.
- **[Workshop]({filename}/pages/business-en.md#workshop):** web app security for development, operations and security teams. It complements the basic training from item 7 but replaces neither that nor the training for management.

I cannot give a legal assessment of whether and how your company is affected. This article reflects the situation as of 27 December 2026 and is not legal advice.

Want to set up a reporting channel for vulnerabilities? Write to me: [mail@k11h.de](mailto:mail@k11h.de?subject=VDP%20and%20NIS2).
