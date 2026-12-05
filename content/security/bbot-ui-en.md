Title: bbot-ui: reviewing BBOT scan results in the terminal
Date: 2025-12-05 08:00
Tags: tools, recon, python
slug: bbot-ui
lang: en
Summary: A terminal program I use to browse, assess and work through the results of BBOT scans.

[BBOT](https://www.blacklanternsecurity.com/bbot/){:target="_blank"} by Black Lantern Security is one of my standard reconnaissance tools: subdomains, open services, technologies, first anomalies. A larger scan, however, quickly produces tens of thousands of events in a JSON file. That is where the real work starts: what is relevant, what is noise, and what have I already checked?

That is why I wrote **bbot-ui**, a user interface for the terminal. It runs directly on the scan server, without a web server and without manual installation.

[![bbot-ui in action](https://github.com/k11h-de/bbot-ui/blob/main/docs/demo.gif?raw=true)](https://github.com/k11h-de/bbot-ui){:target="_blank"}

### What it does

- **Scan overview:** running, finished and interrupted scans with their number of findings, refreshed while a scan is running.
- **Work through findings:** give every finding a status, a priority and a note, so you still know days later what has been checked.
- **See the connections:** one tree shows how BBOT arrived at a host or a finding; a second tree shows the discovered subdomains.
- **Clean up:** compress old scans and restore them when needed.

### Why it matters

Automated scanners find a lot but assess very little. Whether an anomaly is a real risk is ultimately decided by a person who looks closely at the target. A tool that makes this review fast and traceable saves me time on every engagement.

### Source code

bbot-ui is open source (MIT licence): [github.com/k11h-de/bbot-ui](https://github.com/k11h-de/bbot-ui){:target="_blank"}.

If you want to know what your own attack surface looks like from the outside: that is part of my [web application assessment](/business-en.html).
