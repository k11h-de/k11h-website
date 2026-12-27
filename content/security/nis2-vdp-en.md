Title: Does NIS2 require a VDP? What German law demands
Date: 2026-12-27 15:00
Tags: nis-2, vdp, disclosure, compliance
slug: nis2-vdp
lang: en
Seo_title: NIS2 in Germany: is a VDP mandatory? | k11h SecOps
Summary: NIS2 requires vulnerability handling and disclosure. Whether a VDP is mandatory in Germany, who is affected and what to do now.

**In short:** No, the German law does not mention a Vulnerability Disclosure Program (VDP). It does require measures for the "management and disclosure of vulnerabilities" ([Section 30(2) no. 5 BSIG](https://www.gesetze-im-internet.de/bsig_2025/__30.html){:target="_blank"}, my translation). A VDP is an obvious way to cover that.

### Who is affected

In Germany, NIS2 has applied to [around 29,500 entities](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2025/251205_NIS-2-Umsetzungsgesetz_in_Kraft.html){:target="_blank"} since 6 December 2025. Sector and size decide ([Section 28](https://www.gesetze-im-internet.de/bsig_2025/__28.html){:target="_blank"}): as a rule, companies in areas such as energy, transport, health, IT or manufacturing are affected if they have at least 50 employees, or if turnover and balance sheet total each exceed €10 million. There are exceptions and special rules. You have to check this yourself, for example with the BSI's [self-assessment](https://www.bsi.bund.de/DE/Themen/Regulierte-Wirtschaft/NIS-2-regulierte-Unternehmen/BSI-Portal/NIS-2-Betroffenheitspruefung/nis-2-betroffenheitspruefung_node.html){:target="_blank"} (in German).

### What you have to do

| Duty | What it means | BSIG |
|---|---|---|
| Register | With the BSI, within three months | [§ 33](https://www.gesetze-im-internet.de/bsig_2025/__33.html){:target="_blank"} |
| Protect | Implement and document measures in ten areas | [§ 30](https://www.gesetze-im-internet.de/bsig_2025/__30.html){:target="_blank"} |
| Report | Significant incidents: first report within 24 hours | [§ 32](https://www.gesetze-im-internet.de/bsig_2025/__32.html){:target="_blank"} |
| Lead | Management oversees the measures and attends training | [§ 38](https://www.gesetze-im-internet.de/bsig_2025/__38.html){:target="_blank"} |

Violations can lead to fines in the millions ([Section 65](https://www.gesetze-im-internet.de/bsig_2025/__65.html){:target="_blank"}).

### What this means for vulnerabilities

The BSI, Germany's Federal Office for Information Security, [recommends](https://www.bsi.bund.de/dok/nis-2-sicherheitsmassnahmen){:target="_blank"} a reporting process and a public contact for security researchers, for example via [security.txt]({filename}/security/security-txt-en.md). That is exactly what a VDP covers. Rewards are not required.

For two groups it becomes more binding:

- **Cloud, data centres, managed services and other digital services** explicitly need a disclosure procedure ([EU 2024/2690](https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj){:target="_blank"}, Annex 6.10).
- **Manufacturers of software and connected devices** need a coordinated vulnerability disclosure policy from 11 December 2027 ([Cyber Resilience Act](https://eur-lex.europa.eu/eli/reg/2024/2847/oj){:target="_blank"}).

### How I can help

- **[VDP concept]({filename}/pages/business-en.md#bug-bounty):** rules, reporting channel and triage process
- **[Penetration test]({filename}/pages/business-en.md#pentest):** find, rate and document vulnerabilities
- **[Workshop]({filename}/pages/business-en.md#workshop):** web app security for development and operations

This does not complete NIS2 for you, but it gets the part about vulnerabilities well prepared. Write to me: [mail@k11h.de](mailto:mail@k11h.de?subject=VDP%20and%20NIS2).

*As of 27 December 2026. Not legal advice.*
