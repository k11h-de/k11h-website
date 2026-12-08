Title: My first security advisories: calendars, contacts and user data in OpenCloud
Date: 2026-12-08 18:00
Tags: advisory, opencloud, disclosure
slug: opencloud-advisory
lang: en
Summary: Two vulnerabilities in OpenCloud, one of them critical: anyone could read and modify any user's calendars and contacts without logging in. Fixes have been available since 8 December 2026.

On 8 December 2026 OpenCloud published two security advisories for vulnerabilities I reported. They are my first own advisories:

- [GHSA-wj8x-m9gv-8fw9](https://github.com/opencloud-eu/opencloud/security/advisories/GHSA-wj8x-m9gv-8fw9){:target="_blank"}: unauthenticated access to calendars and contacts, **critical (CVSS 3.1 9.1)**. A CVE number has been requested.
- [GHSA-wrv2-rmfx-j2jv](https://github.com/opencloud-eu/opencloud/security/advisories/GHSA-wrv2-rmfx-j2jv){:target="_blank"}: user data via the Graph API, **moderate (CVSS 3.1 4.3)**, more on that below.

Most of this article is about the critical one.

### Who is affected

OpenCloud instances from version 5.0.0 onwards that connect calendars and contacts (CalDAV/CardDAV) through the OpenCloud proxy with `remote_user_header`, as the official Radicale integration does. Files are not affected, and neither are installations without these proxy routes.

**Fixed in versions 9.3.0, 9.1.2 and 7.2.7.** If you cannot update right away: strip the `X-Remote-User` header from incoming requests in the reverse proxy in front of OpenCloud and reject paths containing encoded dots or slashes, or temporarily disable the CalDAV/CardDAV routes.

### What was possible

Without any credentials, an attacker could list every user's calendars and address books over the network, and read, create, change and delete events and contacts. All they needed was the user name.

### How it happened

Three details, each inconspicuous on its own, worked together:

1. **Different paths for checking and routing:** the proxy decided based on the raw URL path whether a request belonged to a public share and therefore needed no login. But it routed the request based on the cleaned path. A path that starts in the public-share area and jumps into the calendar area via an encoded `../` was therefore treated as public, yet still ended up at the calendar backend.
2. **Approval without checking:** a request with any share token counted as authenticated, without the token being verified.
3. **Trusting a header:** the calendar backend identifies the user by a header that the proxy normally sets. If no user was logged in, the proxy passed a client-supplied header through unchanged. That let the attacker choose who they were.

The trigger was a perfectly sensible change in version 5.0.0: since then, the proxy routes on cleaned paths. The public-share check was not adapted at the same time.

### The second report: user data via the Graph API

Back in late October I had reported a smaller issue. OpenCloud's Graph API hid other users' private attributes only in the user list. When an authenticated user without admin rights requested a single user by ID, they got the full object: first and last name, account status, last sign-in and, with `$expand=memberOf`, group memberships as well. Passwords were not affected.

Versions up to 9.2.0 are affected; it is fixed in 9.3.0, 9.1.2, 7.2.7 and 4.0.11. The lesson: a filter rule belongs where data is handed out, not on a single endpoint.

### Takeaways for developers

- Security decisions and routing must be based on exactly the same normalised path.
- Headers that a backend uses to establish identity should be stripped at the edge and only set after successful authentication.
- "Treated as authenticated" must never come out without a verified token.
- A regression test with `..%2f` in the path costs very little.
- Authorisation filters belong at data output, not on individual endpoints.

### Timeline

| Date | Step |
| --- | --- |
| 2026-12-08 | Fix and advisory published |
| 2026-11-24 | Credited as reporter in the advisory, CVE requested |
| 2026-11-23 | Publication on 8 December agreed |
| 2026-11-17 | OpenCloud asks for a little more time for a clean fix |
| 2026-11-03 | Proxy bypass reported to OpenCloud, receipt confirmed the same day |
| late 2026-10 | Graph API issue reported to OpenCloud |

### Thanks

Thanks to the OpenCloud team for the quick response, the open communication and the fair rating. That is how responsible disclosure should work.

If you want to know whether your own web application has similar weaknesses: that is exactly what I check in my [web application assessment](/business-en.html). How I report vulnerabilities is described on my [disclosure page](/disclosure-en.html).
