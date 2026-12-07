Title: disclosure
slug: disclosure
lang: en
menu_item: 3
Summary: How I report vulnerabilities, what I expect, and what a voluntary reward can be based on.
Seo_title: Responsible disclosure: how I report vulnerabilities | k11h SecOps

# Responsible disclosure

In my free time I look for vulnerabilities in web applications and report them confidentially to their operators, so they can be fixed before anyone exploits them.

## Then and now

In past years I also found vulnerabilities without an engagement and outside bug bounty platforms, and reported them to the operators, among them federal and state authorities, municipalities and companies. I only name organisations that thank researchers publicly themselves.

Since December 2026 I only test with explicit permission.

## How I work

* I only test with authorisation: on bug bounty platforms, in programmes with safe harbour, or on behalf of a client.
* I only access as much as is needed to prove the issue, and I delete any data I come across.
* I report the vulnerability confidentially to the operator, or for public bodies via the national or state CERT if preferred.
* Details are only published once the issue is fixed, and only by agreement.

## What I expect

Nothing. Reports are free of charge and come without conditions. A report is neither an offer nor a precondition for an engagement. My [paid services]({filename}/pages/business-en.md) are kept strictly separate.

Once you have fixed the issue, I'm happy to retest it. A short email to [mail@k11h.de](mailto:mail@k11h.de) is enough.

## Found a vulnerability on my site? {: #k11h }

Then the same applies to k11h.de that I ask of others: write to me confidentially at [mail@k11h.de](mailto:mail@k11h.de), ideally with a short description and proof. I will reply promptly and am happy to credit you if you like. The contact details are also available in machine-readable form in my [security.txt](/.well-known/security.txt).

## If you would like to say thanks

* a recommendation on [LinkedIn](https://de.linkedin.com/in/karsten-brusch-k11h){:target="_blank"}
* support for my lab environment and training via [PayPal](https://paypal.me/KarBerlin){:target="_blank"} or my [Amazon wishlist](https://www.amazon.de/hz/wishlist/ls/16BKUO7S8QAYB){:target="_blank"}
* a voluntary reward. If you'd like to pay one, the table below is a good reference point. The lower end of each range is fine with me.

#### Bugcrowd recommendation

The bug bounty platform Bugcrowd derives reference amounts from data of nearly 1,000 programs (as of 2023). For previously untested web applications it recommends:

| Severity | CVSS score | Recommendation |
|---|---|---:|
| Low | 0.1–3.9 | €125 |
| Medium | 4.0–6.9 | €400–600 |
| High | 7.0–8.9 | €1,000–1,200 |
| Critical | 9.0–10.0 | €2,100–2,500 |

Source: [Bugcrowd, Defensive Vulnerability Pricing Model (PDF)](https://www.bugcrowd.com/wp-content/uploads/2023/12/bugcrowd-whats-a-bug-worth.pdf){:target="_blank"}

Bugcrowd rates by priority P4 to P1. The mapping to CVSS ranges is my approximation. For systems handling personal, health or financial data, Bugcrowd recommends higher amounts. Reference amounts for APIs and mobile apps are higher as well.

#### What is CVSS?

The Common Vulnerability Scoring System (CVSS) is a standardized scale from 0.0 to 10.0 for rating the severity of a security vulnerability. The higher the score, the more serious the vulnerability. It is maintained by FIRST (Forum of Incident Response and Security Teams).

A good interactive calculator is provided by [turingpoint](https://turingpoint.de/calculator/cvss-wizard/?version=3.1&step=1){:target="_blank"}. It walks you through a CVSS 3.1 rating step by step.
