Title: xsspop: automatically confirming reflected parameters as XSS
Date: 2026-01-07 19:30
Tags: xss, nuclei, recon, tools
slug: xsspop
lang: en
Summary: A BBOT module that checks hints about reflected parameters in a headless browser and only reports a finding when JavaScript actually executes.

Automated scanners like to report "parameter reflected in response". That is a hint at cross-site scripting (XSS), but not proof. Whether injected script really runs depends on the context: is the value inside an attribute or a script block, is it escaped, does a Content Security Policy apply? Checking every one of these hints by hand means spending a lot of time on false positives.

### The idea

[BBOT](https://www.blacklanternsecurity.com/bbot/){:target="_blank"} already finds reflected parameters reliably. My module **xsspop** starts right there: it takes each of these hints and has [Nuclei](https://docs.projectdiscovery.io/){:target="_blank"} open the page in a real headless Chrome, with ten different XSS payloads in the affected parameter. Only if an `alert()` dialog actually opens does the hint become a confirmed finding with high severity.

The payloads cover the usual contexts: breaking out of attributes and script blocks, event handlers, `javascript:` links and a few polyglots that work in several contexts. The check stops at the first hit, and the finding contains the full URL with the working payload, which is a ready-made proof of concept.

### What it brings

- **Less noise:** many "maybe"s become a few "yes, proven"s.
- **Solid evidence:** the hit comes from a real browser, not from a text comparison.
- **Fits existing workflows:** xsspop is a regular BBOT module and ships with a preset.

The limits: only GET parameters are tested so far, and reflected XSS is not stored XSS. A confirmed hit also does not replace judging how serious the issue is in the specific case.

### Try it

Ideally against a deliberately vulnerable test site such as PortSwigger's `ginandjuice.shop`, and only against targets you are authorised to test. Source code and instructions: [github.com/k11h-de/bbot-module-xsspop](https://github.com/k11h-de/bbot-module-xsspop){:target="_blank"}.

Automated pre-checks like this are one building block of my [web application assessment](/business-en.html). The real work starts afterwards: putting results into context and explaining what to do.
